// Serves owner-uploaded photos from the private Blob store.
// GET /api/image?p=ftc/<file> -> image bytes (token stays server-side).
// Uploads were stored with a random suffix (ftc/<ts>-<name>-<random>.<ext>)
// while the saved URL carries the pre-suffix pathname, so match by stem:
// exact pathname, or stem + "-" + random + same extension.
const BLOB = 'https://blob.vercel-storage.com';
const _imgCache = new Map(); // pathname -> {buf,type} avoids Blob list() per view
module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end();
  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) return res.status(503).json({ error: 'Blob storage not connected' });
    const p = String((req.query && req.query.p) || '');
    if (!/^ftc\/[\w.-]+$/.test(p) || p.includes('..'))
      return res.status(400).json({ error: 'bad path' });
    const hit=_imgCache.get(p); if(hit){res.setHeader('Content-Type',hit.type);res.setHeader('Content-Length',hit.buf.length);res.setHeader('Cache-Control','public, max-age=31536000, s-maxage=31536000, immutable');res.setHeader('Vercel-CDN-Cache-Control','public, s-maxage=31536000, immutable');return req.method==='HEAD'?res.status(200).end():res.status(200).send(hit.buf);}
    const dot = p.lastIndexOf('.');
    const stem = dot > 0 ? p.slice(0, dot) : p;
    const ext = dot > 0 ? p.slice(dot) : '';
    const lr = await fetch(BLOB + '?prefix=' + encodeURIComponent(stem) + '&limit=10',
      { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
    if (!lr.ok) return res.status(502).json({ error: 'blob list ' + lr.status });
    const d = await lr.json();
    const blobs = d.blobs || [];
    const b = blobs.find((x) => x.pathname === p) ||
      blobs.filter((x) => x.pathname.startsWith(stem + '-') &&
        (!ext || x.pathname.toLowerCase().endsWith(ext.toLowerCase())))
        .sort((a, c) => new Date(c.uploadedAt) - new Date(a.uploadedAt))[0];
    if (!b) return res.status(404).json({ error: 'not found' });
    const f = await fetch(b.url, { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
    if (!f.ok) return res.status(502).json({ error: 'blob get ' + f.status });
    const buf = Buffer.from(await f.arrayBuffer());
    const byExt = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp',
      gif: 'image/gif', avif: 'image/avif', bmp: 'image/bmp', heic: 'image/heic', heif: 'image/heif', svg: 'image/svg+xml' };
    /* Sniff real bytes: some uploads are JPEG data under a .png name. */
    let sniffed = null;
    if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8) sniffed = 'image/jpeg';
    else if (buf.length > 4 && buf[0] === 0x89 && buf[1] === 0x50) sniffed = 'image/png';
    else if (buf.length > 12 && buf.toString('ascii', 8, 12) === 'WEBP') sniffed = 'image/webp';
    else if (buf.length > 6 && buf.toString('ascii', 0, 4) === 'GIF8') sniffed = 'image/gif';
    res.setHeader('Content-Type', sniffed || b.contentType || f.headers.get('content-type') ||
      byExt[(b.pathname.split('.').pop() || '').toLowerCase()] || 'image/jpeg');
    res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=31536000, immutable');
    if(_imgCache.size>30)_imgCache.clear(); _imgCache.set(p,{buf,type:res.getHeader('Content-Type')});
    if (req.method === 'HEAD') return res.status(200).end();
    return res.status(200).send(buf);
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
