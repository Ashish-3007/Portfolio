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

- `src/app/`: one folder per page (`about`, `work`, `contact`, `arc`, `navora`). The home page is `src/app/page.tsx`.
- `src/app/globals.css`: the look. Colours, glass and the background picture are at the top.
- `src/components/`: the nav bar, the footer, sections that appear on scroll, and the sideways row of projects.
- `src/lib/site.ts`: email, résumé and profile links, used by every page.
- `src/images/meadow.webp`: the background picture. Replace it with a wider one (2560 px or more) under the same name.

## Still to fill in

Search `src/app` for `className="todo` to find every dashed box waiting for words or a picture.
They are hidden for now. To show them, set `showUnfinished` to `true` in `src/lib/site.ts`.
