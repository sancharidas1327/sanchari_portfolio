# Sanchari Das - Personal Portfolio Website

A modern, responsive, high-performance portfolio website built with HTML5, Tailwind CSS, Lucide Icons, and Vanilla JavaScript.

Deployed URL: [https://sancharidas1327.github.io/sanchari_portfolio/](https://sancharidas1327.github.io/sanchari_portfolio/)

## Features
- **Hero Section**: Animated gradient mesh background, status badge, code terminal snippet.
- **About Me**: In-depth personal story, current roles at Enginow, GSSoC '26, and NEXUS VIT.
- **Technical Skills**: Categorized skills (Frontend, Backend, AI/ML & Agents, Databases, Languages, Tools & DevOps).
- **Interactive Experience Timeline**: Timeline showcasing Machine Learning Internship, Open Source, and Leadership roles.
- **Filterable Projects Showcase**: Dynamic project grid filtered by Full-Stack, AI/ML, and Frontend UI.
- **Education & Credentials**: VIT Chennai B.Tech CSE (AI & ML), IIT Guwahati Credit Program, and verified simulations/certifications.
- **Interactive Contact Form**: Click-to-copy email/phone functionality, direct social links, mailto integration.
- **Automated GitHub Pages Deployment**: GitHub Actions workflow included.

---

## 🚀 How to Deploy to GitHub Pages

### Option 1: Pushing via Git CLI (Recommended)

Open PowerShell or Command Prompt in this project directory (`C:\Users\sancharidas\.gemini\antigravity\scratch\sanchari_portfolio`):

```bash
git init
git add .
git commit -m "Initial portfolio release for Sanchari Das"
git branch -M main
git remote add origin https://github.com/sancharidas1327/sanchari_portfolio.git
git push -u origin main --force
```

### Enable GitHub Pages in Repository Settings:
1. Go to your repository on GitHub: `https://github.com/sancharidas1327/sanchari_portfolio`
2. Click on **Settings** -> **Pages**.
3. Under **Build and deployment**:
   - **Source**: Select `GitHub Actions` (or `Deploy from a branch` -> Select `main` branch).
4. Click **Save**. Your site will be live at:
   👉 **`https://sancharidas1327.github.io/sanchari_portfolio/`**

---

## 💻 Local Testing
To preview the website locally on your machine:
```bash
# Run local HTTP server with Python
python -m http.server 8080
```
Then open `http://localhost:8080` in your web browser.
