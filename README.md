# Jamila Home — Redesign Concept
Designed by Machellix. Sales demo, frontend only.

## Run
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/ (Vercel/Netlify SPA rewrites included)

## Hero video
Drop the film at public/videos/hero.mp4 (H.264, 1920x1080, muted loop, ~10–20s).
Fallback order: hero.mp4 → jamilahome.com SOFA1.mov → poster image. Config: src/config/site.ts (HERO_MEDIA).

## Data
- src/config/site.ts — phones, emails, WhatsApp, showrooms, socials, services (verified from jamilahome.com)
- src/data/products.ts — 95 real products (names, slugs, images from jamilahome.com). No prices/specs invented.
- src/data/collections.ts — 7 collection pages + style stories

## What's real vs simulated
Real: search, filters (category/collection/style), sorting, wishlist + bag (localStorage), WhatsApp/mailto enquiries, map embeds, directions.
Simulated: checkout = quotation request (sent via WhatsApp/email, no payment), account page, newsletter.

## To confirm with client
Opening hours (not published), hero film, permission to use product imagery (hotlinked from jamilahome.com).
