// Owner photo upload (hero / fleet). PIN-checked against the saved hash;
// before the first save sets a PIN, any 4+ char PIN is accepted (same
// first-save window as /api/site).
// The admin converts/shrinks in the browser (PNG/JPG/WebP/GIF/HEIC/HEIF/
// AVIF/BMP/SVG in, JPEG/WebP/PNG out, transparency preserved). This endpoint
// also accepts those raster formats directly and verifies the real format
// from the file bytes, so a mislabelled extension/MIME still stores correctly.
const { blobGet, hash } = require('./site');

const TYPES = {
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp',
  'image/gif': 'gif', 'image/avif': 'avif', 'image/bmp': 'bmp',
  'image/x-ms-bmp': 'bmp', 'image/heic': 'heic', 'image/heif': 'heif',
};
function sniff(buf) {
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.length > 6 && buf.toString('ascii', 0, 4) === 'GIF8') return 'image/gif';
  if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (buf.length > 2 && buf.toString('ascii', 0, 2) === 'BM') return 'image/bmp';
  if (buf.length > 12 && buf.toString('ascii', 4, 8) === 'ftyp') {
    const brand = buf.toString('ascii', 8, 12);
    if (['avif', 'avis'].includes(brand)) return 'image/avif';
    if (['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis'].includes(brand)) return 'image/heic';
    if (['mif1', 'mif2', 'msf1', 'heif'].includes(brand)) return 'image/heif';
  }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { pin, dataUrl, name } = req.body || {};
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) return res.status(503).json({ error: 'Blob storage not connected' });
    if (!pin || String(pin).length < 4) return res.status(400).json({ error: 'PIN required' });
    const cur = await blobGet();
    if (cur && cur.pinHash && cur.pinHash !== hash(pin))
      return res.status(403).json({ error: 'Wrong PIN' });
    const m = /^data:([^;]+);base64,(.*)$/.exec(dataUrl || '');
    if (!m) return res.status(400).json({ error: 'bad image' });
    const buf = Buffer.from(m[2], 'base64');
    if (!buf.length) return res.status(400).json({ error: 'bad image' });
    if (buf.length > 8 * 1024 * 1024) return res.status(400).json({ error: 'image too large' });
    const declared = String(m[1]).toLowerCase();
    const type = sniff(buf) || (TYPES[declared] ? declared : null);
    if (!type || !TYPES[type])
      return res.status(400).json({ error: 'Unsupported format — use PNG, JPG, WebP, GIF, HEIC/HEIF, AVIF or BMP' });
    const base = String(name || 'photo').replace(/[^\w.-]/g, '_').replace(/\.[^.]*$/, '').slice(-50) || 'photo';
    const safe = base + '.' + TYPES[type];
    const r = await fetch('https://blob.vercel-storage.com/ftc/' + Date.now() + '-' + safe, {
      method: 'PUT',
      /* No random suffix: timestamp name is already unique, and the saved
         pathname must match the stored blob exactly (suffix broke serving). */
      headers: { Authorization: 'Bearer ' + token, 'x-content-type': type, 'x-add-random-suffix': '0',
                 'x-allow-overwrite': '1', 'x-vercel-blob-access': 'private' },
      body: buf,
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ error: JSON.stringify(d).slice(0, 200) });
    /* Private store: serve the photo through /api/image proxy, never the raw blob URL.
       Prefer the pathname parsed from the returned URL — it is the stored name. */
    let pathname = d.pathname;
    try { if (d.url) pathname = decodeURIComponent(new URL(d.url).pathname.replace(/^\//, '')); } catch (e) {}
    return res.json({ url: '/api/image?p=' + encodeURIComponent(pathname), pathname, type });
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
module.exports.sniff = sniff;
