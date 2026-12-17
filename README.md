# Rimal Endurance
## Quick run (no install)
Double-click index.html. Admin: admin.html, password admin123. Data stays in this browser.
## MySQL mode
1. mysql -u root -p < database.sql
2. npm install
3. Set DB_PASSWORD and ADMIN_KEY, then npm start
   (PowerShell: $env:DB_PASSWORD="..."; $env:ADMIN_KEY="..."; npm start)
4. Open http://localhost:3000 and sign in to admin with your ADMIN_KEY.
## Photos and videos (use these exact names)
assets/images/place1.jpg, place2.jpg, place3.jpg, race1.jpg, race2.jpg, news1.jpg, rider1.jpg, rider2.jpg, video-poster.jpg
assets/videos/ride1.mp4

Optional hero photo: assets/images/hero.jpg (a wide desert or race photograph; a dark green overlay is applied automatically). Without it the hero shows a contour-line pattern.

## Arabic version
A language button (English / العربية) sits in the header. The choice is remembered. All fixed text lives in js/i18n.js (English on the left, Arabic on the right): edit or add lines there. In admin, fill the optional Arabic title and details so new items show in Arabic too.
Already have the MySQL database? Run once: ALTER TABLE items ADD COLUMN title_ar VARCHAR(150) DEFAULT '', ADD COLUMN detail_ar TEXT;

## Home page video
assets/videos/hero.mp4 plays muted behind the hero (with a pause button). It is a generated preview loop: replace it with real ride footage (about 10 to 20 seconds, under 8 MB, 1920x1080) keeping the same name. If the file is missing, animated contour lines show instead.
assets/videos/ride1.mp4 appears in the "Watch the ride" section on the home page (the section hides itself until the file exists).

## Home page photo strip
assets/images/gallery1.jpg to gallery5.jpg fill the "From the desert" section (gallery1 is the large one; landscape photos, 1600 px wide). An empty slot shows its file name.

## New features
**Settings to change first** (top of js/extras.js): `whatsapp` (currently 971553155369, digits only), `fee` (entry fee, AED), `currency`. If you use the Node server, set `FEE_AED` to the same fee.

- **WhatsApp**: floating button on every page; opens a chat with a prefilled message.
- **Weather**: home page, live conditions and a 4-day forecast for Al Wathba, Liwa and Al Qudra (Open-Meteo, no key needed).
- **Moving offers text**: bar under the header on the home page. Add offers in Admin > Section "Offer (moving banner)": Title is the text, Date is the last day it shows. It hovers-pause and has a pause button.
- **Newsletter**: sign-up box above the footer on every page. Admin shows the list and a CSV download. Offline mode stores it in the browser; database mode stores it in the `subscribers` table.
- **Admin photo upload from a phone**: "Take a photo" opens the camera, "Choose from gallery" opens the photo library. Photos are shrunk to 1400 px first. Offline mode keeps them in that browser only; in database mode (npm start) they are uploaded to assets/uploads and shared with every visitor.
- **Registration and card payment**: register.html. Pick a race, apply a coupon, pay by card.
  - Without Stripe it is a demo: the card form is checked in the browser (number check, expiry, CVC), nothing is charged and card details are never stored or sent.
  - For real payments: create a Stripe account, then run `STRIPE_SECRET_KEY=sk_live_... SITE_URL=https://your-domain npm start`. Visitors are sent to Stripe's secure page; the entry is saved as "pending" in the `registrations` table. Add a Stripe webhook (checkout.session.completed) to mark entries paid, or check the Stripe dashboard. A static host such as GitHub Pages cannot take payments because it has no server.
- **Coupons**: Admin > "Coupon code": Title = code, Details = percent off, Date = last valid day. Samples: DESERT20 (20%), RIMAL10 (10%). In database mode codes are checked on the server and hidden from visitors; in offline mode they are visible in the page data.
- **Articles**: articles.html and a home section. Admin > "Article": write the text in Details with a blank line between paragraphs; the optional photo is the header image.
- **Gallery**: new mosaic with filters, hover reveal, and a full-screen viewer (arrow keys, swipe on phones, Escape to close). Uploaded rider and media photos join it automatically. Videos added as Media appear under "Films".
- **Motion**: page fade between pages, content that eases in as you scroll, smooth hover effects. All switch off for visitors who prefer reduced motion.

Existing database: run the new statements at the end of database.sql once (adds `subscribers`, `registrations` and sample offers, coupons and an article).
Arabic is included for all new text.
