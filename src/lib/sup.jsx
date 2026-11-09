// Unicode superscripts (², ³, ⁿ…) can render from fallback fonts, which looks
// off. Render them as real <sup> digits instead so every glyph comes from the
// same font.
const SUP_CHARS = { "¹": "1", "²": "2", "³": "3", ⁿ: "n" };
const TOKEN_RE = /([¹²³ⁿ]+)/;
const toAscii = (run) => [...run].map((c) => SUP_CHARS[c]).join("");

// Plain-text version: returns children for JSX (strings + <sup> elements).
export function sup(text) {
  const parts = String(text).split(TOKEN_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    TOKEN_RE.test(part) ? <sup key={i}>{toAscii(part)}</sup> : part,
  );
}
