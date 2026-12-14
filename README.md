# Apsana R — UI/UX Design Portfolio

A fast, static portfolio site. There's no build step and nothing to install: every page is plain HTML, CSS and JavaScript, and all content lives in three files in `content/`.

```
portfolio/
├── index.html            Home: hero, selected work, approach, about, writing, contact
├── work.html             All case studies, with category filters (automatic)
├── case-study.html       One template that renders every case study (?p=<id>)
├── about.html            Background, journey, philosophy, skills & tools
├── blog.html             Medium articles
├── resume.html           Resume + Download button
├── contact.html          Email, LinkedIn, Medium
├── content/
│   ├── profile.js        ← your details, links, experience, skills
│   ├── projects.js       ← every case study
│   └── posts.js          ← Medium articles
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── img/              favicon, social-share image
│   ├── projects/<id>/    images for each case study
│   └── resume/           resume PDF
├── sitemap.xml, robots.txt
└── serve.ps1             local preview server
```

## Add a new case study (weekly)

1. Create a folder `assets/projects/<project-id>/` and put your exported Figma screens in it (PNG, JPG or WebP; about 1600px wide works well).
2. Open `content/projects.js`, copy the **TEMPLATE** at the bottom, paste it into the list and fill it in.
   - `id` is the web address of the page, e.g. `case-study.html?p=my-project`.
   - `category` drives the filters on the Work page. Filters are created automatically.
   - `featured: true` also puts it on the home page.
   - Leave out any section you don't have content for. Sections always appear in the same order, so every case study is laid out the same way.
3. Save. The project appears on the Work page, sorted newest first by `date`, and gets its own case study page.
4. Optional: add its address to `sitemap.xml`.

## Add a Medium article

Open `content/posts.js` and add an entry with the title, description, date (`YYYY-MM-DD`) and Medium URL. Thumbnails are optional; without one, a typographic cover is generated.

Also put your Medium profile address in `content/profile.js` → `medium: "..."`. The Medium links in the footer and on the Contact page then appear automatically.

## Update the resume

Replace `assets/resume/Apsana-R-UI-UX-Designer-Resume.pdf` with your new PDF, keeping the same file name. If the details change, update the matching lists in `content/profile.js`.

## Add your photo

Save it as `assets/img/apsana.jpg` (square, at least 400×400) and set `photo: "assets/img/apsana.jpg"` in `content/profile.js`.

## Preview on your computer

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open http://localhost:8080.

## Put it online (free)

- **Netlify Drop**: go to app.netlify.com/drop and drag the `portfolio` folder onto the page.
- **Vercel / GitHub Pages**: push this folder to a GitHub repository and import it. No build settings are needed.

Live at https://apsana-r-portfolio.vercel.app. To publish changes, run `vercel deploy --prod` from this folder.

## Images

All images are stored locally in `assets/projects/<id>/`, so the site doesn't depend on any other website. An image block with an empty `src` is hidden automatically.
