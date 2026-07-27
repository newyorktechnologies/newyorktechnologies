# NewYork Technologies — Website

A modern, animated, multi-page marketing website for **NewYork Technologies**
("Automate. Innovate. Grow."), built with React, React Router, **Tailwind CSS**,
and **Framer Motion**.

## Pages

| Route            | Page          |
|-------------------|---------------|
| `/`               | Home          |
| `/about`           | About Us      |
| `/services`         | Services      |
| `/products`         | Products      |
| `/portfolio`        | Portfolio     |
| `/testimonials`      | Testimonials  |
| `/contact`          | Contact Us    |

## Tech stack

- **React 18** + **React Router 6** (client-side routing, animated route transitions)
- **Vite** (dev server & build)
- **Tailwind CSS** for styling — design tokens (colors, fonts, shadows, radii) live in `tailwind.config.js`
- **Framer Motion** for premium animation: scroll-reveals, hover lifts, staggered cards, floating hero image, animated mobile menu, page transitions
- **lucide-react** for icons
- A handful of hand-written CSS keyframes in `src/index.css` (under `@layer utilities`) power the signature "automation node-network" motif (pulsing connected nodes/data lines) used across hero sections and CTA bands

## Images

Placeholder photography comes from **[Lorem Picsum](https://picsum.photos)**
(free to use for any purpose, no attribution required), referenced directly by
URL in `src/data/content.js` under the `IMAGES` object — nothing to download,
they load at runtime. Swap these for real brand photography before launch:

- `IMAGES.hero` — hero panel image (Home)
- `IMAGES.about` / `IMAGES.whyUs` — About & Home sections
- `IMAGES.pageHead.*` — background image behind each inner page's header banner
- `PORTFOLIO[].image` — thumbnail for each portfolio project card

## Project structure

```
newyork-technologies/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Navbar, Footer, Reveal, NodeNetwork, PageHead, PageTransition, BackToTop, etc.
│   ├── pages/              # One file per route
│   ├── data/
│   │   └── content.js       # All site copy + image URLs — edit this to update text/images
│   ├── hooks/
│   │   └── useReveal.js      # (legacy IntersectionObserver hook, kept for reference)
│   ├── App.jsx               # Route definitions + page transition wrapper
│   ├── main.jsx               # App entry point
│   └── index.css               # Tailwind directives + custom animation utilities
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── .github/workflows/deploy.yml   # Auto-deploy to GitHub Pages
```

## Getting started locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The production files are output to `dist/`.

## Deploying

### Option A — GitHub Pages (included, automatic)

This repo ships with `.github/workflows/deploy.yml`, which builds and deploys
the site to GitHub Pages automatically on every push to `main`.

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` — the site will build and deploy automatically.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

> Deployed to a project page (not a custom domain or a `<username>.github.io` root repo)?
> No further config needed — `vite.config.js` already uses relative asset paths (`base: "./"`).

### Option B — Vercel / Netlify

Both platforms auto-detect Vite projects.
- **Build command:** `npm run build`
- **Output directory:** `dist`

## Editing content

Almost all text and images (services, products, team bios, testimonials, portfolio
links/photos, nav items, contact details) live in one place: **`src/data/content.js`**.
Update it there and it flows through every page automatically.

To change colors/fonts, edit `tailwind.config.js`:

```js
colors: {
  primary:   { DEFAULT: "#1E40AF", light: "#3457C9", dark: "#132C82" }, // deep blue
  secondary: { DEFAULT: "#0F766E", light: "#7DE0D3" },                  // teal
  accent:    { DEFAULT: "#F97316", light: "#FDBA74" },                  // orange
  ...
}
```

## Notes / next steps

- The contact form currently shows a success message on submit but does not send data
  anywhere yet — wire `src/pages/Contact.jsx`'s `submit()` handler up to a form service
  (e.g. Formspree, EmailJS) or your own API endpoint.
- Replace the placeholder phone number (`+91 XXXXX XXXXX`) and social links (`#`) in
  `src/data/content.js`, `src/components/Footer.jsx`, and `src/pages/Contact.jsx`.
- Replace the Picsum placeholder images in `src/data/content.js` (`IMAGES` object and
  each `PORTFOLIO[].image`) with real photography/screenshots.
"# newyorktechnologies" 
