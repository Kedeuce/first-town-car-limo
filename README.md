# First Town Car / ABM Limo

Static site in `public/index.html`; booking API in `api/book.js` (Vercel Blob);
Gemini concierge agent in `api/agent.js`.

Edit placeholder prices in the Pricing section / `RATES`, swap fleet
placeholder divs for `<img>` when photos arrive.

## Gemini AI agent

The chat widget tries `/api/agent` first and falls back to the built-in
scripted assistant if no key is configured, the free-tier quota is hit, or
anything errors — visitors always get an answer either way.

To turn the real AI agent on:

1. Create a free API key in Google AI Studio.
2. In Vercel → project `first-town-car-abm-limo` → Settings →
   Environment Variables, add:
   - `GEMINI_API_KEY` = the key (Production; never commit it or paste it in chat)
   - optional `GEMINI_MODEL` to override the default `gemini-3.8-flash`
     (falls back to `gemini-2.0-flash` if the model is unavailable to the key)
3. Redeploy. Check `GET /api/agent` → `configured: true`.

The agent is trained in the system prompt in `api/agent.js` (company facts,
starting prices, booking collection, phone hand-off). When it has all booking
details it emits a `[[BOOKING:{...}]]` marker; the widget submits that to
`/api/book` and shows the confirmation reference.

## Owner admin

`/admin` — owner PIN entrance (shoppers never see it). First save sets the
PIN (SHA-256 hash in Blob, `api/site.js`); session remembers it. Edit mode
is the actual page with a settings panel: heading/body fonts (36 Google
fonts, live preview), colors (gold/accent, light gold, background, text,
header), box sizes/layout sliders (hero height, section spacing, card
padding/radius, page width), top-writings controls (Settings → Top writings:
header brand size/letter-spacing/line-height, small-line size/spacing,
logo↔words gap, side-by-side or logo-above-words layout, show/hide header
words, call-button text size, hero heading size/line-height, hero small-line
size/spacing, reset; header auto-shrinks on phones and nav hides under
1080px so logo/words/call never overlap), per-photo framing for hero + each fleet car
(whole-picture/contain default or fill-box/cover, zoom, drag/pinch position,
box width/height sliders, reset; saved in settings.imgCfg), logo upload (Settings → Logo: transparent PNG kept transparent and trimmed, shown in header and/or hero, each drag-to-move/pinch-or-slider resize separately, saved in settings.logoImage/logoCfg), hero + fleet photo upload (PNG, JPG/JPEG, WebP, GIF, HEIC/HEIF, AVIF, BMP,
SVG; any size, converted in-browser — transparency kept as WebP/PNG, photos
as JPEG, HEIC via native decode or lazy heic2any fallback — auto-shrunk to
1600px, `api/upload.js` verifies format from file bytes → Blob), texts, prices, phone/email.
Save persists settings to Vercel Blob and visitors load them from
`GET /api/site`; the connected Blob store is **private**, so all writes use
`x-vercel-blob-access: private`, settings reads send the token, and photos
are served through the `api/image.js` proxy (`/api/image?p=ftc/...`), never
raw blob URLs; prices also drive the booking estimate. Gemini agent
prompt still carries the original placeholder facts — update `api/agent.js`
if prices/phone change materially.

