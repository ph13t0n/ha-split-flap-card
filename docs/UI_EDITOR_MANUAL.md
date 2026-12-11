# UI Editor Manual

This manual describes the Split-Flap Card visual editor and YAML options in **v0.2.0**.

## Content and pagination

Use **Source** to choose what the card displays:

- **Text** — fixed text from the card configuration.
- **Entity / Sensor** — an entity state or one of its attributes.
- **Clock** — a browser-side clock using the selected format.

Choose **Segments mode**:

- **Auto** — the number of segments follows the normalized output length.
- **Manual** — use a fixed number of segments.

Pagination is available in **Manual** mode:

- `overflow_mode: truncate` clips text at the segment count.
- `overflow_mode: paginate` cycles through pages when the text exceeds the segment count.
- `page_wrap: word` keeps words together where possible and hyphenates a word that is longer than the display.
- `page_wrap: char` splits the text into fixed character chunks.
- `page_interval` sets the pause between pages (500–60000 ms).
- `page_loop: true` returns to page one; `false` stops on the last page until the source text changes.

When the source text changes, pagination resets to page one and the page timer is restarted.

## Language and charset

Language presets:

- `en`
- `sv`
- `nordic`
- `western`

Charset presets:

- `en`
- `sv`
- `nordic`
- `western`
- `weather`
- `weather_sv`
- `extended`
- `custom`

Use `custom_charset` when you need strict control over the characters used by the mechanical cycle.

## Appearance

Choose a built-in theme in **Theme**:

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

The editor also exposes:

- Alignment.
- Text transform.
- Font preset and theme preview.
- Display frame: `none`, `classic` or `heavy`.
- Decorative screws (disabled when the frame is set to `none`).
- Split-flap depth: `flat`, `raised` or `recessed`.

When `frame_style: none` is selected, the outer card surface is transparent and has no padding, border or shadow. The segment rail remains visible.

## Motion and timing

The editor exposes:

- `animation` — enable or disable flap animation.
- `initial_animation` — animate the first render.
- `cycle_chars` — step through intermediate characters in the selected charset.
- `flip_duration` — flap animation duration, 120–2000 ms (default 460).
- `flip_stagger` — per-segment cascade delay from left to right, 0–250 ms (default 25).
- `step_interval` — delay between intermediate characters, 15–500 ms (default 55).

## Advanced styling

Advanced styling includes:

- `segment_width`
- `segment_height`
- `segment_gap`
- `segment_radius`
- `letter_spacing`
- `letter_vertical_offset`
- `font_family`
- `text_color`

The display shell height is calculated from `segment_height`, including the configured frame padding and border. Tile updates are applied in place where the segment structure remains unchanged.

## YAML examples

### Compact fixed-segment display

```yaml
type: custom:split-flap-card
source: entity
entity: input_text.split_flap_message
segments_mode: manual
segments: 14
segment_width: 15
segment_height: 28
font_size: 16
letter_vertical_offset: -2
```

### Word-aware pagination

```yaml
type: custom:split-flap-card
source: entity
entity: input_text.split_flap_message
segments_mode: manual
segments: 10
overflow_mode: paginate
page_wrap: word
page_interval: 4000
page_loop: true
flip_duration: 380
flip_stagger: 30
cycle_chars: true
step_interval: 45
```

### Character chunks

```yaml
type: custom:split-flap-card
source: text
text: "NÄSSJÖ CENTRAL"
segments_mode: manual
segments: 8
overflow_mode: paginate
page_wrap: char
page_interval: 3000
```

## Entity and attribute display

Entity state:

```yaml
source: entity
entity: input_text.split_flap_message
```

Entity attribute:

```yaml
source: entity
entity: weather.home
attribute: temperature
charset: weather_sv
```

If an entity is not found, the card displays `ENTITY NOT FOUND`.

## Clock display

```yaml
source: clock
clock_format: HH:mm:ss
clock_tick_interval: 1000
segments_mode: auto
```

Supported clock tokens:

- `HH`, `H` — 24-hour clock.
- `hh`, `h` — 12-hour clock.
- `mm` — minutes.
- `ss` — seconds.
- `A` — AM/PM.

## Support and diagnostics

The Support section shows local diagnostics such as card version, source, segment count, timing, theme, Home Assistant version and resource URL. The Report issue helper generates a text report locally; review it before opening GitHub.

## Accessibility and readability

- Use sufficient contrast between segment background and text.
- Keep enough segments for the expected content, or enable pagination in manual mode.
- Avoid very small font sizes on wall displays and tablets.
- Prefer reduced or disabled animation where motion is distracting.
