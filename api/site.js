// Owner-editable site settings for First Town Car / ABM Limo.
// GET  -> { settings, pinSet, persistent }   (pinHash never returned)
// POST {action:'verify', pin} -> PIN check, no write
// POST {pin, settings} -> save; first save sets the PIN (hash stored).
const crypto = require('crypto');
const BLOB = 'https://blob.vercel-storage.com';
const token = () => process.env.BLOB_READ_WRITE_TOKEN;
const hash = (p) => crypto.createHash('sha256').update(String(p)).digest('hex');
let _cache = { at: 0, val: null }; const CACHE_MS = 15 * 1000; // short: Jones's saves must show on the site right away (was 2h + 1h CDN = saves looked lost)

/* Writes use a random suffix, so stored pathname is "ftc-site-<random>.json".
   List with prefix "ftc-site" and pick the newest match (same lesson as Moa:
   listing the exact filename never matches and saves can't be read back). */
async function blobGet(force, bypass) {
  if (!bypass && _cache.val && Date.now() - _cache.at < (force ? 0 : CACHE_MS)) return _cache.val;
  if (!token()) return null;
  const r = await fetch(BLOB + '?prefix=' + encodeURIComponent('ftc-site') + '&limit=1000',
    { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
  if (!r.ok) throw new Error('blob list ' + r.status);
  const d = await r.json();
  const cands = (d.blobs || [])
    .filter((b) => /^ftc-site(-[A-Za-z0-9]+)?\.json$/.test(b.pathname || ''))
    .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  let lastErr = '';
  for (const b of cands.slice(0, 1)) {
    for (const u of [b.downloadUrl || b.url].filter(Boolean)) {
      try {
        /* Private store: blob URL needs the token to read. */
        const f = await fetch(u, { headers: { Authorization: 'Bearer ' + token() }, cache: 'no-store' });
        if (!f.ok) { lastErr = 'blob get ' + f.status; continue; }
        const j = await f.json();
        if (j && (j.settings || j.pinHash)) { _cache = { at: Date.now(), val: j }; return j; }
        lastErr = 'blob get empty';
      } catch (e) { lastErr = String(e.message || e); }
    }
  }
  /* Saved settings exist but could not be read (e.g. Blob quota): throw
     instead of returning null, so the CDN never caches "no settings" and
     the site never silently falls back to defaults / loses the PIN. */
  if (cands.length) throw new Error('saved settings unreadable: ' + lastErr);
  return null;
}
async function blobPut(obj) {
  const r = await fetch(BLOB + '/ftc-site.json', {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + token(), 'x-content-type': 'application/json',
               'x-add-random-suffix': '1', 'x-cache-control-max-age': '60',
               'x-vercel-blob-access': 'private' },
    body: JSON.stringify(obj),
  });
  if (!r.ok) { const t = await r.text().catch(() => ''); throw new Error('blob put ' + r.status + ' ' + t.slice(0, 160)); }
  const d=await r.json().catch(()=>({}));_cache={at:Date.now(),val:obj};return d;
}

/* Jones 2026-12-27: top part/logo missing on his phone. The saved top had
   the logo magnified to 1200px offset +87/+102, header opacity 12, brand
   and call pushed off-screen. The client-side restore in admin.js only
   helps if his phone loads the newest script, so correct the top here too:
   every GET returns the restored top until he Saves (flag then persists in
   his saved settings and his future top edits are kept). Only the top
   arrangement is reset — his logo/hero/fleet photos, deleted ABM part,
   texts, numbers, prices, fonts and colors are untouched. No write here. */
function restoreTop(settings) {
  if (!settings || settings.topRestoreV2) return settings;
  const s = JSON.parse(JSON.stringify(settings));
  const TOPDEF = { show: true, x: 0, y: 0, scale: 100, spacing: null, lh: null,
    opacity: 100, align: '', font: '', color: '', weight: '', boxW: 0, boxH: 0, wrap: 'wrap', z: 0 };
  s.topCfg = s.topCfg || {};
  ['logoHeader', 'brand', 'brandSub', 'nav', 'call'].forEach((k) => {
    const o = s.topCfg[k] || {};
    s.topCfg[k] = { ...TOPDEF, show: o.show !== false, z: o.z == null ? 8 : o.z,
      opacity: o.opacity == null ? 100 : o.opacity };
  });
  Object.assign(s, { headerHeight: 0, headerPadY: 10, headerPadX: 4, headerOpacity: 94,
    headerGap: 18, headerBlur: 14, headerShadow: 47, heroPadTop: 150, brandSize: 23,
    brandSpacing: 1, brandSubSize: 9, brandLH: 108, brandGap: 12, brandBoxW: 0,
    brandMaxVw10: 64, callSize: 12, callLayout: 'column', callPadX: 18, callPadY: 9,
    callGap: 6, navSize: 12, navSpacing: 28, navGap: 0 });
  /* 64px = Jones's actual header logo size before the magnification
     accident; 160px squeezed the brand/call out of the fixed top bar. */
  s.logoCfg = { ...(s.logoCfg || {}), showHeader: true, headerSize: 64, headerX: 0, headerY: 0 };
  s.topRestoreV1 = true;
  s.topRestoreV2 = true;
  return s;
}

module.exports = async (req, res) => {
  const fresh = !!(req.query && req.query.fresh);
  res.setHeader('Cache-Control', req.method === 'GET' && !fresh ? 'public, max-age=0, s-maxage=15, stale-while-revalidate=30' : 'no-store');
  if (req.method === 'GET' && !fresh) res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=15, stale-while-revalidate=30');
  try {
    let cur;
    try { cur = await blobGet(fresh); }
    catch (e) {
      /* Blob quota (403): saved settings are intact but unreadable until
         reset. Serve a read-only fallback with Jones's last logo + numbers
         so visitors don't see defaults; never write over his saved data. */
      if (req.method === 'GET') {
        res.setHeader('Cache-Control', 'no-store');
        return res.json({ settings: { phone: '(720) 364-2002 / (720) 404-5836',
          email: 'abmlimos@gmail.com', priceAirport: 95, priceHourly: 85, priceWedding: 395,
          logoImage: '/logo-ftc.png', heroImage: '/hero.jpg', fleet1Image: '/fleet1.jpg', fleet2Image: '/fleet2.jpg', fleet3Image: '/fleet3.jpg',
          logoCfg: { showHeader: true, showHero: true, headerSize: 160, headerX: 0, headerY: 0, heroSize: 420, heroX: 0, heroY: 0 },
          topWritingElegantV1: true, topHeroGapV1: true },
          pinSet: true, persistent: true, fallback: true });
      }
      throw e;
    }
    if (req.method === 'GET') {
      if (!cur || !cur.settings) {
        res.setHeader('Cache-Control', 'no-store');
        return res.json({ settings: { phone: '(720) 364-2002 / (720) 404-5836',
          email: 'abmlimos@gmail.com', priceAirport: 95, priceHourly: 85, priceWedding: 395,
          logoImage: '/logo-ftc.png', heroImage: '/hero.jpg', fleet1Image: '/fleet1.jpg', fleet2Image: '/fleet2.jpg', fleet3Image: '/fleet3.jpg',
          logoCfg: { showHeader: true, showHero: true, headerSize: 160, headerX: 0, headerY: 0, heroSize: 420, heroX: 0, heroY: 0 },
          topWritingElegantV1: true, topHeroGapV1: true },
          pinSet: false, persistent: !!token(), fallback: true });
      }
      return res.json({ settings: restoreTop(cur.settings), savedAt: cur.savedAt || null,
                        pinSet: !!(cur && cur.pinHash), persistent: !!token() });
    }
    if (req.method === 'POST') {
      const { pin, settings, action } = req.body || {};
      if (action === 'verify') {
        if (!cur || !cur.pinHash) return res.json({ ok: true, pinSet: false });
        if (!pin || cur.pinHash !== hash(pin))
          return res.status(403).json({ ok: false, pinSet: true, error: 'Wrong PIN' });
        return res.json({ ok: true, pinSet: true });
      }
      if (!token()) return res.status(503).json({ error: 'Storage not connected yet (Vercel Blob).' });
      if (!pin || String(pin).length < 4) return res.status(400).json({ error: 'PIN must be 4+ characters' });
      if (!settings || typeof settings !== 'object') return res.status(400).json({ error: 'Nothing to save' });
      if (JSON.stringify(settings).length > 200000) return res.status(400).json({ error: 'Settings too large' });
      if (cur && cur.pinHash && cur.pinHash !== hash(pin))
        return res.status(403).json({ error: 'Wrong PIN' });
      const next = { settings, pinHash: hash(pin), savedAt: new Date().toISOString() };
      await blobPut(next);
      /* Read back bypassing every cache: only report Saved once the newest
         stored copy is this save. Retries cover Blob list consistency. */
      let verified = false;
      for (let i = 0; i < 4 && !verified; i++) {
        if (i) await new Promise((r) => setTimeout(r, 400));
        try { const back = await blobGet(true, true); verified = !!(back && back.savedAt === next.savedAt); }
        catch (e) { /* retry */ }
      }
      if (verified) _cache = { at: Date.now(), val: next };
      return res.json({ ok: true, pinSet: true, savedAt: next.savedAt, verified });
    }
    return res.status(405).end();
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
module.exports.blobGet = blobGet;
module.exports.hash = hash;
