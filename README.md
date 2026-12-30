# Ashish Bhogan portfolio

A frontend-only site built with Next.js, React and TypeScript.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run build` writes the finished site to `out/` as plain static files, and `npm start` serves that folder.

## Where things are

- `src/app/page.tsx`: the home page. It is one bento grid, and each `<Tile>` is a box in it.
- `src/app/arc/page.tsx`: the ARC case study.
- `src/app/globals.css`: the look. Colours, glass and the background picture are at the top. The three bento layouts (phone, tablet, desktop) are drawn as words under `.bento`, so you can move a tile by moving its word.
- `src/lib/sections.ts`: lights up About, Work or Contact when its nav button is clicked. A tile joins a section with `section="about"`.
- `src/lib/site.ts`: email, résumé and profile links, used by every page.
- `src/images/`: `ash.webp` is the portrait and `meadow.webp` is the background. Replace the background with a wider one (2560 px or more) under the same name.

## Still to do

Navora, Skipper and UUNS have no case study page yet, so only the ARC square opens one.
