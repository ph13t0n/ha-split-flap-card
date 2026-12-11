# Bundled Icon Library

Split-Flap Card v1.0.0 includes 43 selected Material Design Icons from Pictogrammers. The icons are bundled as local SVG path data inside the card distribution.

The icon library is not a text-token system. Select **Pictogrammers icon** in the visual editor or set `data_type: icon` and an icon key in YAML.

## Configuration

```yaml
type: custom:split-flap-card
source: text
data_type: icon
icon: mdi:train
theme: mechanical_gold
```

An icon occupies one flap slot. It is rendered as a monochrome SVG and inherits the card's `text_color`. The icon does not use a colored background, frame, gradient or shadow of its own.

## Icon categories

### Transport — 10

- `mdi:train`
- `mdi:tram`
- `mdi:subway-variant`
- `mdi:bus`
- `mdi:taxi`
- `mdi:car`
- `mdi:ferry`
- `mdi:airplane`
- `mdi:helicopter`
- `mdi:bicycle`

### Library — 10

- `mdi:home-outline`
- `mdi:folder-outline`
- `mdi:folder-multiple-outline`
- `mdi:file-outline`
- `mdi:file-document-outline`
- `mdi:file-document-multiple-outline`
- `mdi:bookshelf`
- `mdi:book-open-page-variant-outline`
- `mdi:database-outline`
- `mdi:server-outline`

### Arrows — 6

- `mdi:arrow-up-thick`
- `mdi:arrow-top-left-thick`
- `mdi:arrow-top-right-thick`
- `mdi:arrow-down-thick`
- `mdi:arrow-bottom-left-thick`
- `mdi:arrow-bottom-right-thick`

### Shapes — 9

- `mdi:square-rounded`
- `mdi:information-slab-box`
- `mdi:circle`
- `mdi:circle-small`
- `mdi:file-powerpoint-box`
- `mdi:parking`
- `mdi:check-circle-outline`
- `mdi:alert-circle-outline`
- `mdi:power`

### Values — 8

- `mdi:temperature-celsius`
- `mdi:temperature-fahrenheit`
- `mdi:stretch-to-page`
- `mdi:clock-outline`
- `mdi:calendar-month-outline`
- `mdi:wifi`
- `mdi:battery`
- `mdi:map-marker`

## Icon animation

When an icon changes to another icon:

- Random mode selects intermediate icons from this 43-icon library.
- Charset order follows the order in which the icons are listed in the library.
- `cycle_duration` controls the total time for the intermediate sequence and final icon.
- `cycle_count` controls the number of intermediate icons in Random mode.

A transition between an icon and a non-icon value does not mix text characters into the icon sequence.

## Runtime behavior

- All SVG path data is shipped locally with the card.
- No runtime network requests or external icon APIs are used.
- SVG fill uses `currentColor`.
- Icons remain separate from the text charset and are not converted into Unicode characters.
- The editor displays icon names and groups to make selection straightforward.

## Upstream project

The selected assets are sourced from Material Design Icons, maintained by Pictogrammers.

- Project: https://pictogrammers.com/library/mdi/
- Source repository: https://github.com/Templarian/MaterialDesign-SVG
- Package: `@mdi/svg` v7.4.47

See [Credits and third-party notices](credits.md) and [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) for licensing details.
