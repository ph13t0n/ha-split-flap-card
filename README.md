# Split-Flap Card

![Split-Flap Card primary logo](docs/assets/logo/split-flap-card-primary-logo.svg)

![The card flipping between messages](docs/assets/images/split-flap-card-demo.gif)

A mechanical split-flap display card for Home Assistant dashboards. Designed for Lovelace, HACS, transit-style information boards, kiosks and high-contrast status displays.

> **Stable release — v1.0.3**  
> Free and open source (MIT). No cloud, no dependencies, no external icon services.

## ✈ Coming soon: Flap Studio

*Community looks for Split-Flap Card.*

**Your board. Your style. Now boarding.**

Design your own split-flap look: colours, type, frame and motion. Save it, share it, and borrow a favourite from someone else. Gold departure hall, calm waiting-room blue or paper-white flaps?

Free and community made. Your text and entities stay with you.

*Flap Studio is in the workshop. Stay tuned.*

## Ideas for your dashboard

*Illustrations (mockups), not screenshots. Layouts with two rows use more than one card or custom styling.*

| Waiting room | Living room |
|---|---|
| ![Mockup: tablet in a waiting room](docs/images/tablet_mockup.jpg) | ![Mockup: TV in a living room](docs/images/tv_mockup.jpg) |
| **Queue display** | **Animation steps** |
| ![Mockup: queue number display](docs/images/waitroom_mockup.jpg) | ![Illustration: a flap transition in four steps](docs/images/social-preview.jpg) |

## Highlights

### Configurable split-flap timer
Set the total duration of a complete flap transition with `cycle_duration` and independently choose the number of intermediate values with `cycle_count`. The duration is distributed across the intermediate sequence and final target.

### Random and Ordered cycling
Choose `cycle_mode: random` for varied intermediate values or `cycle_mode: ordered` to traverse the selected character set in sequence. Letters, digits, symbols and icons use their own matching pools.

### 43 integrated Material Design Icons
Icons are now a native content type with `data_type: icon`. The visual editor includes a picker with five groups: Transport, Library, Arrows, Shapes and Values. Icons are bundled locally and rendered as monochrome SVGs.

### More improvements
- `data_type: char` displays one complete Unicode grapheme in a single flap slot.
- Grapheme-safe handling supports combining accents and joined emoji sequences.
- Pagination, word-aware wrapping and fixed character chunks.
- Existing text, entity, clock, theme, charset and frame configurations remain supported.

**[Read the complete v1.0.0 release notes](docs/releases/v1.0.0.md).**

## Installation

### Home Assistant Marketplace (2026.11 or newer)

1. Open **Settings → Marketplace**.
2. Select **Add from link**.
3. Enter `https://github.com/ph13t0n/ha-split-flap-card`.
4. Install **Split-Flap Card** and reload the browser.

### HACS (Home Assistant 2026.10 or older)

1. Open **HACS → Custom repositories**.
2. Add `https://github.com/ph13t0n/ha-split-flap-card` as a **Dashboard**.
3. Install **Split-Flap Card** and reload the browser.

Expected resource:

```yaml
url: /hacsfiles/ha-split-flap-card/ha-split-flap-card.js
type: module
```

### Manual installation

Copy `ha-split-flap-card.js` into the Home Assistant `www` directory and add:

```yaml
url: /local/ha-split-flap-card.js
type: module
```

After updating a manually installed file, use a new cache query, for example:

```yaml
url: /local/ha-split-flap-card.js?v=1.0.3
type: module
```

## Basic configuration

```yaml
type: custom:split-flap-card
source: text
data_type: text
text: CENTRAL STATION
segments_mode: auto
theme: mechanical_gold
```

## Data types

### Text

Displays the configured text, entity state, entity attribute or clock output.

```yaml
type: custom:split-flap-card
source: text
data_type: text
text: NÄSSJÖ CENTRAL
charset: sv
```

### Single character (`char`)

