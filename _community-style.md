# Community design language (the house style)

The distilled, reusable rules behind the Community page redesign. **Read this before any
community or app-coherence styling change.** This is the thematic spec; the blow-by-blow
commit history lives in the memory note `community-surface-redesign`. When these two
disagree, this file is the intended direction — update it when a rule changes.

Goal: Community is a **clean, bright room** of its own (not dark-to-match the app). Over
time the rest of the app is brought into THIS language for coherence, so every rule here
is meant to travel.

---

## 1. The one governing rule: SOLID, not faded

Pale tint fills are the thing Matthew rejects, over and over. When something looks "faded"
he means a **pale translucent tint** (e.g. `rgba(colour,.12)` chip) — the fix is always a
**solid fill in the real colour with white (or dark-on-gold) text**, never a darker glyph
on the same tint, never just rounding the corners.

- Category/label/type markers → **solid-fill coloured chip**, white text (dark text on gold).
- Icon chips (stat tiles, list-item icons) → **solid colour background, white glyph**.
- "Squared, not round" is a SEPARATE requirement from "solid". Doing one without the other
  is wrong. Pills must be BOTH solid AND squared.

## 2. Shape / radius

- Chips, badges, type labels: **squared** — ~6–8px (was 20px / 999px pills).
- Card family radius: ~**9–16px** (tiles 12px, cards 16px, dropdown pill 9px).
- Deliberately round, leave round: avatars, avatar ring, round close buttons,
  achievement medallions, and the rail time-pill that straddles the avatar bottom.
- Icon chips: ~**9–10px** radius, ~32–34px square.

## 3. Ground, surface, depth

- Ground is **clean slightly-cool neutral** `--bg:#f2f3f5` (NOT cream), white `--surface`,
  neutral `--border:#e5e7eb`, neutral `--text-muted:#6e7078` (no brown meta).
- Lift cards with neutral shadows `--card-shadow` / `--card-shadow-hover`
  (`rgba(17,19,27,...)`). **Never warm shadows** (`rgba(60,40,20,...)`).
- Gold stays the brand accent (`--accent:#F5C518`). Tokens live in `community.html`'s LOCAL
  `:root` override; the shared `style.css` `:root` is the DARK app — do NOT touch it.

## 4. The type colour palette (authoritative)

Post/content types — use the **solid** `badgeBg`/`badgeFg`, transparent border:

| Type            | solid bg  | text    |
|-----------------|-----------|---------|
| Progress        | `#059669` | `#fff`  |
| Feedback / Focus| `#f5c518` | `#4a3500` (dark on gold) |
| Question        | `#3b82f6` | `#fff`  |
| Just Post       | `#db2777` | `#fff`  |
| Practice / rail | `#8b5cf6` | `#fff`  |
| YouTube         | `#DC2626` | `#fff`  |
| Update          | `#0f766e` | `#fff`  |
| Article (ink)   | `#334155` | `#fff`  |

Practice-log track / category colours: repertoire `#8b5cf6`, books `#14b8a6`,
technique `#3b82f6`, theory `#f59e0b`, sight-reading `#10b981`, ear-training `#ec4899`,
improv `#f97316`, other `#94a3b8`.

Utility: **slate `#475569`** (white text) is the neutral "data pill" — durations,
"Member since" join date. Gold `#f5c518` (dark `#4a3500` text) for streaks / selected state.

No orange in the palette (it was removed from the rail).

## 5. Patterns that recur

- **Per-type solid colour chip WITH an icon glyph inside** is the preferred way to show a
  visually-organised category (day-viewer track headers, stat-tile icons).
- Stat tiles = solid coloured **icon chip** + big tabular number + uppercase muted label
  (see the side-rail "This week in the room" tiles).
- Selected / active state carries the item's OWN colour (not neutral grey).
- Content leads; demote repeated dates into a compact muted meta strip.
- Focus rating = single-hue **gold** gauge (filled `#f5c518`, unfilled `rgba(gold,.3)`,
  track `rgba(gold,.12)`) — no grey track.
- A zero value reads **quiet** (muted), never a bold black 0 (looks like a load failure).
- Empty states = a soft icon over one short line, not a lone sentence.

## 6. Process discipline

- Don't repaint the 11k-line file blind. Show 1–2 directions on his REAL content, then apply.
- "Faded" = go solid (see rule 1). "Make it match community" = apply this whole file.
- 2nd rejection = the concept is wrong; restate, don't keep tweaking.
- Dashboard aesthetic is LOCKED and separate — do not touch it.

## 7. Where the shared member-modal fits

`shared-member-modal.js` is the universal profile popup on 7 pages; it's **always a light
overlay** and should follow THIS language everywhere. Applied so far: solid post-type
badges, solid purple "now learning" chip, solid gold streak chip, solid icon-chip stat
tiles, squared chips, slate "Member since" tag, founding gold ring + star tick, cool
shadows, muted zeros, icon empty states.
