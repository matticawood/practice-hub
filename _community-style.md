# Community design language (the house style)

The distilled, reusable rules behind the Community redesign. Read this before any
community or app-coherence styling change. This file is the intended direction. The
blow-by-blow commit history lives in the memory note `community-surface-redesign`. When the
two disagree, this file wins. Update it when a rule changes.

No em dashes anywhere in this product, including this file. Matthew has said this
repeatedly. Use commas, colons, periods, or parentheses instead.

---

## 0. The vision (one line)

Bold with definitive colours, premium with real depth, never busy. Community is a clean,
bright room of its own, not the dark app. Over time the rest of the app is brought into
THIS language, so every rule here is meant to travel.

What each word means in practice:
- Bold / definitive colours: solid fills in real colours, confident, not pastel or washed.
- Premium with depth: clean white cards that lift off a calm ground. The depth is quiet
  and expensive looking, never loud.
- Never busy: colour arrives in small confident hits against generous calm space. Most of
  the surface is white and quiet; the colour earns attention because there is little of it.

## 1. Governing rule: SOLID, never faded, never a gradient

The thing Matthew rejects over and over is faded: pale translucent tints and soft
gradients. There are NO gradients anywhere in this language. No tint fills.
- A category, label, type marker, or icon chip is a SOLID fill in the real colour, white
  text (dark text on gold). Not a tint, not a gradient, not merely rounded corners.
- "Make it match community" or "it looks faded" both mean: go solid, apply this whole file.
- Squared is a SEPARATE requirement from solid. A pill must be BOTH solid AND squared.

## 2. Depth and separation (derived from what we have built)

Look at the existing approved surfaces (the "This week in the room" rail card, the post
cards, the member cards, the practice rail). They are the reference. The rules they embody:
- Depth comes from a clean WHITE card sitting on the cool neutral ground, with a 1px
  neutral border and a SUBTLE NEUTRAL shadow (`--card-shadow`, `rgba(17,19,27,...)`).
  That is the whole trick for premium depth. Never a gradient. Never a warm shadow.
- Inside a card, separate rows and groups with HAIRLINE DIVIDERS (1px border lines), the
  way the "This week" card splits its stats. Do NOT nest grey boxes inside boxes. Nested
  tinted boxes read busy and cheap; dividers on white read premium and calm.
- Colour lives in the small solid elements (icon chips, badges, the selected state), not in
  big background washes. The ground and the cards stay white or neutral.

## 3. Shape and radius

- Chips, badges, type labels: squared, about 6 to 8px (not 20px or 999px pills).
- Card family radius: about 9 to 16px (tiles 12px, cards 16px, dropdown pill 9px).
- Deliberately round, leave round: avatars, the avatar ring, round close buttons, the
  achievement medallions, and the rail time pill that straddles the avatar bottom.
- Icon chips: about 9 to 10px radius, about 32 to 34px square, solid colour, white glyph.

## 4. Ground, surface, tokens

- Ground is clean slightly cool neutral `--bg:#f2f3f5` (NOT cream). White `--surface`.
  Neutral `--border:#e5e7eb`. Neutral `--text-muted:#6e7078` (no brown meta).
- Lift with `--card-shadow` / `--card-shadow-hover` (neutral). Gold `--accent:#F5C518` is
  the brand accent. Tokens live in `community.html`'s LOCAL `:root` override. The shared
  `style.css` `:root` is the DARK app, do NOT touch it.

## 5. Type colour palette (authoritative)

Post and content types use the SOLID `badgeBg` / `badgeFg`, transparent border:

| Type             | solid bg  | text                      |
|------------------|-----------|---------------------------|
| Progress         | `#059669` | `#ffffff`                 |
| Feedback / Focus | `#f5c518` | `#4a3500` (dark on gold)  |
| Question         | `#3b82f6` | `#ffffff`                 |
| Just Post        | `#db2777` | `#ffffff`                 |
| Practice / rail  | `#8b5cf6` | `#ffffff`                 |
| YouTube          | `#DC2626` | `#ffffff`                 |
| Update           | `#0f766e` | `#ffffff`                 |
| Article (ink)    | `#334155` | `#ffffff`                 |

Practice-log track colours: repertoire `#8b5cf6`, books `#14b8a6`, technique `#3b82f6`,
theory `#f59e0b`, sight-reading `#10b981`, ear-training `#ec4899`, improv `#f97316`,
other `#94a3b8`.

Utility: slate `#475569` (white text) is the neutral data pill (durations, join date).
Gold `#f5c518` (dark `#4a3500` text) for streaks and selected state. No orange in the
palette (it was removed from the rail).

## 6. Patterns that recur

- Per-type SOLID colour chip WITH an icon glyph is the way to show a category.
- Stat readouts = solid colour icon chip, bold tabular number, small uppercase muted label,
  split by hairline dividers (the "This week" card), not a row of grey boxes.
- Selected / active state carries the item's OWN colour, not neutral grey.
- Content leads. Demote repeated dates into a compact muted meta line.
- Focus rating = single hue gold gauge (filled `#f5c518`, unfilled `rgba(gold,.3)`, track
  `rgba(gold,.12)`), no grey track.
- A zero reads quiet (muted), never a bold black 0 (looks like a failed load).
- Empty states = a soft icon over one short line, never a lone sentence.
- Do not show something a member has not earned (no empty tabs, no row of zeros).

## 7. Process discipline

- Do not repaint the 11k line file blind. Replicate the patterns we already shipped.
- 2nd rejection means the concept is wrong. Restate, do not keep nudging.
- The dashboard aesthetic is LOCKED and separate. Do not touch it.

## 8. Where the shared member modal fits

`shared-member-modal.js` is the universal profile popup on 7 pages. It is always a light
overlay and must follow THIS language everywhere. Status: solid post badges, solid chips,
slate "Member since" tag, founding gold ring and star tick, muted zeros, icon empty states
are in. Still to do per this file: kill any remaining tinted or gradient surfaces, rebuild
the stat readout as the "This week" divider pattern rather than grey tiles, and make the
hero clean white with no tinted band.
