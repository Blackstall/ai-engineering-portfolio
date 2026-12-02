# Institutional Graphite — design system

One visual identity across the portfolio site and the five applications (BankAssist, FraudSense,
AgentBank, BankDoc, BankQuery). The goal is a quiet, exact interface of the kind used in treasury, risk and
operations work. It should feel bespoke and well made, not like a startup template.

The canonical tokens are in [`design/tokens.css`](design/tokens.css). Applications vendor a copy of that file
and do not invent new colours.

## 1. Principles

1. **Typography carries the hierarchy.** Size, weight and spacing do the work. Boxes, colour fills and shadows
   do not.
2. **One accent.** Oxford Blue marks what is interactive or primary. Everything else is ink, graphite or
   silver. Status colours appear only when they carry meaning (passed, warning, blocked).
3. **Hairlines over cards.** Use 1 px silver rules to separate content. A bordered panel is allowed when it
   groups a working surface (a form, a table, a chart). Never nest a card inside a card.
4. **Numbers are data.** Amounts, scores, IDs, timestamps and SQL use IBM Plex Mono with tabular figures,
   right-aligned in tables.
5. **Precise alignment.** Use a 4 px spacing scale, a 12-column grid on the portfolio and consistent panel
   padding (16/24 px) in the apps.
6. **Nothing decorative moves.** Transitions are under 150 ms and only confirm state (hover, focus, open).
   Respect `prefers-reduced-motion`.

**Avoid:** gradients, glassmorphism, glows, coloured shadows, pill buttons, radius above 4 px, emoji as icons,
"✨ AI-powered" copy, progress or completion counters about the portfolio itself, and stock illustration.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| Ink | `#111820` | Headings, primary text, dark sections (portfolio hero rail, contact), app top bar |
| Graphite | `#252B33` | Body text, secondary dark surfaces, chart series 3 |
| Oxford Blue | `#254A78` | Links, primary buttons, active navigation, focus ring, chart series 1 |
| Warm Paper | `#F5F4EF` | Portfolio background; application chrome and sidebars |
| Application White | `#FFFFFF` | Application canvas, panels, tables, inputs |
| Silver | `#D5D9DE` | Borders, rules, dividers |

Derived neutrals: Slate `#5B636D` for secondary text, Mist `#EBECEE` for table headers, Oxford-100 `#E3EAF3`
for selection. Status pairs (text / background): positive `#2F6B4F / #E8F1EC`, caution `#8A5A12 / #F6EEDF`,
negative `#9B2C2C / #F6E6E4`.

Contrast: Ink, Graphite, Slate and Oxford all pass WCAG AA for body text on White and on Paper. White on Oxford
is 8.6:1.

## 3. Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | Manrope | 500, 600, 700 | Portfolio headlines, section numbers, app product name. Tracking −0.02 em to −0.035 em at large sizes. |
| Application | Inter | 400, 500, 600 | All UI text, body copy, tables. 14 px base in apps, 16–17 px on the portfolio. |
| Financial data | IBM Plex Mono | 400, 500 | Amounts, IDs, scores, timestamps, SQL, code, eyebrow labels. `font-variant-numeric: tabular-nums`. |

Eyebrow labels: Plex Mono 11.5 px, uppercase, letter-spacing 0.08 em, Slate.

Portfolio scale: 64–88 px hero (clamp), 40 px section titles, 26 px project titles, 17 px lead, 15 px body.
Application scale: 20 px page title, 16 px panel title, 14 px body, 13 px table cells, 11.5 px labels.

## 4. Space, shape and elevation

- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 px.
- Radius: 2 px (tags, inputs), 3 px (buttons, panels), 4 px maximum (images, dialogs).
- Borders: 1 px Silver. Inner table rows use `#E6E8EB`.
- Shadows: none by default. `--ig-shadow-2` only for floating layers (menus, popovers, a screenshot on Paper).

## 5. Components

- **Buttons.** Primary: Oxford fill, white text, 3 px radius, 36 px tall (apps) or 44 px (portfolio).
  Secondary: white fill, 1 px Silver border, Ink text; on hover the border turns Graphite. Tertiary: text
  link in Oxford with an arrow (`→`). No pills.
