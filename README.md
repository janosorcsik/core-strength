# Core Strength

A home training guide for building a stronger core, better posture and a
pain-free lower back. It is for beginners who train at home with simple
equipment: bodyweight, a pair of 10 kg dumbbells, and a foam roller, massage
ball and roller stick.

The guide has 32 exercises in six groups: core, dumbbell, posture, lower back,
mobility and recovery. Each exercise page answers the questions you have
mid-workout:

- **How?** A demonstration video and numbered steps.
- **How much and how often?** Sets, reps or hold time, and how many times a week.
- **Am I doing it right?** Form tips, breathing, and where you should feel it.
- **Is it too hard or too easy?** An easier and a harder variation.
- **Is it safe?** A safety note on what to watch out for.

It is a static, single-page React app with no backend or account. Each exercise
has its own link, so you can bookmark or share it.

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
