# Riverside Civic UI — Design Principles

## Mission

Deliver a recognizable, trustworthy, accessible digital experience for the City of Riverside—modern and editorial, never generic SaaS or Bootstrap-template aesthetics.

## Brand foundations

| Token | Hex | Role |
| --- | --- | --- |
| Riverside Navy | `#002856` | Primary brand, headings, navy surfaces |
| Riverside Gold | `#ECAA00` | Accent, CTAs on navy, highlights |
| Riverside Teal | `#007582` | Secondary accent, links on light surfaces (verified) |
| Riverside Dark Teal | `#005870` | Dark teal surfaces, supporting brand |

### Color rules

- Never use Riverside Gold as normal-sized text on white.
- Prefer Riverside Navy text on Gold.
- White on Navy or approved dark Teal only after contrast verification.
- Do not rely on color alone for state.
- Semantic tokens cover success, warning, danger, information, neutral, focus, visited, disabled.
- WCAG 2.2 AA minimum; AAA where brand allows.

## Typography

- Headings: **Lato** (local WOFF2 + robust fallbacks).
- Body / UI: **Open Sans** (local WOFF2 + robust fallbacks).
- Fluid type with restrained `clamp()`.
- Body ≈ `1rem` / `line-height: 1.6`.
- Measure ≈ 45–75 characters.
- Do not use uppercase for long labels, nav items, instructions, or body copy.

## Composition (anti-card bias)

Prefer:

- Editorial bands and full-bleed sections  
- Divided lists and inset panels  
- Feature mosaics and split layouts  
- Timelines, accordions, stepped processes  

Cards exist only when a self-contained grouped object genuinely needs one. Informational containers must not lift, float, scale, or gain dramatic shadows on hover. Non-clickable components must not appear interactive.

Avoid:

- Giant decorative circles / “sun” graphics / floating shape clutter  
- Tilted squares and generic SaaS gradients  
- Excessive rounded rectangles  
- Glass behind dense body copy without an opaque fallback  

## Liquid Civic

Glass and translucency are reserved for:

- Sticky navigation, utility bars, section nav  
- Compact overlays, dialog chrome  
- Selected controls, special feature surfaces  
- Transitional layers between major sections  

Every glass surface requires:

- Opaque high-contrast fallback  
- `@supports (backdrop-filter: …)`  
- `prefers-reduced-transparency` and `.riv-reduce-transparency`  
- Forced-colors / high-contrast usability  
- Subtle blur, saturation, border, and shadow  

## Motion

- Tokens for duration, easing, distance, opacity, sequencing  
- Common UI transitions ≈ 120–300 ms  
- Transform/opacity preferred; no scroll-jacking or mandatory snap  
- Content visible by default if JS fails  
- `data-riv-reveal` via Intersection Observer  
- Honor `prefers-reduced-motion` (including disabling smooth scroll)  
- No autoplaying carousels  

## Accessibility posture

Accessibility is a release gate, not a marketing claim. See `ACCESSIBILITY.md` and `CITYWIDE_DESIGN_POLICY.md`.

## Civic content tone

Examples use realistic Riverside public-service content—no Lorem ipsum, no fake urgency, no placeholder departments.
