# Scholar Coaching Center

A responsive, GitHub-ready React website recreated from the navy, coral and sunshine-yellow homepage design created for Scholar Coaching Center. This is an independent code version; edits made here do not automatically sync back to the Framer project.

## Included

- Responsive desktop, tablet and mobile layouts.
- Mobile navigation menu with keyboard Escape support.
- Course cards for:
  - School Tuition — all subjects, Classes 1–10.
  - Science & Mathematics — Classes 9–12.
  - Vedic Mathematics.
- About, learning approach, student stories, contact and footer sections.
- Enquiry form with browser validation and two delivery options:
  1. Formspree (recommended for a traditional website contact form).
  2. A pre-filled WhatsApp enquiry (no backend required).
- SEO title and description, social preview image, favicon and accessible labels.
- GitHub Actions workflow to build and deploy to GitHub Pages.

## 1. Run the website locally

Install Node.js 22.12 or newer (or Node 20.19 or newer), then open this folder in VS Code or a terminal.

```bash
npm install
```

Create your local environment file:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux**

```bash
cp .env.example .env
```

Start the development server:

```bash
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

Build the production website:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 2. Add real coaching centre details

Open `.env` and update the values. Do not commit `.env` because it is ignored by Git.

```env
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
VITE_PHONE_DISPLAY=+91 XXXXX XXXXX
VITE_CENTER_ADDRESS=Full coaching centre address, Jaipur, Rajasthan
VITE_ENQUIRY_EMAIL=your-enquiry-email@example.com
VITE_FORMSPREE_ENDPOINT=
```

Important:

- Replace `91XXXXXXXXXX` with the real WhatsApp number in international format, digits only. Do not include `+`, spaces or dashes in `VITE_WHATSAPP_NUMBER`.
- The phone display value can include `+`, spaces and dashes.
- Add the full centre address and an email address only if those details should be public.
- Restart `npm run dev` after changing `.env`.

### Option A — Receive enquiries in WhatsApp

Leave `VITE_FORMSPREE_ENDPOINT` blank and set `VITE_WHATSAPP_NUMBER`.

When a visitor submits the form, the website validates the fields and opens WhatsApp with a message containing the visitor's name, phone number, selected course and message. The visitor reviews the message and presses **Send** in WhatsApp. This is a hand-off to WhatsApp, not a silent/background message send.

### Option B — Send enquiries to an online form inbox

1. Create a form at [Formspree](https://formspree.io/).
2. Copy the form endpoint provided by Formspree (it looks like `https://formspree.io/f/xxxxxxxx`).
3. Put it in `.env`:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

4. Restart the local server and test a submission. Formspree handles delivery to the email address configured in your Formspree account.

The Formspree endpoint is intended to be public client-side configuration. Do not put private API keys or passwords in any `VITE_` variable.

## 3. Put the code on GitHub

1. Create a new empty repository on GitHub, for example `scholar-coaching-center`.
2. Extract this ZIP file and open a terminal in the extracted `scholar-coaching-center` folder.
3. Run:

```bash
git init
git add .
git commit -m "Create Scholar Coaching Center website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## 4. Publish on GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open **Settings → Secrets and variables → Actions → Variables** and add any public settings you use:

| Variable name | Value |
| --- | --- |
| `WHATSAPP_NUMBER` | International WhatsApp number, digits only |
| `PHONE_DISPLAY` | Public phone display, e.g. +91 ... |
| `CENTER_ADDRESS` | Public coaching centre address |
| `ENQUIRY_EMAIL` | Public enquiry email address |
| `FORMSPREE_ENDPOINT` | Optional Formspree form endpoint |

5. Push to `main` (or run the workflow manually from **Actions**). GitHub Actions will build the site and publish the `dist` folder to GitHub Pages.

The Vite configuration uses relative asset paths, so the site can run from a GitHub Pages repository URL as well as a custom domain.

## 5. Customise the content and design

- `src/App.jsx` — homepage sections and copy.
- `src/data/content.js` — course cards and learning principles.
- `src/config.js` — reads the public environment settings.
- `src/components/EnquiryForm.jsx` — enquiry form validation and delivery logic.
- `src/styles.css` — colours, typography, spacing, responsive layout and interactions.
- `public/favicon.svg` — browser icon.
- `public/social-preview.svg` — social sharing graphic.

Course descriptions and centre contact details should be checked by the coaching centre before the website is published. Student marks, achievements and testimonials are intentionally left as placeholders until verified information and permission to publish are available.

## Notes

- This is a React/Vite codebase and is independent of the Framer editor. It can be version-controlled and deployed from GitHub.
- The website is frontend-only. Enquiry delivery is enabled once either WhatsApp or Formspree is configured. There is no custom database or admin dashboard in this starter.
- Google Fonts are loaded from Google Fonts. The site still renders with fallback fonts if the font service is unavailable.
