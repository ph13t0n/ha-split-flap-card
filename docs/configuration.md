# Configuration

This document describes the configuration supported by Split-Flap Card v1.0.0.

## Basic structure

```yaml
type: custom:split-flap-card
source: text
data_type: text
text: CENTRAL STATION
segments_mode: auto
theme: mechanical_gold
```

## Display source

The `source` option selects where the card gets its value:

| Value | Description |
|---|---|
| `text` | Static value from the card configuration |
| `entity` | Home Assistant entity state or selected attribute |
| `clock` | Browser-side clock |

Examples:

```yaml
source: text
text: CENTRAL STATION
```

```yaml
source: entity
entity: sensor.example_status
```

```yaml
source: entity
entity: weather.home
attribute: temperature
```

```yaml
source: clock
clock_format: HH:mm:ss
clock_tick_interval: 1000
```

## Data type

The `data_type` option controls what a flap slot represents.

| Value | Description |
|---|---|
| `text` | Displays the source as normal text |
| `char` | Displays only the first complete Unicode grapheme in one slot |
| `icon` | Displays one selected bundled MDI icon in one slot |

### Single-character mode

```yaml
type: custom:split-flap-card
source: text
data_type: char
text: Å
```

A grapheme may contain multiple Unicode code points. For example, a letter followed by a combining accent is treated as one displayed character. The same applies to joined emoji sequences in browsers that support `Intl.Segmenter`.

When `data_type: char` is selected, the card uses one flap slot regardless of the configured segment mode.

### Icon mode

```yaml
type: custom:split-flap-card
source: text
data_type: icon
icon: mdi:train
```

The `icon` value must match one of the 43 bundled icon keys. The visual editor provides a grouped visual picker. Icons are embedded as local monochrome SVG path data and inherit the card text color. No external icon service is used.

See [Icon Library](icon-tokens.md) for the complete selection.

## Segments and pagination

| Option | Values | Default |
|---|---|---|
| `segments_mode` | `auto`, `manual` | `auto` |
| `segments` | 1–160 | `16` |
| `overflow_mode` | `truncate`, `paginate` | `truncate` |
| `page_wrap` | `word`, `char` | `word` |
| `page_interval` | 500–60000 ms | `3500` |
| `page_loop` | boolean | `true` |

Pagination is available when `segments_mode: manual` is selected and the content is longer than the configured slot count.

- `word` keeps words together where possible and hyphenates long words.
- `char` divides the text into fixed grapheme-based chunks.
- `page_loop: true` returns to the first page after the last page.
- `page_loop: false` stops on the last page until the source changes.

## Animation

The default is random intermediate cycling with a one-second total cycle duration and eight intermediate values.

```yaml
animation: true
initial_animation: true
cycle_chars: true
cycle_mode: random
cycle_duration: "00:00:01:000"
cycle_count: 8
flip_duration: 460
flip_stagger: 25
```

| Option | Type | Default | Description |
|---|---|---|---|
| `animation` | boolean | `true` | Enables flap animation |
| `initial_animation` | boolean | `true` | Animates the initial display |
| `cycle_chars` | boolean | `true` | Enables intermediate values before the target |
| `cycle_mode` | string | `random` | `random` or `ordered` |
| `cycle_duration` | string | `00:00:01:000` | Total time for the intermediate sequence and final target |
| `cycle_count` | number | `8` | Number of random intermediate values (0–40) |
| `flip_duration` | number | `460` | Maximum duration of an individual flap animation (120–2000 ms) |
| `flip_stagger` | number | `25` | Delay between successive flap slots (0–250 ms) |

The `cycle_duration` format is `HH:MM:SS:MS`:

- `00:00:01:000` — 1 second
- `00:00:02:500` — 2.5 seconds
- `00:00:00:750` — 750 milliseconds

The supported range is 100 milliseconds to 60 seconds. Invalid values fall back to the one-second default.

### Content-specific cycling pools

The intermediate sequence is selected from the same content type as the target:

- Letter to letter: letters from the selected charset.
- Digit to digit: digits 0–9.
- Symbol to symbol: punctuation and symbols from the selected charset.
- Icon to icon: the bundled 43-icon library.

