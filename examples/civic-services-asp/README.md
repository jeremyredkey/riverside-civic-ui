# Civic services — Classic ASP / CDN

Standalone finder for IIS. No npm. Header assets come from the Civic UI docs CDN. The service list is server-rendered so it works without JavaScript.

## Files

```
civic-services-asp/
  default.asp                 ← page + optional ?q= filter
  includes/head.asp           ← CDN CSS
  includes/service-list.asp   ← SSI list of verified destinations
```

## Run on IIS

1. Copy this folder to the site (any folder; keep `includes/` beside `default.asp`).
2. Enable SSI / `#include` for `.asp`.
3. Point the CDN URLs in `includes/head.asp` at your hosted Civic UI assets (docs `latest` for demos; pin a version in production).
4. Optional: copy `packages/core/dist/data/civic-services.json` next to the page if you add `data-riv-src`.

## What is integrated

| Piece | Source |
| --- | --- |
| CSS / JS | Civic UI CDN (`riv.min.css`, `riv.min.js`) |
| Service links | Server-rendered HTML in `service-list.asp` |
| No-JS search | `Request.QueryString("q")` substring filter |
| JS search | `[data-riv-services]` auto-init |

Civic UI does not submit to 311. Report/request links open `https://crmweb.riversideca.gov/`.
