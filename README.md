# Alfred Faisal Dizon III — Resume Site

A one-page resume/portfolio for Alfred Faisal Dizon III, built with plain HTML, CSS and JavaScript (no build step, no dependencies).

**Theme: backrooms dreamcore.** Not the fluffy white dream — the other one. Mono-yellow wallpaper, damp patterned carpet, fluorescent tubes that never quite stop humming, camcorder grain, and the nostalgic-but-wrong feeling of a music video you half remember.

## The visual system

| Layer | What it is |
|---|---|
| Walls | Mono-yellow wallpaper (`#d9caa4`) with a faint repeating stripe, lit by a fluorescent tube |
| Floor | Damp carpet browns (`#4a4033` → `#2f281d`) with a diagonal weave texture |
| Dark rooms | About and Stack drop into carpet-lit rooms; Contact is the void with an EXIT sign |
| Grain | CSS-only VHS noise + scanlines, heavier than a clean portfolio would use |
| Light | A single ceiling tube in the hero, vignette at the edges, a glow behind the copy |
| Motion | A slow VHS tracking band rolling down the hero, a flickering exit sign, a blinking REC dot |
| Accent | One saturated colour only: exit-sign red (`#b0432c`) |
| Camcorder HUD | Corner marks, `REC`, `LEVEL 0 · SP`, live timestamp, battery, `VHS` tape counter in the nav |

Alternating rooms give the page a "walking through it" rhythm: lit room → dark room → wallpaper → wallpaper → carpet room → void.

## Sections

| Section | Eyebrow | Content |
|---|---|---|
| Hero | — | Name, focus statement, current school |
| About | you are here | First-year BSIT at QCU Main, goals and priorities |
| Experience | the record | Independent AI automation, full-stack projects, process QA, education |
| Work | found footage | Winter Tape Club, footwear storefront, canteen ordering system, storefront draft |
| Stack | what's in the bag | AI agents, AI research/context, web & data structures, troubleshooting; credentials |
| Reach | the way out | Email, GitHub, LinkedIn, phone |

## Structure

```
index.html        Markup
css/tokens.css    Design tokens (palette, wallpaper/carpet textures, type, depth, motion)
css/style.css     All component, room and layout styles
js/main.js        Nav, tape counter, scroll spy, mobile menu, back-to-top
```

## Accessibility

- Every text/background pair tested: all pass WCAG AA (body 10.3:1, muted 5.4:1 at worst on walls, 4.7:1 on carpet)
- Semantic landmarks, single `h1`, ordered heading hierarchy
- Skip link, visible focus rings, `aria-expanded` menu toggle, Escape to close
- Full `prefers-reduced-motion` override (VHS band hidden, exit sign static, no tilt)
- Dark sections remap the ink tokens locally, so components stay legible without duplicate styles
- Print stylesheet flattens every room to white with black text and drops the HUD

Open `index.html` directly in a browser, or serve the folder with any static server.