# Split-Flap Card

A Home Assistant Lovelace custom card for mechanical split-flap displays.

## v1.0.0 highlights

Version 1.0.0 introduces three substantial upgrades:

- **Configurable split-flap timer:** control the total transition duration and the number of intermediate flips independently.
- **Random or Ordered cycling:** choose varied random transitions or predictable traversal through the selected character set.
- **43 integrated Material Design Icons:** use icons as a native display content type, with a visual editor picker.

Also includes Unicode grapheme-safe character mode, type-specific cycling pools, pagination improvements and visual editor refinements.

The v1.0.0 release notes are maintained in [docs/releases/v1.0.0.md](docs/releases/v1.0.0.md). The GitHub Release body will carry the same notes for Home Assistant's update dialog when the release is published.

## Version status

`1.0.0` — release candidate prepared; publication follows approval of PR #13.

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
