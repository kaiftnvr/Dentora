# Dentora Clinic website

A static site: `index.html`, an `images/` folder and nothing to build.

## Deploy with GitHub and Vercel
1. Create a new GitHub repository and push this folder to it:
   ```
   git init
   git add .
   git commit -m "Dentora Clinic site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/dentora-site.git
   git push -u origin main
   ```
2. In Vercel choose **Add New > Project**, import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

Every push to `main` redeploys automatically.

## Replace before going live
- Phone `+91 00000 00000` (search `910000000000` and `+91 00000 00000` in `index.html`): used by the call and WhatsApp buttons.
- Email `hello@dentora.example` in the Contact section.
- Dentist names, qualifications, bios, address, hours and social links are sample content.
- Several photos in `images/` come from other clinics; swap in the clinic's own files with the same names.
- The booking form sends a WhatsApp message. It cannot see which slots are taken, so the clinic confirms each request.
