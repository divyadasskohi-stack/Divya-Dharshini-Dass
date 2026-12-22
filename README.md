# Divya Dharshini A — Personal Cyber Security Portfolio

A modern, dark-themed, responsive personal portfolio website built with pure semantic HTML5, CSS3, and vanilla JavaScript—optimized for fast loading, accessibility, and SEO with zero build step required.

## Files Overview

- **`index.html`** — Complete semantic page layout with SEO metadata, JSON-LD structured data, navigation, hero terminal panel, and all portfolio sections.
- **`styles.css`** — Obsidian black & dark navy design system with neon blue (`#00d4ff`) and subtle emerald green (`#10b981`) highlights, glowing borders, animations, and responsive breakpoints.
- **`config.js`** — **Start here to customize!** Single file holding all editable placeholders (contact links, resume path, form endpoint, toolkit chips, education extras, projects, and achievements).
- **`script.js`** — Interactive behaviors: ambient cyber-network canvas, active navigation scroll spy, mobile menu, cursor-tracking spotlight cards, project detail modal, Download Resume handler, copy-email toast, and contact form validation.

## Quick Customization Checklist (`config.js`)

Before sharing your portfolio on your resume or LinkedIn, replace these placeholders inside `config.js`:

1. **Contact Details & Social Links**
   - `contact.email` — Your real email address.
   - `contact.linkedinUrl` and `contact.linkedinLabel` — Your LinkedIn profile URL.
   - `contact.githubUrl` and `contact.githubLabel` — Your GitHub profile URL.
2. **Resume PDF Download**
   - Create an `assets/` folder beside `index.html`.
   - Copy your resume PDF there (e.g. `assets/Divya_Dharshini_A_Resume.pdf`).
   - Set `resumeUrl: "assets/Divya_Dharshini_A_Resume.pdf"` in `config.js`.
3. **Education (Optional Fields)**
   - Update `education.period` (e.g. `"2025 – 2029"`) and optionally `education.score`.
   - Edit or remove the optional previous-education block in `index.html`.
4. **Technical Toolkit**
   - Fill `toolkit.languages`, `toolkit.security`, and `toolkit.workflow` with tools and languages you have genuinely worked with.
5. **Projects**
   - For each project (`saas-alert`, `ai-threat-intel`, `cyber-analytics`), update `status`, `technologies`, `objectives`, `notes`, and `githubUrl`.
6. **Achievements**
   - Replace the placeholder entries under `hackathons`, `technical`, and `academic` with verified events, participation details, and honors (set `verified: true` to switch an item to a solid neon border).
7. **Live Contact Form (Optional)**
   - By default, the form runs in **Preview Mode** with validation and a `mailto:` fallback link.
   - To receive messages directly, create a free form endpoint on Formspree or Web3Forms and paste it into `formEndpoint`.
8. **SEO Open Graph Tags (Optional)**
   - Once deployed, uncomment and update `og:url`, `og:image`, and `<link rel="canonical">` inside `index.html`.

## Preview Locally

Double-click `index.html` to open it in your browser, or serve it locally with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Free Deployment Options

- **GitHub Pages:** Push this folder to a GitHub repository, open **Settings → Pages**, choose the `main` branch and `/ (root)` folder, and save.
- **Netlify:** Drag and drop the entire folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel:** Import the repository from GitHub with no build command and output directory set to `.`.
