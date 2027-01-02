@AGENTS.md

# Ashish Bhogan portfolio

Portfolio of Ashish Bhogan, a UI/UX designer in Mumbai. The idea is "Bring me the tangled part": a red thread starts as a knot, and the visitor pulls it straight. It runs down the page, taking a new shape above each project, and ends tangled again with the cat at the contact section.

Three rules are printed on the page, and the site itself follows them. Any change should too:

1. **Ask one thing at a time.** Each project gets the whole page.
2. **Say how much is left.** The counter at the top.
3. **Let people skip what can wait.** The "Skip to contact" button.

## Commands

```bash
npm run dev        # http://localhost:3000
npx tsc --noEmit   # type-check
npm run build      # static site, written to out/
npm start          # serves out/, so build first
```

There is no linter and no test suite.

## Stack

- Next.js 16 (App Router), React 19, strict TypeScript. `@/*` means `src/*`.
- **Static export** (`output: "export"`): nothing can depend on a server at runtime, such as server actions, dynamic API routes or middleware.
- Images aren't optimised by Next. Add them as already small WebP files in `src/images/`, import them, and use `next/image` so their dimensions are known. Video and its poster go in `public/`.
- Plain CSS, no UI or animation libraries. Don't add a dependency for something CSS or the existing canvas code can do.

## Where things are

- `src/app/page.tsx`: main page. Navora, ARC, Skipper, UUNS, then About.
- `src/app/navora/`: Navora case study, styled by its own CSS module.
- `src/app/work/`, `src/app/arc/`: redirects for old links. Keep them.
- `src/app/globals.css`: design tokens and all main page styles.
- `src/lib/thread.ts`: thread geometry and drawing, plus `onScroll`.
- `src/lib/site.ts`: live site address, email, profile links, and `pageMetadata()` for titles, descriptions, canonical URLs and sharing details.
- `src/components/`:
  - `Opening`: headline, knot and Pull button
  - `Band`: the thread's shape above a project
  - `Counter`: how much is left, and skip
  - `ArcWalk`, `Quiz`: interactive project demos
  - `JobsVideo`: Navora video with its own Play button
  - `Ending`: contact

Components are server components unless they need state or the DOM.

## Design system

**Colour.** Tokens are in `:root`. Each project section sets `--here` to its own background.

| Token | Value | Use |
| --- | --- | --- |
| `--petal` | `#f5c2d0` | Main background |
| `--thread` | `#e3241b` | The red thread and its knob; keep it special |
| `--ink` | `#0f2e24` | Text and dark buttons |
| `--sky` | `#bfe3f0` | Navora |
| `--night` | `#2a2b3d` | ARC (light text) |
| `--cell` | `#dfe56e` | Skipper |
| `--lamp` | `#f2c583` | UUNS |

Canvas code can't see these tokens, so some hex values are repeated in `thread.ts`, `Opening`, `Ending`, `page.tsx`, the `Band` `background` props and `themeColor`. Change a colour in every place, or the gaps where the thread crosses itself will show.

**Type.** Anek Latin only. Headings are 700, tightly spaced and very large, sized with `clamp()`. Don't go below about 15px or use thin weights.

**Layout.** Content aligns to `--edge`. Spacing and sizes are fluid `clamp()` values. The one layout breakpoint is `760px`; `max-height: 520px` also unpins the opening.

**Surfaces.** Flat colour: no shadows, gradients or glows. Buttons have a 6px radius, and the top bar uses pills. Buttons are at least 44px tall, usually 52px.

**The thread.** It is the site's signature motion. New motion should support it, not compete with it. Draw it with `fit`, `thread` and `draw`, and run updates through `onScroll` inside `useLayoutEffect`.

## Adding or removing a project

These have to change together:

- The section in `page.tsx`, with its `id`, `data-left` text and `Band`
- The `data-left` countdown on the other projects
- `start` in `Counter.tsx` ("4 projects, then me")
- `stops` in `Opening.tsx`, including both x positions
- A new shape in `Band.tsx`, related to what the project is about
- A colour token and the section's styles in `globals.css`
- The case study's "Next project" link, if the order changed

## Writing

- First person, plain, short and a little dry. Say what happened and what it cost. No buzzwords or em dashes.
- Use curly quotes and apostrophes in visible text (’ “ ”).
- Never invent metrics, clients, dates, quotes or outcomes. Ask Ashish if a fact is missing.
- Say honestly what was personal work, what was made at work, and what didn't ship.
- Alt text says what the picture shows. Decorative canvases get `aria-hidden`.

## UI polish guidelines

When goals conflict, use this order:

1. Correctness and usability
2. Accessibility and responsive stability
3. Visual consistency and hierarchy
4. Clear interaction feedback
5. Purposeful motion and decoration

**Consistency**
- Reuse existing tokens, classes and components before making new ones. Prefer a focused change to a rewrite.
- Keep to the shared page edges; no arbitrary offsets.
- Keep button labels on one line. Keep one clearly dominant action per section.
- Check contrast against each section's own background.

**Stability**
- No sideways page scrolling at any width. The album cover line scrolls on purpose, and its label says so.
- Reserve space for images, video and changing text so nothing jumps.
- Every page needs a title and description through `pageMetadata()`, and a 1200×630 `opengraph-image.png` with an `opengraph-image.alt.txt` beside it. Redraw the picture if the headline or colours change.

**Motion**
- Motion must explain a change, keep continuity or give feedback. Otherwise remove it.
- Get the static layout right first, then animate.
- Use easing, not linear movement. Keep frequent interactions quick and quiet, and overshoot subtle.
- Animate `transform` and `opacity` where possible. Avoid heavy blur and many animations at once.
- Transform the existing element instead of swapping it. Menus and popovers grow from the control that opened them.
- Respect `prefers-reduced-motion`, including in JavaScript and canvas code, which the CSS rule doesn't cover. Use `still()` from `thread.ts`.
- Patterns such as magnetic buttons, pill glides or stacking panels are options, not a checklist. Use one only if it suits the thread idea.

**Feedback and accessibility**
- Everything works by keyboard and touch. Dragging always has a click or scroll alternative, as the knob does.
- Never remove focus rings; they must be visible on every section colour.
- Announce changing content with `aria-live` or `role="status"`, as `ArcWalk` and `Quiz` do.
- Explain errors in words and say how to fix them. Never rely on colour alone.
- Respond to input straight away, and show progress for anything slow.

## Before finishing a UI change

1. Run `npx tsc --noEmit` and `npm run build`.
2. Look at the affected pages on desktop and at about 375px wide.
3. Check keyboard focus, reduced motion, sideways overflow, clipped or wrapped labels, and layout shifts.
4. Report what changed, what was tested and what is still open. Never claim a check passed unless it was run.

## Known gaps

Remove each line once it's fixed.

- Builds made on Windows put some prefetch files in the wrong folder, so a local build logs a 404 for `/navora/__next.navora.__PAGE__.txt`. The live Vercel site is fine. Don't deploy an `out/` folder built on Windows.
- `src/images/random/` and several files in `src/images/interests/` aren't used. Ask before deleting them.