Displays the first complete Unicode grapheme from the selected source in one flap slot. A grapheme may consist of more than one Unicode code point, such as a letter followed by a combining accent.

```yaml
type: custom:split-flap-card
source: text
data_type: char
text: Å
```

### Pictogrammers icon

Displays one selected icon as a monochrome SVG in a single flap slot. Choose the icon in the visual editor or set its key in YAML.

```yaml
type: custom:split-flap-card
source: text
data_type: icon
icon: mdi:train
```

The 43 bundled icons are grouped as follows:

| Group | Icons |
|---|---|
| Transport | train, tram, subway-variant, bus, taxi, car, ferry, airplane, helicopter, bicycle |
| Library | home-outline, folder-outline, folder-multiple-outline, file-outline, file-document-outline, file-document-multiple-outline, bookshelf, book-open-page-variant-outline, database-outline, server-outline |
| Arrows | arrow-up-thick, arrow-top-left-thick, arrow-top-right-thick, arrow-down-thick, arrow-bottom-left-thick, arrow-bottom-right-thick |
| Shapes | square-rounded, information-slab-box, circle, circle-small, file-powerpoint-box, parking, check-circle-outline, alert-circle-outline, power |
| Values | temperature-celsius, temperature-fahrenheit, stretch-to-page, clock-outline, calendar-month-outline, wifi, battery, map-marker |

Icons are bundled locally in the card JavaScript and rendered using the card's text color. They do not use Home Assistant `ha-icon` or external icon services.

## Entity and clock examples

Entity state:

```yaml
type: custom:split-flap-card
source: entity
entity: sensor.example_status
segments_mode: auto
theme: classic_airport
```

Entity attribute:

```yaml
type: custom:split-flap-card
source: entity
entity: weather.home
attribute: temperature
charset: weather
```

Clock:

```yaml
type: custom:split-flap-card
source: clock
clock_format: HH:mm:ss
clock_tick_interval: 1000
segments_mode: auto
```

## Animation

The default intermediate sequence is **Random**, with a total cycle duration of **1 second** and **8 random intermediate flips**.

```yaml
animation: true
cycle_chars: true
cycle_mode: random
cycle_duration: "00:00:01:000"
cycle_count: 8
flip_duration: 460
flip_stagger: 25
```

- `cycle_mode: random` chooses intermediate values from the same content-type pool as the target.
- `cycle_mode: ordered` follows the relevant pool in its defined order.
- Letters cycle through letters, digits through digits, symbols through symbols and icons through the bundled icon library.
- Transitions between different content types flip directly to the target.
- `cycle_duration` is the total time for the intermediate sequence and final target on each flap.
- `cycle_count` controls the number of intermediate values in Random mode (0–40).
- `cycle_chars: false` performs a direct flip to the target.
- `flip_duration` limits the duration of an individual flap animation.
- `flip_stagger` offsets the animation of successive flap slots.

The cycle duration format is `HH:MM:SS:MS`, for example `00:00:02:500` for 2.5 seconds.

## Pagination

Pagination is optional and requires manual segment mode.

```yaml
type: custom:split-flap-card
source: entity
entity: input_text.split_flap_message
segments_mode: manual
segments: 12
overflow_mode: paginate
page_wrap: word
page_interval: 4000
page_loop: true
```

- `overflow_mode: truncate` clips content to the configured segment count.
- `overflow_mode: paginate` divides longer content into pages.
- `page_wrap: word` keeps words together where possible and hyphenates long words.
- `page_wrap: char` splits content into fixed character chunks.
- `page_interval` sets the pause between pages in milliseconds.
- `page_loop` controls whether paging returns to the first page.

## Main configuration options

