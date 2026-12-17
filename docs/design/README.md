# BehindDesk Global: design handoff

> **v2 is current.** For the home, About, service, Careers and Contact pages, the header and the footer, follow [`v2/README.md`](v2/README.md). Everything below describes v1 and still applies to Insights and the legal pages.

The website redesign was approved by both co-founders. Everything an agent or developer needs to build it is in this folder. **The design is locked**: build what is here, ask about anything that is not.

## What is here

| Path | What it is |
| --- | --- |
| `homepage/SPEC.md` | The homepage, slice by slice: exact copy, layout, behaviour, acceptance checks, and the build phases |
| `homepage/PROGRESS.md` | Living log the agent updates after every phase |
| `ASSETS.md` | Which photo goes where (with crop focal points), logo variants, icon names |
| `PLACEHOLDERS.md` | Bracketed details the founders still need to provide |
| `reference/Main.dc.html` | Approved desktop homepage (source of exact sizes, spacing, colours) |
| `reference/Nav.dc.html`, `Footer.dc.html` | Approved header and footer |
| `reference/Roadmap.dc.html` | Approved interactive roadmap, including all step data |
| `reference/Mobile.dc.html` | Approved mobile homepage (390px) |
| `reference/Typography.dc.html` | Approved type pairing and scale |
| `reference/EOR.dc.html`, `Talent.dc.html` | Approved service pages (built after the homepage) |

## How to read the reference files

They are exports from the design tool, not runnable code. Read them as a precise spec:

- Inline `style="…"` values are the exact sizes, spacing and colours.
- `<sc-for list="{{items}}">` repeats its contents for each item; the items are defined in the `<script>` at the bottom of the file (`renderVals()`), which also holds list copy.
- `<sc-if value="{{x}}">` shows its contents only when `x` is true.
- `<dc-import name="Nav" …>` places the shared component from `Nav.dc.html`; the other attributes are its props.
- `{{holes}}` are values from `renderVals()`.
- Images point to the paths in `ASSETS.md`. `lucide:Name(navy|gold)` means that lucide-react icon in that colour.

## Order of authority

1. `homepage/SPEC.md`
2. `reference/*.dc.html`
3. `CLAUDE.md` coding rules

If they disagree, the spec wins. If none covers a detail, log a question in `PROGRESS.md`.
