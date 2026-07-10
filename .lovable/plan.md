# Architecture Student Portfolio — Editorial Redesign

A refined, editorial reinterpretation of mabin.com.np for an architecture student. Paper & Ink palette (off-white #f5f3ee / ink #0d0d0d), Instrument Serif display + Work Sans body, with smooth scroll-driven animations.

## Page structure (single scroll)

1. **Hero** — big serif name, "Architecture Student" tagline, subtle marquee of skills, portrait on the right with a paper-grain texture. Scroll indicator.
2. **About / Summary** — two-column editorial: short bio left, education + skills as a tagged list right.
3. **Projects** — 3 featured projects (Dhulikhel Resort, Neoclassical Villa, Modern Curved Villa) as full-width alternating rows: large image pair, project number, title, meta (year / type / location / area), description. Reveal-on-scroll, image parallax on hover.
4. **Album I — Interiors** *(new)* — masonry gallery of interior renders/photos with lightbox on click.
5. **Album II — Exteriors** *(new)* — masonry gallery of exterior renders/photos with lightbox on click.
6. **Contact** — email, phone, socials, simple message form (front-end only for now), footer.

Placeholder content mirrors Mabin Rai's info from the reference so the user can swap it later.

## Design system

- Palette in `src/styles.css` via `@theme`: `--background #f5f3ee`, `--foreground #0d0d0d`, `--muted #e8e4dd`, `--accent #2d2d2d`. Dark-mode variant kept but not toggled.
- Fonts loaded via `<link>` in `__root.tsx` head: Instrument Serif (display) + Work Sans (body).
- Type scale: oversized serif headings (clamp 3rem–8rem), tight body, uppercase micro-labels with tracking.
- Grain overlay utility (`@utility grain`) for that paper feel.

## Animations (Motion for React)

- Hero name splits letter-by-letter fade+rise.
- Sections use `whileInView` fade-up reveals.
- Project rows: image parallax on scroll, subtle scale on hover.
- Sticky project-index counter in the projects section.
- Album thumbnails: staggered scale-in; lightbox with fade + scale.
- Smooth Lenis-style scroll (via `lenis` package).

## Route & file layout

- `src/routes/index.tsx` — assembles all sections.
- `src/components/portfolio/`:
  - `Hero.tsx`, `About.tsx`, `Projects.tsx`, `ProjectRow.tsx`
  - `Album.tsx` (reusable, accepts title + images array), `Lightbox.tsx`
  - `Contact.tsx`, `SiteNav.tsx`, `Footer.tsx`
- `src/lib/portfolio-data.ts` — projects + album image arrays (easy for the user to edit).
- Images: use Unsplash architecture placeholders + generated hero portrait; user can swap later.
- Head metadata (title, description, og:*) set on `index.tsx` route.

## Albums implementation

- `Album` component takes `{ title, subtitle, images: [{src, alt, w, h}] }`.
- CSS columns masonry layout, `object-cover`, hover zoom.
- Click opens `Lightbox` (fixed overlay, arrow keys + swipe, close on Esc/backdrop).
- Two instances rendered: `Interiors` and `Exteriors`.

## Technical notes

- `bun add motion lenis` before writing imports.
- No backend needed; contact form is a styled non-submitting form (or `mailto:`). Can wire to Cloud later if requested.
- All colors via semantic tokens — no hardcoded hex in components.
- Mobile-first: album collapses to 2 cols on mobile, project rows stack.

## Out of scope (ask later if wanted)

- Real form submission / email sending (needs Lovable Cloud).
- Per-project detail routes.
- Admin UI to upload album images (currently edited in `portfolio-data.ts`).