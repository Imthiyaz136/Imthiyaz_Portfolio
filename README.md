# imthiyaz-portfolio

Personal portfolio website for Imthiyaz R Mohammad — SDET specializing in automation testing, API validation, and retail SCM quality engineering.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Syne (display) · DM Sans (body) · JetBrains Mono (code)
- **Theme**: Dark, terminal-inspired, GitHub-aesthetic

## Features

- Animated typewriter hero with live role cycling
- Terminal-style JSON profile card
- Project cards with impact metrics
- Timeline-based experience section
- Skill proficiency visualizations
- Fully responsive (mobile-first)
- Smooth scroll navigation with blur navbar

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/imthiyaz-portfolio.git
cd imthiyaz-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

No environment variables required.

## Project Structure

```
imthiyaz-portfolio/
├── app/
│   ├── globals.css       # Global styles + Tailwind
│   ├── layout.js         # Root layout + metadata
│   └── page.js           # Main page (assembles all sections)
├── components/
│   ├── Navbar.js         # Fixed nav with scroll blur
│   ├── Hero.js           # Typewriter hero + stats
│   ├── About.js          # Bio + terminal card
│   ├── Projects.js       # Featured work with impact
│   ├── Experience.js     # Timeline-based experience
│   ├── Skills.js         # Skill groups + proficiency bars
│   ├── Contact.js        # Contact cards + CTA
│   └── Footer.js         # Footer
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```
