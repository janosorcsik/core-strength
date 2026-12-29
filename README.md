# Core Strength

A beginner-friendly library of core, posture, lower-back, mobility and recovery
exercises. Every exercise uses only bodyweight, a pair of 10 kg dumbbells, and a
foam roller / massage ball / roller stick set.

Each exercise page has a demonstration video, step-by-step instructions, form
tips, where you should feel it, easier and harder variations, and a safety note.

## Development

Requires Node.js 22.18 or newer (tests run TypeScript directly).

```sh
npm install
npm run dev        # http://localhost:5174
```

| Script              | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Start the Vite dev server                              |
| `npm run build`     | Build for production into `dist/`                      |
| `npm run preview`   | Serve the production build (port 4174)                 |
| `npm test`          | Validate the exercise catalog                          |
| `npm run lint`      | Lint with oxlint                                       |
| `npm run typecheck` | Type-check with TypeScript                             |
| `npm run format`    | Format with oxfmt (sorts Tailwind classes and imports) |

## Editing exercises

All content lives in [`src/data/exercises.ts`](src/data/exercises.ts). The
`Exercise` interface at the top of the file documents each field. After editing,
run `npm run typecheck` and `npm test`. The type checker catches missing fields,
unknown categories or equipment, and target tags without a glossary entry (with
a "did you mean" suggestion). The tests catch duplicate IDs or videos, empty
lists, and unused glossary entries.

Each exercise has its own URL, for example `/#dead-bug`.
