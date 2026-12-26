# Rabah Boucenna, portfolio

My portfolio: projects, experience, awards and CV. It is a static site built with [Astro](https://astro.build), with no UI framework and very little JavaScript.

## What to look at

- **The portrait** on the home page is a real 3×3 convolution running in the browser. It starts in the real colours of the photo; the other kernels turn it to one colour, and the edge kernels mark what they find in red. Pick a kernel, or move over the image to see the numbers. The maths is in [`src/lib/conv.ts`](src/lib/conv.ts).
- **The text beside it** runs up both sides as you scroll and follows the outline of the portrait. The outline is in `src/data/silhouette.json` and the maths in [`src/lib/wrap.ts`](src/lib/wrap.ts).
- **The work page** is an endless field you can drag, scroll, flick or move with the arrow keys. A plain list is one click away. The geometry is in [`src/lib/lattice.ts`](src/lib/lattice.ts).
- **Concentrate on a project** and the others step back but stay visible, in both themes. That is [`src/scripts/spot.ts`](src/scripts/spot.ts).
- **The project pictures** are 3D renders made in Blender from each project's own numbers and screens. The charts on the project pages are SVG drawn at build time, so they follow the dark and light themes.
- **The GitHub calendar** keeps itself up to date: [`api/contributions.js`](api/contributions.js) reads the public calendar, at most every ten minutes, and the page refreshes from it.
- **The animations** are in [`src/styles/motion.css`](src/styles/motion.css) and [`src/scripts/motion.ts`](src/scripts/motion.ts), and stay off for anyone who asks their device for less motion.

## Run it

Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # unit tests
npm run check    # types
npm run build    # static site in dist/
```

## Change the content

| What | Where |
| --- | --- |
| Name, links, CV path | `src/data/profile.ts` |
| Experience, skills, education, awards | `src/data/` |
| Projects | one file each in `src/projects/`, listed in `index.ts` |
| Project pictures | `public/work/<project>-480.webp`, `-960.webp` and `-1600.webp` |
| Project charts | `src/art/`, matched to a project in `src/components/Figure.astro` |
| Project screens | `public/work/shots/`, listed as `shots` in the project's file |
| Text beside the portrait | `src/data/story.ts` |
| CV | replace `public/Boucenna_Rabah_CV.pdf` |
| GitHub activity | automatic on Vercel; `npm run sync:github` refreshes the saved copy |

## Deploy

Import the repository in Vercel and accept the defaults. On any other host the GitHub calendar shows the saved copy, and you should set `SITE_URL` to the public address so links and previews are correct.

## Credits

Fonts: Doto, Martian Mono and Instrument Sans, all under the SIL Open Font License. Exchange rate data: Bank for International Settlements, via FRED. Visual style inspired by [unbelievablycrap.com](https://www.unbelievablycrap.com/).
