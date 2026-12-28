# 3 point Traders OFFICIAL — Landing Page

Responsive static landing page based on the supplied screenshot.

## Files
- `index.html` — page structure and Meta Pixel script references
- `css/style.css` — all styles
- `js/config.js` — Telegram URL and Meta Pixel ID settings
- `js/main.js` — CTA wiring and real-click Pixel tracking
- `assets/logo.png` — logo cropped from the supplied reference screenshot

## Before publishing (important)
Open `js/config.js` and replace:
1. `https://t.me/REPLACE_WITH_YOUR_CHANNEL` with the actual Telegram channel/invite URL.
2. `REPLACE_WITH_YOUR_META_PIXEL_ID` with the real Meta Pixel ID (digits only).

Until you add a real Telegram URL, the CTA intentionally does not navigate to a fake destination.
Until you add a real Pixel ID, Meta Pixel remains disabled; no dummy Pixel ID is sent.

## Publish
Upload the complete contents of this folder to your hosting public root (for example `public_html`).
Keep the `assets`, `css`, and `js` folders in the same structure. Then open your domain over HTTPS.

## Verify
- Click either Join button and confirm it opens the exact Telegram URL you configured.
- In Meta Events Manager, use Test Events / Pixel Helper to verify PageView and Lead.
- Lead is sent only when a visitor actually clicks a configured Join button. A click does not prove that the visitor joined the Telegram channel.
- Do not use fake member counts or claims. The screenshot's “35K+” is retained as supplied; change it in `index.html` if it is not accurate.


## CTA animation update
Both Join Our Free Channel buttons now have a gentle repeating pulse/lift animation to draw attention without aggressive flashing. Animation is disabled for visitors who request reduced motion in their device settings.


## CTA animation update
The Join buttons now use a more noticeable but controlled bump/pulse animation (small bounce + scale pop). Hover pauses the animation; reduced-motion accessibility preference disables it.
