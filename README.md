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