| Option | Type | Default | Description |
|---|---|---|---|
| `source` | string | inferred | `text`, `entity` or `clock` |
| `data_type` | string | `text` | `text`, `char` or `icon` |
| `text` | string | `SPLIT-FLAP` | Static text input |
| `icon` | string | `mdi:train` | Bundled icon key when `data_type: icon` |
| `entity` | string | — | Home Assistant entity ID |
| `attribute` | string | — | Optional entity attribute |
| `clock_format` | string | `HH:mm:ss` | Browser clock format |
| `clock_tick_interval` | number | `1000` | Clock update interval in milliseconds |
| `segments_mode` | string | `auto` | `auto` or `manual` |
| `segments` | number | `16` | Number of flap slots in manual mode |
| `overflow_mode` | string | `truncate` | `truncate` or `paginate` |
| `page_wrap` | string | `word` | `word` or `char` |
| `page_interval` | number | `3500` | Page interval in milliseconds |
| `page_loop` | boolean | `true` | Loop pages when the last page is reached |
| `animation` | boolean | `true` | Enable flap animation |
| `initial_animation` | boolean | `true` | Animate the first display render |
| `cycle_chars` | boolean | `true` | Enable intermediate flap values |
| `cycle_mode` | string | `random` | `random` or `ordered` |
| `cycle_duration` | string | `00:00:01:000` | Total intermediate cycle time (`HH:MM:SS:MS`, 100 ms–60 s) |
| `cycle_count` | number | `8` | Random intermediate values (0–40) |
| `flip_duration` | number | `460` | Maximum individual flap duration in milliseconds |
| `flip_stagger` | number | `25` | Delay between flap slots in milliseconds |
| `language` | string | `sv` | Language hint |
| `charset` | string | `sv` | Built-in or custom character set |
| `custom_charset` | string | — | User-defined character set |
| `text_transform` | string | `uppercase` | `uppercase`, `lowercase` or `none` |
| `theme` | string | `mechanical_gold` | Built-in visual theme |
| `frame_style` | string | `classic` | `none`, `classic` or `heavy` |
| `decorative_screws` | boolean | `true` | Show decorative frame screws |
| `display_depth` | string | `raised` | `flat`, `raised` or `recessed` |

The visual editor also exposes typography, alignment, frame, segment dimensions, colors and advanced styling.

## Community library

Share and reuse looks through the [Split-Flap Card Library](https://ph13t0n.github.io/split-flap-card-library/). In the card editor, open **Library** to copy your look, apply someone else's, or save looks in your browser. Only colours and animation are shared, never your text or entities.

## Themes

Built-in themes include:

- `mechanical_gold`
- `kiosk_gold`
- `classic_airport`
- `arlanda_express`
- `terminal_amber`
- `monochrome`
- `home_assistant_blue`
- `sweden_delight` / Nordic Wayfinding
- `terminal_blue_orange`
- `gate_orange`

## Documentation

- [Configuration](./docs/configuration.md)
- [Charsets](./docs/charsets.md)
- [Icon library](./docs/icon-tokens.md)
- [Visual editor manual](./docs/UI_EDITOR_MANUAL.md)
- [Visual editor reference](./docs/visual-editor-reference.md)
- [Installation](./docs/installation.md)
- [Troubleshooting](./docs/troubleshooting.md)
- [Changelog](./CHANGELOG.md)
- [Third-party notices and icon attribution](./docs/credits.md)

## Feedback

If you like the card, a ⭐ on GitHub helps others find it. Bug reports and ideas are welcome in [Issues](https://github.com/ph13t0n/ha-split-flap-card/issues).

## Security and privacy

Split-Flap Card is a frontend-only Home Assistant dashboard card. The bundled icons are local assets. The card does not require credentials, make icon API calls, create Home Assistant entities or submit issue reports automatically.

Do not share screenshots or YAML containing private entity names, tokens, addresses or private URLs.

## License

The Split-Flap Card project is licensed under the MIT License. See [LICENSE](./LICENSE).

Selected Material Design Icons are bundled from `@mdi/svg` v7.4.47. See [third-party credits](./docs/credits.md) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for attribution and license information.
