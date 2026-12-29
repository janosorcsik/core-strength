# Design system

Tokens live in `src/styles.css`. Tailwind's defaults for color, radius, shadow
and type are reset, so anything not listed here doesn't exist. `npm run lint`
rejects raw colors, arbitrary values and unknown classes.

## Edges

- One gutter: `px-gutter` (16px, 40px from `lg`). Every screen edge uses it.
- Icon buttons are 44px (`size-11`) with a 20px icon. Pull them out with
  `-ml-3` / `-mr-3` so the glyph, not the hit area, sits on the edge.
- Ghost links (`px-3` + hover fill) get `-ml-3` for the same reason.
- On desktop the sidebar title and the first line of the page title share a
  centerline: sidebar `pt-9` + 60px header (center at 66px), main `py-12` +
  34px title line (center at 65px). Change one, re-measure the other.

## Spacing

| Gap  | Use                                               |
| ---- | ------------------------------------------------- |
| 4px  | Title → its subtitle, icon → its label            |
| 12px | Heading → content, items in a list, row padding   |
| 16px | Inset of a surface: page gutter (mobile), callout |
| 24px | Blocks inside a section                           |
| 48px | Sections                                          |

## Type

System font only (`system-ui`, SF on Apple). Two weights, four sizes. One
line height for body text: 24px. Don't add `leading-*`.

| Token        | Size/line | Use                                                |
| ------------ | --------- | -------------------------------------------------- |
| `text-title` | 28/34     | The page title (`h1`). Nothing else                |
| base (body)  | 17/24     | Everything by default, including section headings  |
| `text-sm`    | 15/20     | Secondary lines: meta line, glossary, YouTube link |
| `text-xs`    | 13/18     | Sidebar group labels                               |

`font-semibold` (600) marks the page title, headings, the selected nav item
and the callout lead-in. Everything else is 400.

Numbers that line up in columns get `tabular-nums`.

## Structure

- **Labeled rows** (`dl` + `Fact`): 112px label column from `sm`, label stacked
  above the value below it. Separators between rows and above/below.
- **Term list** (`dl`, no separators): term in `foreground`, definition in
  `text-sm` subtle beneath. Used for target muscles.
- **Marked lists** (`ListItem`): 32px marker column (number or dot), no
  separators. Text column is identical for steps and tips.
- **Callout**: `rounded-lg bg-fill p-4` with a leading icon. Only for safety.
- **Pager**: bordered `rounded-lg` card, chevron + exercise name. The direction
  is said by the chevron and position; screen readers get it via `sr-only`.

## Surfaces

- Radius: `rounded-lg` for controls, rows, cards and callouts; `rounded-xl`
  for media; `rounded-full` only for true circles.
- Borders: `border-separator`, 1px, only in three places: region edges
  (mobile header, sidebar), labeled-row separators, and the pager card. No
  shadows.
- Hover: `bg-fill`. Selected: `bg-fill-strong` + `font-semibold`.
- Focus: `focus-ring` utility, always.

## Icons

`src/components/Icon.tsx`: 24px outline grid drawn at 20px, 1.75 stroke,
round caps. Add a path there instead of inlining a new SVG.

## Color

`foreground` / `-secondary` / `-subtle` for text, `fill` / `fill-strong` for
surfaces, `separator` for lines, `sys-blue` for links and focus, `sys-orange`
for warnings only.
