# Memory Wheel Volvelle

An interactive memory wheel — four concentric A–Z rings you rotate to spell a four-letter combination. Built as a calm, tactile study object for memory work.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3002](http://localhost:3002).

> Port 3002 is used because port 3000 is often taken by other local services. If the first load hangs, run `npm run dev:clean`.

## Usage

- **Drag** a ring to rotate it; release to snap to the nearest letter
- **Click** a sector to rotate that ring to the letter
- **Type** A–Z to set the focused ring and advance to the next
- **1–4** select a ring directly
- **← / →** move focus between rings
- **Backspace** clears the focused ring to A and moves back
- **Escape** returns focus to ring 1

Your combination is saved automatically in `localStorage` and restored on reload.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server (port 3002) |
| `npm run dev:clean` | Clear cache and start dev server |
| `npm run build`| Production build         |
| `npm run start`| Serve production build   |
| `npm run lint` | Run ESLint               |
| `npm test`     | Run unit tests (Vitest)  |

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19
- Tailwind CSS 4
- SVG rendering with no external UI libraries

## Project structure

```
app/
  layout.js       Root layout, fonts, metadata
  page.jsx        State, keyboard controls, persistence
  globals.css     Layout and slot styling
components/
  MemoryVolvelle.jsx   Interactive SVG wheel
lib/
  volvelle.js     Shared geometry helpers and storage
  associations.js Letter → Portuguese memory associations
  usePersistedAngles.js  SSR-safe persisted state hook
```
