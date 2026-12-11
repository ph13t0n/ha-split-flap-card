# Visual Editor

Split-Flap Card includes a Home Assistant visual editor for common configuration.

## Open the editor

1. Open a Home Assistant dashboard.
2. Enter dashboard edit mode.
3. Add a card.
4. Search for **Split-Flap Card**.
5. Select the card and configure its content, appearance and motion.

## Choose a source

- **Text** displays static text.
- **Entity / Sensor** displays an entity state or attribute.
- **Clock** displays a browser-side clock.

## Choose a data type

- **Text** renders the selected source as normal text.
- **Single character (char)** displays the first complete Unicode grapheme in one flap slot.
- **Pictogrammers icon** displays one of the 43 bundled monochrome MDI icons.

The icon picker is grouped into Transport, Library, Arrows, Shapes and Values. Icons are bundled locally; the card does not fetch icon data from a remote service.

## Configure animation

Choose **Random** or **Charset order** for intermediate values. The default is Random, with a total cycle duration of one second and eight random intermediate flips.

The total duration is configured in `HH:MM:SS:MS` format. Letter, digit, symbol and icon transitions use separate pools.

## Configure appearance

The editor provides built-in themes, alignment, typography presets, frame style, decorative screws and split-flap depth. Advanced styling exposes slot dimensions, spacing, font family and text color.

## YAML configuration

The visual editor updates the same YAML properties documented in [Configuration](configuration.md). Advanced setups can be edited directly in YAML mode.
