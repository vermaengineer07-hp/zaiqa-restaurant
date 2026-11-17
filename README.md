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
- **Interactive menu**: search, Veg / Non-veg filter, category tabs, portion choice and quantity. Prices (₹) are shown on every dish, and the order drawer adds up the total. Guests send the order to WhatsApp as a ready-written message with prices and total. No online payment.
- **Himachali touches**: Kullu-shawl pattern bands, kath-kuni (wood & stone) photo frame, Himachali topi, HP roadside milestone, and Devanagari accents.
- **Mobile, app-style**: bottom tab bar (Home · Menu · Order · Visit · Chat), a swipe-down order sheet, a swipeable gallery and compact menu rows. Visitors can "Add to Home Screen" and it opens full-screen like an app (`public/manifest.webmanifest`, icons in `public/icons/`).
- **Smooth scrolling** on desktop (Lenis). Phones keep their native scrolling, and visitors who prefer reduced motion get the browser default.

### Important editable files
- `src/data/menu.js` — menu categories, items, veg/non-veg (`diet`), prices (`price`, or `options` with a price each, e.g. Half / Full), coming-soon items and the craving-picker moods. Change a price there and it updates everywhere, including the order total.
- `src/data/siteConfig.js` — call number (`phone…`), a separate WhatsApp number for chats and orders (`whatsapp…`), address, opening hours (text + `openHour`/`closeHour` for the live badge), map search, Instagram and Facebook links.
- `public/images/zaiqa-logo.png` — your original logo. Replace only if you intentionally provide a new official logo.

## Notes
- WhatsApp opens a chat with the restaurant number and a prefilled message (or the guest's full order list). It does not process payments.
- A guest's order list is remembered in their own browser until they clear it.
- Google Maps uses the exact ZAIQA pin (`location` + `mapsShareLink` in `siteConfig.js`).
- Delivery charges (free above ₹799 within 8 km, ₹90 within 10 km, + ₹15/km beyond, max 25 km) live in `delivery` in `siteConfig.js`.
- Instagram and Facebook links appear in the header menu, gallery, Visit section and footer. Clear a URL in `siteConfig.js` to hide it.
- Gallery, welcome and callout photography are loaded from Unsplash over the internet. The hero scene is drawn in code (no image download).
- No customer reviews are fabricated; no testimonial section is shown until real customer feedback is available.
