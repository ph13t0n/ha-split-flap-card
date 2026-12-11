# Visual Editor Reference

This reference describes the controls available in the Split-Flap Card v1.0.0 visual editor.

## Content

### Source

| Value | Description |
|---|---|
| Text | Static text from the card configuration |
| Entity / Sensor | A Home Assistant entity state or attribute |
| Clock | A browser-side clock |

### Data type

| Value | Description |
|---|---|
| Text | Normal text output |
| Single character (char) | First complete Unicode grapheme in one flap slot |
| Pictogrammers icon | One selected bundled MDI icon in one flap slot |

When icon mode is active, the editor shows the visual icon picker and hides source-specific text, entity and clock inputs.

### Icon picker

The 43 bundled icons are grouped into:

- Transport
- Library
- Arrows
- Shapes
- Values

Selecting an icon writes its key to the `icon` configuration property. See [Icon Library](icon-tokens.md) for the full list.

## Segments and pagination

- **Auto** — slot count follows the output length.
- **Manual** — uses a fixed slot count.
- **Overflow** — truncate or paginate.
- **Page wrapping** — word-aware or character chunks.
- **Page interval** — pause between pages.
- **Page loop** — return to the first page or stop at the last page.

Character and icon data types use one slot.

## Language and charset

The editor supports `en`, `sv`, `nordic`, `western`, `weather`, `weather_sv`, `extended` and `custom`.

A custom charset is an ordered list. The order is used by the **Charset order** animation.

## Appearance

- Theme.
- Alignment.
- Text transform.
- Font preset and theme preview.
- Display frame.
- Decorative screws.
- Split-flap depth.

## Motion

| Control | YAML key | Default |
|---|---|---|
| Animation | `animation` | On |
| Initial animation | `initial_animation` | On |
| Cycle intermediate characters | `cycle_chars` | On |
| Intermediate sequence | `cycle_mode` | Random |
| Random intermediate flips | `cycle_count` | 8 |
| Total cycle time | `cycle_duration` | `00:00:01:000` |
| Maximum flap duration | `flip_duration` | 460 ms |
| Segment cascade delay | `flip_stagger` | 25 ms |

Random and ordered modes use content-specific pools. The total cycle time is shared across the intermediate values and final target.

## Advanced styling

Advanced styling includes slot width, slot height, gap, corner radius, letter spacing, vertical offset, font family and text color.

## Diagnostics and support

The Preview status section summarizes the current source, data type, segment count, frame and depth.

The Support section shows local diagnostics and links to the project documentation and issue tracker. Issue text is generated locally and should be reviewed before submission.
