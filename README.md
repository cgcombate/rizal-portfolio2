# Rizal — Portfolio as a Manuscript

A portfolio for the *Life, Works, and Writings of José Rizal* course, designed as a living manuscript: paper-and-ink editorial styling, an interactive deck of project cards that are "dealt" like a hand of collectible cards, and a 3D sculpted hero bust of Rizal that turns as you move your cursor.

Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

- **Interactive project deck** — projects are dealt one by one from a fanned pile of card backs. Tap the deck or use the *Previous / Next* buttons to shuffle through the hand.
- **"Undealt card" placeholders** — unfinished projects render as elegant, muted manuscript cards that read *"This card has yet to be dealt."* They are not clickable; clicking them only gives a tiny paper shake.
- **Click-to-open cards** — the dealt card itself is the open target. Click it (or press Enter/Space) to open the full project detail view with a live site preview.
- **Auto-deal** — the deck deals on its own every few seconds while it rests in view and no project is open.
- **3D hero bust** — four renders of a sculpted Rizal bust in `public/` are cross-faded by cursor position, with a subtle parallax tilt, so the bust appears to turn to follow you. *(Static under reduced motion.)*
- **Pen-written signature** — the signature is literally "written" by an animated pen nib via a CSS motion path, and re-drawn when scrolled into view.
- **Editorial manuscript theme** — paper/parchment textures, ink and maroon-gold palette, serif headings, marginalia, roman numerals.
- **Accessibility-minded** — full keyboard support for the deck and cards, semantic landmarks, a skip link, `prefers-reduced-motion` support, and muted-motion fallbacks throughout.

## Tech Stack

| Layer    | Tool                                    |
| -------- | --------------------------------------- |
| UI       | React 19 + TypeScript                   |
| Build    | Vite 8                                  |
| Styling  | Tailwind CSS v4 (CSS-first `@theme`)    |
| Motion   | Framer Motion 13                        |
| Lint     | oxlint                                  |

## Getting Started

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm run build     # type-check + production build (outputs to dist/)
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Project Structure

```
src/
├── main.tsx                 # React entry point
├── App.tsx                  # page shell: skip link, Hero, Projects, About, Footer
├── index.css                # Tailwind v4 @theme tokens + manuscript textures/keyframes
├── data/
│   └── portfolio.ts         # all site + project content (edit here to add projects)
├── lib/
│   ├── cn.ts                # class name combiner
│   ├── roman.ts             # roman numeral helper (card numbering)
│   └── motion.ts            # shared easing curves
└── components/
    ├── Hero.tsx             # intro section
    ├── RizalBust3D.tsx      # interactive 3D-looking bust (turntable + tilt)
    ├── Signature.tsx        # pen-writes the signature
    ├── Reveal.tsx           # scroll-reveal wrapper
    ├── InkUnderline.tsx     # underline decoration
    ├── InkStroke.tsx        # ink-stroke decoration
    ├── BackToTop.tsx        # subtle back-to-top button
    ├── About.tsx            # about the course / author
    ├── Footer.tsx           # contact + socials + signature
    └── projects/
        ├── Projects.tsx     # section wrapper + detail state
        ├── ProjectDeck.tsx  # the dealt-card deck — CardBack / CardFront / Card3D, deal + return animations, auto-play
        ├── UndealtCard.tsx  # placeholder card face ("has yet to be dealt")
        ├── ProjectDetail.tsx# full detail overlay with live preview
        └── SitePreview.tsx  # embedded iframe preview of a live project
```

## Adding a Project

All content lives in `src/data/portfolio.ts`. Each project is a `Project`:

```ts
{
  id: "my-project",
  title: "My Project",
  shortDescription: "A one-line summary shown on the card.",
  type: "Research",                 // shown as a small chip on the card
  href: "https://example.com/",     // live URL opened in the detail preview
  page: 6,                          // card number (rendered as a roman numeral)
  marginalia: "a note in the margin",
  preview: "/previews/my-project.png", // optional card screenshot
}
```

### Unlocking a placeholder

Placeholder cards are just real projects with `placeholder: true`:

```ts
{
  id: "future-work",
  title: "A Future Reflection",
  // …
  href: "https://example.com/",
  placeholder: true,
}
```

To "deal" a card for real, remove `placeholder: true` (and add a `preview` if you like).
The card instantly becomes interactive — clickable, opens the detail view, and the
existing deal animation already flies it from the deck into the preview area.

## Content

Site-wide copy (name, tagline, hero note, about text, socials) lives in the exported
`site` object in `src/data/portfolio.ts`. Social links include a pre-filled Gmail
compose link for the email contact.

## Notes

- The project preview screenshots live in `public/previews/`.
- The hero bust renders are `public/rizal-3d-1.jpg` … `rizal-3d-4.jpg`.
- This portfolio is one "chapter" of a personal portfolio; it intentionally keeps its
  own voice and styling, distinct from other work.