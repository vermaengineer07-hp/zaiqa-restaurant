# ZAIQA Restaurant Website

A responsive React + Vite website for ZAIQA. The original uploaded logo is included at `public/images/zaiqa-logo.png`.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### GitHub method (recommended)
1. Create a new GitHub repository.
2. Upload/push all files in this folder to the repository.
3. Sign in to https://vercel.com and choose **Add New → Project**.
4. Import the GitHub repository.
5. Vercel should detect Vite automatically:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click **Deploy**. Vercel will provide a free `*.vercel.app` URL.

## What's on the site
- **Live pahadi sky hero**: parallax mountains, deodars, a Himachali temple and the little ZAIQA house. The sky follows India time (dawn / day / dusk / night), and visitors can switch it or turn on snowfall. Tap the hanging wooden signboard for a greeting.
- **Live open/closed badge**: uses `openHour` / `closeHour` in `siteConfig.js` (India time).
- **"Let the hills choose"**: a mood-based dish picker (moods live in `src/data/menu.js`).
- **Interactive menu**: search, Veg / Non-veg filter, category tabs, portion choice and quantity. Guests build an order and send it to WhatsApp as a ready-written message. No prices or online payment.
- **Himachali touches**: Kullu-shawl pattern bands, kath-kuni (wood & stone) photo frame, Himachali topi, HP roadside milestone, and Devanagari accents.
- **Mobile**: a bottom dock (Menu · Call · Order · WhatsApp) and a bottom-sheet order drawer.

### Important editable files
- `src/data/menu.js` — menu categories, items, veg/non-veg (`diet`), portion choices (`options`), coming-soon items and the craving-picker moods. Prices are not included.
- `src/data/siteConfig.js` — phone, WhatsApp number, address, opening hours (text + `openHour`/`closeHour` for the live badge), map search, social links.
- `public/images/zaiqa-logo.png` — your original logo. Replace only if you intentionally provide a new official logo.

## Notes
- WhatsApp opens a chat with the restaurant number and a prefilled message (or the guest's full order list). It does not process payments.
- A guest's order list is remembered in their own browser until they clear it.
- Google Maps is embedded using a search for the restaurant's Village Jol address. If you have an exact Google Maps pin/share link, replace `mapsQuery` in `siteConfig.js` with the precise place name or address.
- Social links are hidden until you add their URLs in `siteConfig.js`.
- Gallery, welcome and callout photography are loaded from Unsplash over the internet. The hero scene is drawn in code (no image download).
- No customer reviews are fabricated; no testimonial section is shown until real customer feedback is available.
