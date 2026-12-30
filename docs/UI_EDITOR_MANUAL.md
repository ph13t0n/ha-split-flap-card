# Visual Editor Manual

This manual describes the Split-Flap Card v1.0.0 visual editor.

## Content

Choose a source:

- **Text** — static text from the card configuration.
- **Entity / Sensor** — an entity state or one of its attributes.
- **Clock** — a browser-side clock using the selected format.

Choose a data type:

- **Text** — render the source as normal text.
- **Single character (char)** — display the first complete Unicode grapheme in one flap slot.
- **Pictogrammers icon** — display one selected local MDI SVG icon in one flap slot.

### Icon picker

When **Pictogrammers icon** is selected, the editor shows the bundled icon picker. It contains 43 monochrome icons grouped into:

- Transport
- Library
- Arrows
- Shapes
- Values

Select an icon tile to set the `icon` YAML value. The icon is rendered locally and inherits the card text color.

## Segments and pagination

Choose **Segments mode**:

- **Auto** — the number of slots follows the output length.
- **Manual** — use a fixed number of slots.

Pagination is available in Manual mode:

- `overflow_mode: truncate` clips content at the slot count.
- `overflow_mode: paginate` cycles through pages when content exceeds the slot count.
- `page_wrap: word` keeps words together where possible and hyphenates long words.
- `page_wrap: char` splits content into grapheme-based chunks.
- `page_interval` sets the pause between pages.
- `page_loop` controls whether paging returns to page one.

Character and icon data types use one flap slot.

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

Use `custom_charset` when you need strict control over the available characters and their ordered sequence.

## Appearance

The editor exposes:

- Built-in theme selection.
- Alignment and text transform.
- Font presets and theme preview.
- Display frame: `none`, `classic` or `heavy`.
- Decorative screws.
- Split-flap depth: `flat`, `raised` or `recessed`.

When `frame_style: none` is selected, the outer card surface is transparent. The segment rail remains visible.

## Motion

The Motion section exposes:

- **Animation** — enable or disable flap animation.
- **Initial animation** — animate the first render.
- **Cycle intermediate characters** — enable or disable intermediate values.
- **Intermediate sequence** — Random or Charset order.
- **Random intermediate flips** — number of intermediate values in Random mode (0–40).
- **Total cycle time** — total sequence time in `HH:MM:SS:MS` format.
- **Maximum flap duration** — maximum duration of an individual flap.
- **Segment cascade delay** — delay between successive slots.

Default behavior:

- Sequence: **Random**
- Total cycle time: **00:00:01:000**
- Random intermediate flips: **8**

Letter transitions use only letters from the selected charset. Digit transitions use 0–9. Symbol transitions use the selected symbol set. Icon transitions use the bundled icon library. Transitions between different content types are direct.

The configured total cycle time is distributed over the intermediate values and final target. A direct flip occurs when intermediate cycling is disabled or the content type cannot be cycled.

## Advanced styling

Advanced styling includes:

- Segment width and height.
- Segment gap and corner radius.
- Letter spacing and vertical offset.
- Font family.
- Text color.

## YAML examples

### Single character

```yaml
type: custom:split-flap-card
source: text
data_type: char
text: Å
```

### Icon

```yaml
type: custom:split-flap-card
source: text
data_type: icon
icon: mdi:train
theme: mechanical_gold
```

### Random animation

```yaml
type: custom:split-flap-card
source: text
text: CENTRAL
cycle_mode: random
cycle_duration: "00:00:01:000"
cycle_count: 8
```

### Ordered animation

```yaml
type: custom:split-flap-card
source: text
text: CENTRAL
cycle_mode: ordered
cycle_duration: "00:00:01:000"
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
```

## Preview status and support

The Preview status section summarizes the current source, data type, segment count, frame and depth.

The Support section shows local diagnostics and provides links to documentation and GitHub. The Report issue helper generates issue text locally; review it before opening GitHub. Suggest a feature opens the feature request form with only the card version filled in.

## Accessibility and readability

- Use sufficient contrast between flap background and text.
- Keep enough slots for the expected content, or enable pagination in Manual mode.
- Avoid very small font sizes on wall displays and tablets.
- Prefer reduced or disabled animation where motion is distracting.
- The icon picker uses labelled buttons and keyboard-accessible native controls.
