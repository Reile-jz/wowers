# Alfred Faisal Dizon III — Resume Site

A one-page resume/portfolio for Alfred Faisal Dizon III, built with plain HTML, CSS and JavaScript (no build step, no dependencies).

The visual language is adapted from **Winter Tape Club** — a "camcorder HUD / dreamcore archive" aesthetic:

- Paper-and-ice palette (`--paper`, `--ice`, `--ink`, `--navy`)
- Cormorant Garamond for display type, DM Sans for body, a handwritten accent face
- CSS-only film grain and scanlines (no image payload)
- Viewfinder furniture: corner marks, REC indicator, live timestamp, battery
- Tape-and-sticker details on cards, a "REC" nav mark, and an "end of tape" footer

## Sections

| Section | Content |
|---|---|
| Hero | Name, focus statement, current school |
| About | First-year BSIT at QCU Main, goals and priorities |
| Experience | Independent AI automation work, full-stack projects, process QA, education |
| Work | Winter Tape Club, footwear storefront, canteen ordering system, storefront draft |
| Stack | AI agents, AI research/context, web & data structures, troubleshooting; verified credentials |
| Reach | Email, GitHub, LinkedIn, phone |

## Structure

```
index.html        Markup
css/tokens.css    Design tokens (palette, type, rhythm, depth, motion)
css/style.css     All component and layout styles
js/main.js        Nav, tape counter, scroll spy, mobile menu, back-to-top
```

## Accessibility

- Semantic landmarks, single `h1`, ordered heading hierarchy
- Skip link, visible focus rings, `aria-expanded` menu toggle, Escape to close
- Full `prefers-reduced-motion` override
- Print stylesheet that strips the HUD furniture

Open `index.html` directly in a browser, or serve the folder with any static server.