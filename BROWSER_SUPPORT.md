# Browser Support

Riverside Civic UI targets browsers used by Riverside residents accessing City services.

## Supported (full enhancement)

| Browser | Minimum version |
| --- | --- |
| Chrome / Edge (Chromium) | Last two major versions |
| Firefox | Last two major versions |
| Safari (macOS) | Last two major versions |
| Safari (iOS) | Last two major versions |
| Samsung Internet | Last major version |

## Supported with graceful degradation

- Browsers without `backdrop-filter` receive opaque Liquid Civic fallbacks
- Browsers without JavaScript receive usable HTML/CSS for all documented patterns
- `forced-colors` and high-contrast modes retain visible borders and focus rings

## Not supported

- Internet Explorer (any version)
- Legacy Android WebView below current City mobile app baseline

## Testing matrix

CI runs Playwright against Chromium, Firefox, and WebKit. Manual spot checks on City-managed devices supplement automation.

## Bootstrap 3 coexistence

RiversideCA.gov parent themes may load Bootstrap 3.3.7 alongside Riverside Civic UI. See `examples/bootstrap-3-compatibility/` and integration docs.

## Reporting issues

File issues with browser name, version, operating system, and URL or template affected.
