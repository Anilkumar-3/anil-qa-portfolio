# Anilkumar Patva — QA Portfolio

A responsive, creative dark-theme portfolio built with Next.js.

## 1. Install prerequisites
- Install Node.js LTS from https://nodejs.org/
- Install Git from https://git-scm.com/
- Create a GitHub account if you do not already have one.

## 2. Run locally
Open this folder in VS Code, then open Terminal:

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## 3. Personalize before publishing
In `app/page.jsx`, replace:
- `YOUR_EMAIL@example.com` with your professional email.
- LinkedIn and GitHub placeholder links with your profile URLs.
- Project summaries with approved, accurate project details and outcomes.
- Add a resume PDF to `public/` and add a visible resume link if desired.

Review every claim and remove anything you cannot comfortably explain in an interview.
Do not publish confidential client, employer or customer information.

## 4. Push to GitHub
Create a new empty GitHub repository named `anil-qa-portfolio`.
Then run these commands from this folder:

```bash
git init
git add .
git commit -m "Create QA portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/anil-qa-portfolio.git
git push -u origin main
```

## 5. Deploy free on Vercel
1. Sign in at https://vercel.com using GitHub.
2. Click **Add New → Project**.
3. Import `anil-qa-portfolio`.
4. Keep the detected Next.js settings.
5. Click **Deploy**.

Vercel will provide a public `*.vercel.app` URL. Every push to `main` can trigger a redeployment.

## Notes
- This starter does not include a backend or contact form service. The email button opens the visitor's email app.
- Google Fonts are loaded from Google Fonts; system fallbacks are included.
- The project summaries are intentionally conservative placeholders based on your QA work areas. Replace them with verified examples before sharing the site.
