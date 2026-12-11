# Assets

## Photos (interim)

Source: the founder's photoshoot zip (outside the repo):

```
C:\Users\PC\Downloads\BehindDesk Global-20261210T114020Z-1-001.zip
```

It holds 122 full-resolution JPGs (about 150 MB) inside a folder named `BehindDesk Global/`. **Never commit the zip or the unused photos** (the repo is public).

Process (Phase 0):

1. Extract the zip to a temp folder **outside** the repo (e.g. `%TEMP%\behinddesk-photos`).
2. Copy only the files below, renamed, into `public/images/interim/`.
3. Resize with `sharp` (dev dependency) in `scripts/prepare-images.mjs`: auto-rotate from EXIF, strip metadata, long edge max 2400px, JPEG quality 80, progressive. Each output should be under ~500 KB. `next/image` handles AVIF/WebP at runtime.
4. Commit only the processed files. Keep the script so the official photos can be processed the same way later.

| Target file (`public/images/interim/`) | Source file | Used in | Focal point (`object-position`) |
| --- | --- | --- | --- |
| `home-hero.jpg` | `CGQ_7198.jpg` | Home hero (desktop) | 50% 30% |
| `home-hero-mobile.jpg` | `CGQ_7123.jpg` | Home hero (mobile, portrait) | 50% 25% |
| `service-employ.jpg` | `CGQ_6415.jpg` | Services card 01, EOR page hero | 50% 18% |
| `service-empower.jpg` | `CGQ_6841.jpg` | Services card 02, Talent page hero | 50% 25% |
| `service-automate.jpg` | `CGQ_7100.jpg` | Services card 03, Insights card 3 | 50% 35% |
| `why.jpg` | `CGQ_7212.jpg` | Why BehindDesk | 50% 50% |
| `cta-team.jpg` | `CGQ_6305.jpg` | Final CTA | 50% 30% |
| `insight-eor-models.jpg` | `CGQ_7074.jpg` | Insights card 1 | 50% 30% |
| `insight-case-law.jpg` | `CGQ_6342.jpg` | Insights card 2, Talent screening | 50% 25% |
| `talent-healthcare.jpg` | `CGQ_6871.jpg` | (later) Talent / mobile EOR card | 50% 15% |
| `talent-finance.jpg` | `CGQ_6767.jpg` | (later) Talent expertise | 50% 20% |

Alt text is written in `homepage/SPEC.md` per slice. Images that only decorate a card that already has a heading get `alt=""`.

These photos are **interim**: they need written permission from the photographer and every person pictured before launch (see `public/images/interim/README.md`). Never caption them as the BehindDesk team.

## Logo

`public/brand/behinddesk-logo.svg` has a white `<rect>` background. In Phase 0 create:

- `behinddesk-logo.svg`: same artwork, **remove the white background rect** (keep the inner white fill of the small rectangle).
- `behinddesk-logo-light.svg`: for navy backgrounds: navy strokes (`#0B1F33`) → `#FFFFFF`, gold strokes unchanged, inner fill → transparent/navy.

Do not redraw or restyle the mark.

## Icons

lucide-react, stroke width **1.6**, decorative (`aria-hidden`). The reference files write icons as `lucide:Name(colour)`. Verify each name exists in the installed lucide version; if renamed, use the current equivalent and note it in `PROGRESS.md`.

| Design | lucide-react |
| --- | --- |
| building | `Building2` |
| users | `Users` |
| zap | `Zap` |
| receipt | `ReceiptText` |
| file | `FileText` |
| pin | `MapPin` |
| lock | `Lock` |
| briefcase | `Briefcase` |
| code | `Code` |
| heart | `HeartPulse` |
| chart | `ChartLine` |
| pen | `PenLine` |
| target | `Target` |
| cap | `GraduationCap` |
| search | `Search` |
| clipboard | `ClipboardList` |
| shield | `ShieldCheck` |
| check | `Check` |
| dash | `Minus` |
| wallet | `Wallet` |
| calendar | `Calendar` |
| folder | `Folder` |
| landmark | `Landmark` |
| message | `MessageSquare` |
| clock | `Clock` |
| trend | `TrendingUp` |

Colours: `(navy)` = `#0B1F3A`, `(gold)` = `#C6A15B`.
