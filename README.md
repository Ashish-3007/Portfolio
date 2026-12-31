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

- `src/app/page.tsx`: the main page, with the intro, Projects, About me and Connect.
- `src/app/work/` and `src/app/arc/`: project summaries and the ARC case study.
- `src/app/globals.css`: the look. Colours and spacing are at the top.
- `src/components/`: the nav bar, the footer, sections that fade in, waiting tiles, and the pages of projects with arrows.
- `src/images/random/`: the pictures in the footer. Add or remove them in `src/components/RandomImages.tsx`.
- `src/lib/site.ts`: email, résumé and profile links, used by every page.

## Still to fill in

Search `src` for `<Todo` and `className="todo` to find every tile waiting for a picture or a link.

Before launch, set `showUnfinished` to `false` in `src/lib/site.ts`. Case study links and projects that don't exist yet disappear, and empty picture tiles lose their labels.
