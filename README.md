# Inchi Tape — Universal Clothing Size Translator (Static Frontend)

A 100% pure frontend React / Next.js static website that solves inconsistent clothing sizing across **28 Indian and global fashion brands** (India, USA, UK, Europe, and Japan). Runs completely in the browser with **zero backend, zero database, and zero login/signup** so you can deploy it **100% free** anywhere.

## Included Features
- **Landing Page (`/`)**: Hero Passport preview, live cross-brand translator widget with region tabs, Indian apparel return stats, 3-step workflow, Shoppers vs. Brands value props, and FAQs.
- **Measurement Studio (`/profile`)**: Anonymous measurement presets saved locally in browser `localStorage`, Quick Estimator (height/weight/build) & Detailed 8-point tape mode, `Inches`/`CM` toggle, JSON export, and live size card.
- **World Size Decoder (`/checker`)**: Instant client-side comparison across 28 brands (Zara, H&M, Nike, Adidas, Gap, Ralph Lauren, Marks & Spencer, Uniqlo, Snitch, Bewakoof, Fabindia, Manyavar, Allen Solly, Biba & more), region filters, brand search, Garment Chart Inspector, and `IN / US / UK / EU / JP` global matrix.
- **For Brands (`/brands`)**: Interactive ₹ INR Return-Savings ROI Calculator, live Product Detail Page (PDP) widget simulator, and copyable static `/widget.js` embed snippet.
- **Custom Chart Studio (`/dashboard`)**: Edit custom garment measurement rows (`S`–`XXL`) and test shopper sizes live in the browser.
- **Static Embed Widget (`/widget` & `/widget.js`)**: Pure browser JS widget + iframe modal.

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Free Static Deployment
```bash
npm run build
```
This exports a pure static site to the `out/` directory (zero Node server or database required). Upload or connect it for free on:
- **Vercel** (Framework: Next.js, static export works automatically)
- **Netlify** (Build command: `npm run build`, Publish directory: `out`)
- **Cloudflare Pages** (Build command: `npm run build`, Output directory: `out`)
- **GitHub Pages** (Deploy contents of `out/`)
