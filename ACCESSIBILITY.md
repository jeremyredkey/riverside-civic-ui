# Riverside Civic UI — Accessibility Standard

**Conformance target:** WCAG 2.2 Level AA (release-blocking)  
**Aspiration:** AAA contrast where brand and hierarchy allow

## Non-negotiable requirements

1. Semantic HTML5 and logical landmarks  
2. Correct heading hierarchy  
3. Skip links on every documentation and template page  
4. Full keyboard operation; predictable tab order; no positive `tabindex`; no keyboard traps  
5. Visible focus with ≥ 3px effective ring and sufficient contrast  
6. Focus not obscured by sticky headers, drawers, dialogs, or banners (`scroll-margin-top`, padding strategies)  
7. Focus restoration after dialogs, menus, and drawers close  
8. Escape-key behavior where expected  
9. Screen-reader names, descriptions, states, and error associations  
10. Minimum WCAG 2.2 target sizing; preferred touch target ≥ 44×44 CSS px  
11. Text resize to 200%; browser zoom / reflow at 400%  
12. Usable at 320 CSS px without 2D scrolling except legitimate tables/diagrams  
13. `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, reduced-transparency fallbacks  
14. No flashing beyond thresholds  
15. Instructions must not depend only on shape, position, sound, or color  
16. Status and error announcements via appropriate live regions  
17. Form error summaries that link to and focus invalid fields  
18. Persistent labels; placeholders never replace labels  
19. Descriptive link text  
20. Accessible current-page and selected-state indicators  
21. Captions, transcripts, alt-text guidance; decorative images handled correctly  
22. `lang` and practical `dir="rtl"` compatibility via logical properties  
23. Native HTML before ARIA; APG behavior for complex widgets  
24. Progressive enhancement: usable when CSS or JS fails  

## Focus system

- Tokenized focus ring: width, offset, color, contrast pairing  
- `:focus-visible` preferred; keyboard users always see focus  
- Sticky UI must reserve space so focused controls remain visible  

## Forms

- Associated `<label>` (or `aria-labelledby`) for every control  
- Hints via `aria-describedby`  
- Required/optional indicated in text, not color alone  
- Inline validation + page-level error summary  
- Disabled and read-only states distinguishable without color alone  

## Interactive components

Every interactive component ships with:

- Keyboard interaction table in docs  
- Automated Playwright keyboard / focus / Escape / ARIA tests  
- Multiple-instance and destroy/cleanup tests  
- Reduced-motion coverage where motion is involved  

## Glass / Liquid Civic

Glass never carries the sole responsibility for separating text from background. Opaque fallbacks are mandatory. Forced-colors must keep borders and text visible.

## Manual checks (documented per release)

Automated suites do not replace:

- Screen-reader spot checks (VoiceOver / NVDA sample paths)  
- Mobile keyboard and zoom checks  
- Print stylesheet review  
- Real-content reading order review  

Record manual results in release notes / completion reports.

## Related

- `CITYWIDE_DESIGN_POLICY.md`  
- `CITYWIDE_DESIGN_REVIEW_CHECKLIST.md`  
- Component keyboard tables in the documentation site  
