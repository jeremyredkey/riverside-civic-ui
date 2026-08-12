# City homepage ASP drop-in

Copy-paste package for the next-gen Riverside homepage. Header and footer match [riversideca.gov](https://www.riversideca.gov) / `default-updated.asp`. Content links are absolute so they work from any folder.

## Folder layout

```
homepage-asp/
  default.asp                 ← main page
  includes/
    head.asp                  ← CSS, Font Awesome kit, meta
    header.asp                ← utility bar + primary nav (live chrome)
    footer.asp                ← footer + Bootstrap / GTranslate / riv-home.js
    media-cards.asp           ← latest media cards (edit when news changes)
  css/
    homepage-content.css      ← quick bar, tabs, media cards, connect
  js/
    homepage-content.js       ← tabs + media carousel
```

## Deploy on IIS / riversideca.gov

1. Copy the entire `homepage-asp` folder to the site (web root, or e.g. `/homepage/`).
2. Ensure **SSI / `#include`** is enabled for `.asp` (standard on classic ASP).
3. Open `default.asp` in a browser on that host.
4. Optional: rename or set this file as the site default document when ready to replace the current homepage.

Relative paths (`css/`, `js/`, `includes/`) must stay together as a unit.

## What is shared vs local

| Piece | Source |
| --- | --- |
| Utility + header + footer | Live City chrome (absolute `riversideca.gov` links) |
| Brand CSS (`riv-home-*.css`) | Loaded from `https://www.riversideca.gov/css/riv-home/` |
| Font Awesome | Kit: `https://kit.fontawesome.com/5ad5773adc.js` |
| Homepage sections | Local ASP + `homepage-content.css` / `.js` |

## Update media cards

Edit `includes/media-cards.asp` with new titles, dates, images, and URLs from [riversideca.gov/media](https://www.riversideca.gov/media).

## Notes

- Classic ASP does not require a build step — paste and run on IIS.
- Preview the design system version in the docs app at `/templates/pages/homepage/` (Astro). That docs page no longer includes a “Riverside initiatives” block.
