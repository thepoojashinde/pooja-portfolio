# Pooja Shinde — Developer & Writer Portfolio

A responsive React + Vite portfolio website designed to present development projects, writing, education and experience in one place.

## 1. Personalise before publishing

Open `src/main.jsx` and update the `profile` object near the top:

- `substack` (add your Substack profile URL when ready)
- `resume` (add your PDF to `public/resume.pdf` if you want a downloadable resume)

Replace every placeholder URL with your real links. If you do not have a link yet, you can leave it as `""` or remove the corresponding link from the page.

### Important content checks

- The writing cards are sample portfolio concepts, not claims of published work. Replace them with your own writing samples and links before sharing the portfolio.
- SkillBridge, PetrolOps and Medical Image Denoising already have their live demo and GitHub links filled in from your resume.
- Review project descriptions and experience details for accuracy.
- Add your resume PDF to `public/resume.pdf` if you want to enable the resume link. The current site does not display a resume download button; you can add one when you have your final PDF.

## 2. Run locally

Install Node.js (LTS), then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

To test the production build:

```bash
npm run build
npm run preview
```

## 3. Upload to GitHub

1. Create a new GitHub repository, for example `pooja-portfolio`.
2. Extract this ZIP.
3. Upload the contents of this folder (the `src` folder, `public` folder, `package.json`, `index.html`, etc.) to the repository root.
4. Commit the files.

Or use Git from the project folder:

```bash
git init
git add .
git commit -m "Add personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/pooja-portfolio.git
git push -u origin main
```

## 4. Deploy free with Vercel

1. Sign in at https://vercel.com using GitHub.
2. Select **Add New → Project**.
3. Import your `pooja-portfolio` repository.
4. Vercel should detect Vite automatically.
5. Click **Deploy**.

Build command: `npm run build`  
Output directory: `dist`

Whenever you push changes to GitHub, Vercel can redeploy the site automatically.

## 5. Suggested next improvements

- Replace sample writing cards with real Substack articles.
- Add real project screenshots and working repository/demo links.
- Add a downloadable PDF resume.
- Add a custom domain if you want one.

## Project interactions

Each project card opens an in-page detail panel when clicked. The panel includes a project summary, implementation details, technology tags, and buttons for the live demo and GitHub repository.


## Personal photographs and writing covers

- `public/images/pooja-portrait.webp` is the portrait supplied by Pooja and is used in the homepage and About section.
- The four writing-card cover previews are crops from the Substack posts-list screenshot supplied in the conversation. They are visual previews; replace them with full-resolution original article images if you later export/download those originals.
- Each writing card links to its corresponding Substack article.
