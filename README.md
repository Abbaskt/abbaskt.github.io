# abbaskt.github.io

My freelance portfolio. Astro, TypeScript and GSAP, deployed to GitHub Pages by GitHub Actions.

```bash
npm install
npm run dev      # local preview
npm run check    # type check
npm run build    # output in dist/
```

## Adding work

- A project with a case study: add a `.md` file to `src/content/work/`. Its file name becomes the URL.
  Copy an existing file for the fields; `order` sets the position. Images go in `src/assets/work/`.
  `featured: true` gives it a large panel on the home page; without it, a compact row.
  `card` is an optional 4:3 close-up, used on the home page and on phones in place of `cover`.
- A smaller project: add a `.md` file to `src/content/college/`.
- Contact details, services, process steps and skills: `src/data/site.ts`.

`todo:` in a project file lists what is still missing. It is never shown on the site.

Screenshots of tools must use made-up data only.

## Publishing

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Every push to `master` then builds and deploys.
