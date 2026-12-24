# G. Shivaji — AI/ML Engineer & Data Science Portfolio

A high-craft, zero-build, recruiter-ready portfolio web app built from G. Shivaji's resume.

## Features
- **Interactive Embedding Constellation Canvas** — mouse-reactive neural graph with traveling semantic pulses (60fps, reduced-motion aware).
- **3 Switchable Themes** — Obsidian Dark, Emerald Matrix, and Executive Light (`Paper`).
- **Interactive AI Architecture Pipeline** — click any of the 5 stages (`Ingest & OCR` → `Chunk & Embed` → `Vector Search` → `LLM & Tool Calling` → `Guardrails & UI`).
- **Projects Lab with Interactive Mini-Demos**:
  - *AI Job Application Tracker & Outreach Agent*: 3-tool calling trace (`extract_job_details`, `check_duplicate_application`, `save_and_draft_email`).
  - *MediLens*: OCR lab report reference-range flagger & Pydantic JSON preview.
  - *Crop Leaf Disease Classifier*: SVM / Random Forest / KNN pipeline & feature explorer.
  - *Car Lease Contract Analyzer (Infosys Springboard)*: source-cited RAG clause preview.
- **Ask Shivaji AI** — grounded recruiter assistant with instant source citations linking back to resume sections.
- **Command Palette (`Ctrl+K` / `⌘K`)** — jump anywhere, switch themes, copy email/phone, or open the ATS resume.
- **Printable ATS Resume Modal** — clean one-page layout with one-click Print / Save as PDF.
- **Skill-to-Project Cross-Highlighting** — click any skill chip to highlight every project using it.

## 1. Add Your Exact Links (30 seconds)
Open `data.js` and update the URLs inside `PORTFOLIO_DATA.profile.links` and each project's `repoUrl`:
- `linkedin`
- `github`
- `leetcode`
- Each project & certification `repoUrl`

## 2. Preview Locally
```powershell
cd c:\smart_url_shorten\portfolio
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

## 3. Get a Public Shareable Link (Free)
Pick any option — no build step required:
- **Netlify Drop (fastest, 15 seconds):** Go to https://app.netlify.com/drop and drag the `portfolio` folder onto the page to get a live `https://*.netlify.app` link instantly.
- **Vercel:** Run `npx vercel --prod` inside `c:\smart_url_shorten\portfolio`.
- **GitHub Pages:** Push the `portfolio` folder contents to a GitHub repo named `<username>.github.io` and enable Pages in Settings.
