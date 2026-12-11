# Split-Flap Card

A Home Assistant Lovelace custom card for mechanical split-flap displays.

> **Status: Stable — v1.0.0**
>
> The first stable release is published and available through HACS / Home Assistant Marketplace.

Split-Flap Card renders static text, entity states, entity attributes and a browser-based clock as a mechanical split-flap display. Its visual direction draws on transit displays, airport signage, railway information boards and high-contrast wayfinding systems.

## v1.0.0 highlights

- **Configurable split-flap timer:** set the total transition duration and number of intermediate flips independently.
- **Random or Ordered cycling:** choose varied random transitions or predictable traversal through the matching character or icon pool.
- **43 integrated Material Design Icons:** use locally bundled icons as a native display content type, with a visual editor picker.
- **Unicode grapheme-safe character mode:** display one complete grapheme in a single flap slot.
- **Pagination improvements:** fixed-segment pagination with word-aware wrapping.
- **Visual editor refinements:** icon selection, configuration controls and preview improvements.

## Features

- Static text, entity state, entity attributes and browser clock.
- Text, single-grapheme character and single-icon data types.
- Unicode grapheme-safe character handling.
- 43 locally bundled Pictogrammers Material Design Icons.
- Visual icon picker with five categories: Transport, Library, Arrows, Shapes and Values.
- Random or ordered content-specific flap cycling.
- Configurable total cycle duration and random intermediate flip count.
- Optional fixed-segment pagination with word-aware wrapping.
- Built-in themes, typography presets, frame controls and advanced styling.
- Visual editor and local diagnostics.
- HACS / Marketplace dashboard plugin installation.

## Installation

Install **Split-Flap Card** from HACS / Home Assistant Marketplace as a Dashboard card.

For manual installation, copy the root `ha-split-flap-card.js` file into Home Assistant's `www` directory and add this resource:

```yaml
url: /local/ha-split-flap-card.js
type: module
```

HACS resource path:

```yaml
url: /hacsfiles/ha-split-flap-card/ha-split-flap-card.js
type: module
```

After updating, refresh the dashboard. Clear the browser or companion-app cache if an older JavaScript resource remains loaded. A Home Assistant restart is normally not required.

## Documentation

- [README and configuration examples](README.md)
- [Complete v1.0.0 release notes](docs/releases/v1.0.0.md)
- [Configuration reference](docs/configuration.md)
- [Visual editor manual](docs/UI_EDITOR_MANUAL.md)
- [Icon library](docs/icon-tokens.md)
- [Changelog](CHANGELOG.md)
- [Third-party credits and icon attribution](docs/credits.md)

## Repository

https://github.com/ph13t0n/ha-split-flap-card

## License

MIT License. Selected Material Design Icons are bundled from `@mdi/svg` v7.4.47. See [third-party credits](docs/credits.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
