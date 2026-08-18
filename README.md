# Portfolio — Chanuka Kavinda

Editorial-minimal personal site. Next.js 16 (App Router) + TypeScript, hand-written CSS,
no UI library. Deploys to Vercel free tier.

---

## 1. Run it locally

Requires **Node.js 20 or newer** (Next 16 needs it).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

`preview.html` in the project root is the same page as a single standalone file — open it
in a browser directly if you just want to look without installing anything.

---

## 2. Make it yours

Almost everything lives in **one file**: `src/data/site.ts`. Edit it and the whole page
updates — name, email, headline, jobs, projects, toolkit, and the route-rail stations.

Things to change before you publish:

| What | Where |
| --- | --- |
| Name, email, location | `src/data/site.ts` → top of `site` |
| Headline & intro paragraph | `site.headline`, `site.intro` |
| GitHub / LinkedIn URLs | `site.socials` |
| Jobs & education | `site.work` |
| Projects | `site.projects` (`href: null` hides the link arrow) |
| Site URL for SEO tags | `site.url` |
| CV file | drop `resume.pdf` into `public/` |

Adding a project = adding an object to the `projects` array. Nothing else to touch.

### Colours and type

All tokens are at the top of `src/app/globals.css`:

```css
--accent: #0047ff;   /* electric blue */
--ink:    #0a0e14;
--rule:   #e2e6eb;
```

Change `--accent` and the rail dots, hovers, buttons and links all follow.

---

## 3. Deploy to Vercel

```bash
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/ChanukaKavinda/portfolio.git
git push -u origin main
```

Then:

1. Go to <https://vercel.com> → **Add New → Project**
2. Import the `portfolio` repo
3. Framework preset auto-detects as Next.js — leave every setting alone
4. **Deploy**

Live in about a minute at `portfolio-xxx.vercel.app`. Every `git push` to `main`
redeploys automatically.

**Custom domain:** buy one (Namecheap, ~$10–15/yr), then Vercel → Project → Settings →
Domains → add it and copy the DNS records they give you into your registrar.

---

## 4. Design notes

The left rail is the signature element — a transit-line motif, because every project here
is about moving people around a city. Each section is a station; the active one fills
electric blue as you scroll. On load, a dot travels down the line once.

It hides below 1040px, so on mobile the page is a clean single column.

Three typefaces, three jobs:

- **Archivo** — headings. Grotesque with transit-signage DNA.
- **Newsreader** — body copy. Serif keeps long paragraphs readable and stops the page
  looking like every other dev portfolio.
- **JetBrains Mono** — years, labels, tech chips. Data, not prose.

Loaded via a Google Fonts `@import` at the top of `globals.css`. If you want faster
first paint later, swap to `next/font/google` and set `--font-archivo`, `--font-serif`
and `--font-code` on `<body>` — the CSS variables already fall back correctly.

Motion respects `prefers-reduced-motion`. Focus rings are visible for keyboard users.

---

## 5. Easy things to add next

- **Working contact form** — sign up at [Formspree](https://formspree.io), then post a
  plain `<form action="https://formspree.io/f/YOUR_ID" method="POST">` to it. Two minutes,
  no backend.
- **Project detail pages** — add `src/app/projects/[slug]/page.tsx` and give each project
  in `site.ts` a `slug`.
- **Blog** — `src/app/blog/` with MDX.
- **Analytics** — `npm i @vercel/analytics`, then `<Analytics />` in `layout.tsx`.
- **Dark mode** — add a `@media (prefers-color-scheme: dark)` block redefining the tokens
  in `:root`. Nothing else needs to change.

---

## Structure

```
src/
  app/
    globals.css      all styling + design tokens
    layout.tsx       html shell, SEO metadata
    page.tsx         section order
  components/
    Nav.tsx          top bar + route rail + scroll-spy (client component)
    Sections.tsx     Hero, Work, Projects, Toolkit, Contact, Footer
  data/
    site.ts          ← edit this
public/
  resume.pdf         (add your own)
preview.html         standalone single-file version
```
