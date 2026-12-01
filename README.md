# MiHo — customer website

One page: Home · Menu · About · Visit us (map) · Order online (coming soon).
Plain HTML/CSS/JS — no build step. Separate from the order system (cafe-pos).

## Folder layout
```
miho-website/
├── index.html        page structure (sections, text)
├── css/style.css     all styles (colours, fonts, layout, mobile)
├── js/config.js      café details: address, map search, hours, Instagram   ← edit
├── js/menu.js        menu items and prices                                 ← edit
├── js/main.js        page code: builds the menu, tabs, scroll effects
└── images/           logo.png, hero.jpg, og.jpg (optional)
```

## Edit
- Café details → `js/config.js`
- Menu / prices → `js/menu.js` (keep in step with the in-store menu)
- Text in Home / About sections → `index.html`

Optional images (the site works without them):
- `images/logo.png` — MiHo logo (nav + browser tab icon)
- `images/hero.jpg` — a café photo, shown softly behind the big "MiHo" title
- `images/og.jpg` — 1200×630 picture shown when the link is shared on WhatsApp/Instagram

## Publish (free) on Render
1. New GitHub repo `miho-website`, push this folder.
2. Render → New → Static Site → pick the repo. Build command: empty. Publish directory: `.`
3. Later: Render → Settings → Custom Domain → e.g. `miho.co.in`.
