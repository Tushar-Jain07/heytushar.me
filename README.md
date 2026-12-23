# Tushar Jain - Full Stack Developer Portfolio

A responsive dark/gold portfolio website built with Next.js, React, and Tailwind CSS. Features a sticky sidebar, URL-synced tab navigation, category-filtered projects, categorized skills with real tech icons, a Web3Forms-powered contact form, and PWA support.

## Features

- **Responsive Sidebar & Tab Layout** — Sticky profile card on desktop with collapsible contact details on mobile; tabs (`About`, `Resume`, `Portfolio`, `Contact`) synced to URL hashes (`#about`, `#resume`, `#portfolio`, `#contact`) with browser Back/Forward support.
- **Interactive Portfolio** — Category filtering (`All`, `Web Design`, `Applications`, `Web Development`), empty state handling, desktop hover overlays, and always-visible **Code** / **Live Demo** links for touch and keyboard users.
- **Unified Skills & Resume** — Categorized skill cards powered by a single data source (`src/data/skills.js`) with `react-icons` logos, education timeline, and direct PDF resume download.
- **Contact Form** — Form delivery via Web3Forms with inline success/error feedback and an embedded Ahmedabad map.
- **SEO, Performance & Accessibility** — Server-rendered HTML, consolidated Open Graph/Twitter metadata with a `1200×630` PNG preview, optimized WebP avatar via `next/image`, ARIA labels/roles, `prefers-reduced-motion` support, and a service worker that guards against caching error responses.

## Tech Stack

- **Framework:** Next.js 14.2 (Pages Router)
- **UI & Styling:** React 18.3, Tailwind CSS 3.4, `react-icons`
- **Analytics & Deployment:** Vercel Analytics, Vercel
- **Testing:** Jest 30, React Testing Library

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set your Web3Forms key:
   ```bash
   NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
npm test         # Run Jest in watch mode
npm run test:ci  # Run Jest once (CI mode)
```

## Project Structure

```text
Raj Portfolio/
├── __tests__/                  # Jest + React Testing Library tests
├── public/
│   ├── images/                 # Avatar (WebP) and project visuals
│   ├── favicon.svg             # Dark/gold TJ favicon
│   ├── og-image.png            # 1200x630 Open Graph preview image
│   ├── robots.txt              # Search engine crawler rules
│   ├── site.webmanifest        # PWA manifest
│   ├── sitemap.xml             # Sitemap
│   ├── sw.js                   # Service worker
│   └── Tushar_Jain_Resume.pdf  # Downloadable resume
├── src/
│   ├── components/
│   │   ├── Sidebar.js          # Profile card, contact info, social links
│   │   ├── TabNav.js           # Accessible desktop/mobile tab navigation
│   │   └── sections/
│   │       ├── About.js
│   │       ├── Resume.js
│   │       ├── Portfolio.js
│   │       └── Contact.js
│   ├── data/
│   │   ├── projects.js         # Portfolio projects and categories
│   │   └── skills.js           # Single source of truth for skills
│   ├── pages/
│   │   ├── _app.js             # Global layout, metadata & analytics
│   │   ├── _document.js        # HTML shell, fonts, manifest & SW registration
│   │   ├── 404.js              # Theme-matched 404 page
│   │   └── index.js            # Main page with URL-synced tab state
│   └── styles/
│       └── globals.css         # Theme CSS variables, card styles & animations
├── next.config.js
├── tailwind.config.js
└── vercel.json
```

## License

This project is open source and available under the MIT License.
