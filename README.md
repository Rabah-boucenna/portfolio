# Rabah Boucenna, portfolio

My portfolio: projects, experience, awards and CV. It is a static site built with [Astro](https://astro.build), with no UI framework and very little JavaScript.

## What to look at

- **The portrait** on the home page is a real 3×3 convolution running in the browser. Pick a kernel, or move over the image to see the numbers. The maths is in [`src/lib/conv.ts`](src/lib/conv.ts).
- **The text beside it** runs up both sides as you scroll and follows the outline of the portrait. The outline is in `src/data/silhouette.json` and the maths in [`src/lib/wrap.ts`](src/lib/wrap.ts).
- **The work page** is an endless field you can drag, scroll, flick or move with the arrow keys. A plain list is one click away. The geometry is in [`src/lib/lattice.ts`](src/lib/lattice.ts).
- **Concentrate on a project** and everything around it goes black, in both themes. That is [`src/scripts/spot.ts`](src/scripts/spot.ts).
- **Most project artwork** is SVG drawn at build time from each project's own results, so it follows the dark and light themes.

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
| Project artwork | `src/art/`, matched to a project in `src/components/Art.astro` |
| Text beside the portrait | `src/data/story.ts` |
| CV | replace `public/Boucenna_Rabah_CV.pdf` |
| GitHub activity | `npm run sync:github` |

## Deploy

Import the repository in Vercel and accept the defaults. On any other host, set `SITE_URL` to the public address so links and previews are correct.

## Credits

Fonts: Doto, Martian Mono and Instrument Sans, all under the SIL Open Font License. Exchange rate data: Bank for International Settlements, via FRED. Visual style inspired by [unbelievablycrap.com](https://www.unbelievablycrap.com/).
