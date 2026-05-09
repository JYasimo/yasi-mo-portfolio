# Portfolio — Yasaman Mohammadi

Personal portfolio website built with Next.js 15, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes (light/dark mode)
- **Language**: TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customising Content

All content lives in a single file: **`data/index.ts`**

Update these exports to personalise the site:

| Export | What it controls |
|--------|-----------------|
| `personal` | Name, title, tagline, email, LinkedIn, GitHub |
| `about` | About section headline, body paragraphs, stats |
| `projects` | Project case studies |
| `experience` | Work history and education timeline |
| `skills` | Skill categories and tags |

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — no configuration needed

## Project Structure

```
├── app/
│   ├── globals.css        # Global styles + Tailwind
│   ├── layout.tsx         # Root layout with metadata + theme
│   └── page.tsx           # Main page
├── components/
│   ├── layout/
│   │   ├── Header.tsx     # Fixed nav with scroll detection
│   │   └── Footer.tsx     # Footer with social links
│   ├── providers/
│   │   └── ThemeProvider.tsx
│   ├── sections/
│   │   ├── Hero.tsx       # Full-height hero
│   │   ├── About.tsx      # About + stats
│   │   ├── Projects.tsx   # Case studies with modal detail view
│   │   ├── Experience.tsx # Timeline
│   │   ├── Skills.tsx     # Skill category grid
│   │   └── Contact.tsx    # Contact form + social links
│   └── ui/
│       └── ThemeToggle.tsx
├── data/
│   └── index.ts           # ← All content lives here
└── lib/
    └── utils.ts
```
