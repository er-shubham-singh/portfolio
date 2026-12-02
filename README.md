# Shubham Singh — Freelance Full Stack Developer Portfolio

A fast, dark-first personal portfolio built with **Next.js 14 (App Router)**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, and **Nodemailer**. Designed to communicate credibility, highlight real-world full stack case studies, and convert visiting clients into inquiries within 60 seconds.

## Features

- **Dark-first Design System**: `#07090F` canvas, `#0F1322` glass cards, `#6366F1 -> #22D3EE` indigo-to-cyan accent gradient, and smooth light/dark toggle (`next-themes`).
- **Motion & Polish**: Word-by-word hero headline reveal, count-up metrics, lazy-loaded `@react-three/fiber` desktop backdrop (with low-spec and `prefers-reduced-motion` fallback), magnetic desktop buttons, cursor-follow card spotlight, 3D hover tilt, scroll-driven Process timeline, and `layoutId` active pills.
- **Data-driven Case Studies**: Projects and services live in `data/projects.js`, `data/services.js`, and `data/profile.js` with statically generated `/projects/[slug]` case study routes.
- **Contact & Anti-spam**: Validated inquiry form wired to `POST /api/contact` with Nodemailer SMTP delivery, hidden honeypot protection, and per-IP sliding-window rate limiting, plus direct WhatsApp, copy-email, and Resume PDF download.
- **SEO & Analytics**: Dynamic Open Graph image (`/opengraph-image`), JSON-LD `Person` schema, `next-sitemap` (`sitemap.xml` + `robots.txt`), custom `404` page, and `@vercel/analytics`.

## Folder Structure

```text
app/
  about/page.js           # About & Experience page
  api/contact/route.js    # Rate-limited Nodemailer contact endpoint
  contact/page.js         # Contact form & direct channels page
  process/page.js         # 4-step scroll-animated process page
  projects/[slug]/page.js # Static case study pages
  services/page.js        # Services & grouped tech stack page
  work/page.js            # Filterable featured work page
  globals.css             # Theme tokens & architectural grid/noise background
  layout.js               # Fonts, metadata, JSON-LD Person schema, Analytics
  not-found.js            # Custom 404 page
  opengraph-image.js      # Dynamic OG image
  page.js                 # Studio landing page (Hero, Marquee, Flagship Preview)
components/
  sections/               # Hero, HeroCanvas, HomeHighlights, Marquee, FeaturedWork, Services, Process, Skills, About, Contact
  shared/                 # Navbar, Footer, PageCTA, ProjectCard, ThemeProvider, ThemeToggle, FloatingWhatsApp
  ui/                     # Button, Badge, Card, CountUp, MotionIcon3D, Reveal, SectionHeading
data/
  profile.js              # Personal bio, stats, experience, contact links
  projects.js             # Featured work & case study content
  services.js             # Services, 4-step process, grouped skills
lib/
  rateLimit.js            # In-memory sliding-window rate limiter
  utils.js                # Helpers & WhatsApp URL builder
  validation.js           # Shared client/server contact form validation
public/
  projects/               # Project preview graphics
  avatar.svg              # About section portrait illustration
  resume.pdf              # Downloadable resume PDF
```

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` and fill in your site URL and SMTP credentials (for example, a Gmail App Password):

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=shubham.singh7985@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_TO_EMAIL=shubham.singh7985@gmail.com
CONTACT_FROM_EMAIL=shubham.singh7985@gmail.com
```

3. **Run locally**

```bash
npm run dev
```

4. **Lint & build for production**

```bash
npm run lint
npm run build
```

## How to Add or Edit a Project

You do **not** need to edit any React components to add a project:

1. Add a screenshot image in `public/projects/` (e.g., `my-project.png` or `.svg`).
2. Open `data/projects.js` and append a new object to the `PROJECTS` array with `slug`, `title`, `subtitle`, `outcome`, `categories` (`"Web App"`, `"Dashboard"`, `"MERN"`, `"Landing Page"`), `tech`, `image`, `liveUrl`, `githubUrl`, `problem`, `solution`, `features`, `techBreakdown`, `screenshots`, `result`, and `learned`.
3. Run `npm run build` — Next.js will automatically generate `/projects/<slug>` and update `public/sitemap.xml`.

## Updating Profile Links

Update `github`, `linkedin`, or `stats` anytime in `data/profile.js`.
