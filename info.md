# Split-Flap Card

A stable Home Assistant Lovelace custom card for mechanical split-flap displays.

## Version

`1.0.0` — release candidate pending review and publication.

## Features

- Static text, entity state, entity attributes and browser clock.
- Text, single-grapheme character and single-icon data types.
- Unicode grapheme-safe character handling.
- 43 locally bundled Pictogrammers Material Design Icons.
- Visual icon picker with five icon categories.
- Random or ordered content-specific flap cycling.
- Configurable total cycle duration and random intermediate flip count.
- Optional fixed-segment pagination with word-aware wrapping.
- Built-in themes, typography presets, frame controls and advanced styling.
- Visual editor and local diagnostics.

## Installation

Install through HACS as a Dashboard custom repository or copy the root `ha-split-flap-card.js` file into Home Assistant's `www` directory.

After updating, refresh the dashboard. Clear the browser or companion-app cache if an older JavaScript resource remains loaded. A Home Assistant restart is normally not required.

## Repository

https://github.com/ph13t0n/ha-split-flap-card

## Resource path

```yaml
url: /hacsfiles/ha-split-flap-card/ha-split-flap-card.js
type: module
```

See [README](README.md) and [Configuration](docs/configuration.md) for full documentation.