## SEO (2026-12-25)
Title/meta/keywords, canonical, OpenGraph/Twitter with `public/og-image.svg`,
`LimousineService`+`LocalBusiness` and `FAQPage` JSON-LD (services, starting
prices, 24/7 hours, Denver/DEN areaServed), local copy sections
(#denver-limo, #airport, #weddings, #faq), `public/sitemap.xml` and
`public/robots.txt` (admin/api disallowed). Google Business Profile and
backlinks/listings still pending sister approval — nothing submitted.

## Top area editor (2026-12-26)
Settings opens with "Top area — tap & drag anything": 11 separately adjustable
parts (header logo, brand words, header small line, nav, call button, hero
logo, hero small line/heading/paragraph/buttons/numbers). Tap a part on the
page or in the picker, drag to move, pinch or slider to resize; per-part
show/hide, opacity, letter spacing, line height, font, weight, color and
alignment (saved in settings.topCfg; logos keep logoCfg size/position).
Header bar height/side padding/gap/background color+opacity/alignment and
hero top space are sliders in the same section. Nav shows as a second row in
admin on phones so it can be dragged there too.

## Top writing boxes (2026-12-26)
Each top sentence is its own box (brand, / ABM Limo, header small line, hero
small line, heading line 1, heading line 2, hero paragraph). In Settings →
Top area, select a box: drag to move, pinch for text size, drag the gold ⤡
corner (or Box width/height sliders, 0 = auto) to resize the box, choose wrap
mode (wrap to fit / only break on Enter / balance lines / one line never
wrap), alignment, edit words in the textarea (Enter = new line), one-tap
"Each sentence on its own line" / "Put it all on one line" / "Add a line
break", or "Type right on the page" for inline editing. Saved in
settings.topCfg (boxW/boxH/wrap) + settings.texts.

## Canvas top editor + premium layout (2026-12-26)
Top area is treated like a business card. Admin bar **✦ Arrange** opens a clean
canvas (panel hidden): drag any writing/logo/header photo anywhere with pink
snap guides (edges/centers of header, hero, other parts, screen center),
8 resize handles (corners scale/zoom, sides change box width/height), pinch,
arrow-key nudge (Shift = 10px), double-tap words to type, layer forward/back
(saved in settings.topCfg.z), Undo, and a slim bottom toolbar. Settings →
Top area also has **Premium layout** (one-tap polished business-card preset:
centered hero logo/heading, tidy header brand, photo as a 42% backdrop —
not saved until Jones taps Save), snap toggle and per-part layer controls.
Header photo is a selectable top part (fit/zoom/move/box/opacity/layer).
Premium defaults apply only when no saved settings exist; Jones's saved
settings/photos/phone/prices are never overwritten by deploying.

## Preview + fluid image drag (2026-12-26)
Admin bar **👁 Preview** (also in Arrange bar and Settings → Top area) opens a
true visitor view: admin bar/panel/outlines/handles hidden, unsaved changes
shown, floating **✏️ Back to editing** + **Save** pill (Esc also exits).
Image drag fixes: entrance animations use fill `backwards` so they no longer
override saved/dragged transforms (hero logo/writings now move live and keep
their saved position for visitors); native image drag/long-press callout
blocked in edit mode; snap guides only in Arrange mode; fleet photos drag
1:1 with centroid pinch and direct rendering (no panel rebuild after drags);
header photo drags 1:1 by its own size and selecting it (or **🖼 Move header
photo**) makes the whole photo grabbable under the writings; image move
range widened to ±120%. Default colors are the original elegant
black `#0a0908` / gold `#c6a15b` + light gold `#e8cf9a` / cream `#f7f1e6`
(ink `#141210`); Settings → Colors has **Restore original elegant colors**.

## Bottom toolbar + settings drawer (2026-12-26)
Admin no longer covers the top: the owner toolbar is a slim single-row pill
fixed at the **bottom** (Arrange / Settings / Preview / Save / ▼ Hide /
Exit; Hide collapses it to a small ✦ Edit pill), and Settings is a
**bottom drawer** (~40dvh on phones, ⤢ Bigger / ▼ Hide in its sticky head)
so the header + hero top stay visible while editing. Entering `/admin`
opens straight onto the clean Arrange canvas with Settings closed;
Settings opens over the canvas without leaving Arrange, and returning from
Preview lands back on the clean canvas. Sticky call bar and Ask/Book
button are hidden while editing (shown in Preview/visitor view).

## Strong gold gradients + hero photo visibility (2026-12-26)
Black areas are visibly black→brown→gold gradients (header incl. the
admin-applied inline header background, hero, dark sections/cards/icons,
fleet boxes, footer, agent button/head): stronger gold radial glows and
lighter brown midtones (`#2a1c0d`/`#36250f`/`#3d2a12`) instead of near-solid
`#0a0908`. Hero photo: it was invisible because the saved 42% opacity sat
under a near-opaque dark hero overlay with a tight feather mask. Overlay
alpha cut sharply, mask widened (solid to 82%), and the opacity slider now
maps to 55–100% effective (saved 42 → ~74%) so the photo always shows;
the show/hide toggle still hides it completely. Settings untouched.
