# Core Strength

A beginner-friendly library of core, posture, lower-back, mobility and recovery
exercises. Every exercise uses only bodyweight, a pair of 10 kg dumbbells, and a
foam roller / massage ball / roller stick set.

Each exercise page has a demonstration video, step-by-step instructions, form
tips, where you should feel it, easier and harder variations, and a safety note.

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:5174
```

| Script              | What it does                            |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the Vite dev server               |
| `npm run build`     | Build for production into `dist/`       |
| `npm run preview`   | Serve the production build (port 4174)  |
| `npm test`          | Validate the exercise catalog           |
| `npm run lint`      | Lint with oxlint                        |
| `npm run typecheck` | Type-check JS via JSDoc with TypeScript |
| `npm run format`    | Format with Prettier                    |

## Editing exercises

All content lives in [`src/data/exercises.js`](src/data/exercises.js). The field
reference is at the top of the file. After editing, run `npm test`. It checks for
missing fields, duplicate IDs or videos, unknown categories or equipment, and
target tags without a glossary entry.

Each exercise has its own URL, for example `/#dead-bug`.
