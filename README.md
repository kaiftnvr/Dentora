# Dentora Clinic website

A static multi-page site. Nothing to build.

Pages: `index.html` (Home), `treatments.html`, `dentists.html`, `about.html`, `book.html`, `contact.html`.
Shared files: `style.css`, `script.js`, `favicon.svg`, `images/`.

## Deploy with GitHub and Vercel
1. Create a GitHub repository and push this folder:
   ```
   git init
   git add .
   git commit -m "Dentora Clinic site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/dentora-site.git
   git push -u origin main
   ```
2. In Vercel choose **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Deploy.

Every push to `main` redeploys. With `cleanUrls` on, pages also load as `/treatments`, `/book` and so on.

## Replace before going live
- Phone `+91 00000 00000` and WhatsApp `910000000000` (search both across the `.html` files and `script.js`).
- Email `hello@dentora.example` in `contact.html`.
- Dentist names, qualifications, bios, address, hours and social links are sample content.
- Several photos in `images/` come from other clinics; replace them with the clinic's own files using the same names.
- Booking sends a WhatsApp message and cannot see taken slots, so the clinic confirms every request.