In `ordered` mode, the sequence follows the relevant pool order. In `random` mode, the card chooses the configured number of intermediate values from that pool. The total cycle duration is distributed across the intermediate values and final target. Transitions between different content types are direct and do not mix pools.

Set `cycle_chars: false` for a direct flip without intermediate values.

## Character sets

| Value | Description |
|---|---|
| `en` | English letters, digits and common punctuation |
| `sv` | English plus Swedish Å, Ä and Ö |
| `nordic` | Swedish plus Æ and Ø |
| `western` | Western European letters |
| `weather` | English letters, digits and weather symbols |
| `weather_sv` | Swedish letters, digits and weather symbols |
| `extended` | Extended Latin characters and symbols |
| `custom` | User-defined sequence |

Custom example:

```yaml
charset: custom
custom_charset: " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ:-.,°"
```

The character set determines the available intermediate letter and symbol sequence. Digits use the fixed 0–9 sequence.

## Clock formats

Supported tokens:

| Token | Meaning |
|---|---|
| `HH` | Two-digit 24-hour hour |
| `H` | 24-hour hour without leading zero |
| `hh` | Two-digit 12-hour hour |
| `h` | 12-hour hour without leading zero |
| `mm` | Minutes |
| `ss` | Seconds |
| `A` | AM / PM |

Example:

```yaml
source: clock
clock_format: HH:mm:ss
clock_tick_interval: 1000
```

## Appearance and typography

Common appearance options:

| Option | Default | Description |
|---|---|---|
| `theme` | `mechanical_gold` | Built-in theme |
| `align` | `center` | `left`, `center` or `right` |
| `text_transform` | `uppercase` | `uppercase`, `lowercase` or `none` |
| `font_preset` | `theme_default` | Theme default, Mechanical, Transit, Clean, Mono or Custom |
| `font_family` | theme | CSS font-family |
| `font_size` | `60` | Font size in pixels |
| `font_weight` | theme | Font weight |
| `font_style` | `normal` | `normal` or `italic` |
| `letter_spacing` | `-1` | Letter spacing adjustment |
| `letter_vertical_offset` | `-9` | Vertical text offset |
| `text_color` | theme | Text and icon color |

Frame and segment options:

| Option | Default | Description |
|---|---|---|
| `frame_style` | `classic` | `none`, `classic` or `heavy` |
| `decorative_screws` | `true` | Decorative frame screws |
| `display_depth` | `raised` | `flat`, `raised` or `recessed` |
| `segment_width` | `48` | Slot width in pixels |
| `segment_height` | `78` | Slot height in pixels |
| `segment_gap` | `6` | Gap between slots in pixels |
| `segment_radius` | `7` | Slot corner radius |
| `segment_background` | theme | Segment background |
| `segment_background_top` | theme | Upper flap background |
| `segment_background_bottom` | theme | Lower flap background |
| `segment_separator_color` | theme | Horizontal split line |
| `segment_border_color` | theme | Segment border |
| `card_background` | `#030303` | Outer card background |
| `frame_background` | `#050505` | Display frame background |

## Themes

Built-in theme keys:

- `mechanical_gold`
- `kiosk_gold`
- `classic_airport`
- `arlanda_express`
- `terminal_amber`
- `monochrome`
- `home_assistant_blue`
- `sweden_delight`
- `terminal_blue_orange`
- `gate_orange`

## Backwards compatibility

Existing text, entity, clock, theme, charset, frame and pagination configurations remain supported. New `data_type`, icon and cycle options are additive. `step_interval` is only used with `flip_timing: mechanical`.

## Sound and timing

| Option | Type | Default | Description |
|---|---|---|---|
| `sound` | boolean | `false` | One clack per flap, generated in the browser |
| `sound_motor` | boolean | `false` | Motor hum while segments move |
| `sound_volume` | number | `60` | 0–100 |
| `sound_sync` | number | `0` | Delays the picture (0–400 ms) to match wireless headphones or speakers |
| `flip_timing` | string | `total` | `total`: all segments share `cycle_duration`. `mechanical`: same time per flap, each segment stops on its own |
| `step_interval` | number | `75` | Time per flap in mechanical timing (40–500 ms) |

Browsers play sound only after the page has been tapped once.
