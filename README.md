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

- `src/app/page.tsx`: the page, with all four projects, About and the album covers.
- `src/app/globals.css`: the look. Colours are at the top.
- `src/app/navora/`: the Navora case study, linked from the Navora section.
- `src/app/work/` and `src/app/arc/`: old addresses that send people to the main page.
- `src/components/Opening.tsx`: the headline, the knot and the Pull button.
- `src/components/Band.tsx`: the shape the thread takes above each project.
- `src/components/ArcWalk.tsx` and `Quiz.tsx`: the ARC screens and the Skipper quiz.
- `src/components/JobsVideo.tsx`: the video and its Play button in the Navora case study.
- `src/components/Ending.tsx`: contact, with the cat.
- `src/components/Counter.tsx`: how much is left, and Skip to contact.
- `src/lib/thread.ts`: how the red thread is drawn.
- `src/lib/site.ts`: the site address, email, résumé and profile links.
- `src/app/opengraph-image.png` and `src/app/navora/opengraph-image.png`: the pictures shown when a link is shared.

The font is Anek Latin by Ek Type, under the SIL Open Font License in `src/fonts/LICENSE-anek.txt`.