- **Inputs.** White, 1 px Silver, 2 px radius, 36 px tall. Focus: Oxford border plus `--ig-focus` ring.
  Labels sit above the field in 12 px Inter 500.
- **Tables.** Header row in Mist with 11.5 px uppercase Slate labels. 40 px rows, hairline dividers, no zebra
  striping. Numeric columns right-aligned in Plex Mono. The selected row gets an Oxford-100 fill and a 2 px
  Oxford left rule.
- **Tags and status.** 2 px radius, 11.5 px, 1 px border in the status colour at low opacity. Status always
  includes a word ("Blocked", "Passed"), never colour alone.
- **Panels.** White, 1 px Silver, 3 px radius, 16–24 px padding. The title row is separated by a hairline.
- **KPIs.** Label (eyebrow) above the figure; figure in Plex Mono 28 px Ink. No icon tiles.
- **Charts.** Series order from `--ig-series-*`. Gridlines `#E6E8EB`, axis text 11.5 px Slate, no chart
  borders, no 3-D, no gradients. Tooltips in white with a Silver border.
- **Icons.** Lucide (1.5 px stroke) at 16 px in apps and 18 px on the portfolio, Graphite or Slate. Icons
  support a label and never replace one.
- **Navigation.** The app top bar is Ink, 52 px, with the product name in Manrope 600. The active item has an
  Oxford 2 px underline (horizontal nav) or left rule (sidebar).

## 6. Portfolio layout

- 12-column grid, 1200 px max width, 24 px gutters, Paper background.
- **Hero:** asymmetric. The name and statement take columns 1–7. The portrait sits in columns 9–12 on an Ink
  plate that bleeds to the top edge and overlaps the next section, with a caption strip under the image.
- **Selected work:** numbered editorial entries (01–05). Each entry is a full-width rule, a large Manrope
  numeral, and a large screenshot that alternates left and right, with a three-row meta ledger (Problem,
  Approach, Evaluated on).
- **Other work:** a ledger table (year, project, description, stack, link). It is not a card grid.
- **Experience, education and credentials:** a two-column timeline with dates in Plex Mono on the left.
- **Contact:** an Ink section with large type and direct links.

### Signature details

These are carried over from the earlier personal site (blackstall.github.io) and translated to Graphite. They
are the only deliberate exceptions to the radius and motion rules above.

- **Bracket-tick labels** (`.tick`): Oxford corner ticks around a mono label, used for section indices.
- **Accent phrase:** one phrase per headline in Oxford Blue (`.accent`), such as the role in the hero.
- **Arch portrait:** a fully rounded top with a 6 px Oxford frame, and two floating tag chips (pill-shaped, white).
- **Skills ticker:** an Ink band of slowly scrolling focus areas, separated by `✳`. It stops under reduced motion.
- **Closing block:** a single Oxford panel with a large centred call to action.

## 7. Content rules

- Write in the first person, in plain language. Every result is a measured figure with its test set named.
- No progress counters about the portfolio ("5 of 5 completed").
- Synthetic data only. No employer branding, logos or confidential workflows. The employer is named only as
  plain text in the experience timeline.
- Keep the independence disclaimer in the footer of the site and in every application.

## 8. Applying to the applications

The applications get a visual refactor only: layout, routes, information architecture, APIs and behaviour
stay unchanged.

| App | Frontend | How tokens are applied |
|---|---|---|
| BankAssist AI | React + TypeScript | `frontend/src/styles.css` variables remapped to `--ig-*`; fonts loaded in `index.html` |
| AgentBank AI | React + TypeScript | same |
| BankQuery AI | React + TypeScript + Recharts | same, plus Recharts palette from `--ig-series-*` |
| FraudSense AI | Streamlit | `.streamlit/config.toml` theme, plus an injected stylesheet for tables, metrics and tabs |
| BankDoc AI | Streamlit | same |

Each app keeps a copy of `tokens.css` at the top of its stylesheet, so it has no runtime dependency on this
repository.
