# Changelog

All notable changes to **Split-Flap Card** are documented here.

This project follows semantic versioning.

## v1.0.4 — 2026-12-30

- Fixed: **Report issue** now opens the bug report form with the fields filled in.
- Fixed: reports no longer include the address of your Home Assistant.
- If the card cannot be drawn, it shows the reason and its version instead of an empty space.
- New: **Suggest a feature** in the editor opens the feature request form.
- Removed an outdated version text in the editor.

## v1.0.3 — 2026-12-27

- Fixed: icons (`data_type: icon`) were shifted and clipped on the flaps.
- Replaced the damaged `icon.png`.
- README: teaser for Flap Studio.

## v1.0.2 — 2026-12-26

No functional changes to the card.

- New animated demo and usage mockups in the README.
- Fixed the clipped logo.
- Updated installation steps for the Home Assistant Marketplace.

---

## v1.0.1 — 2026-12-26

Maintenance release. No functional changes to the card.

### Changed

- Removed duplicate HACS validation workflows.
- Build check now verifies that the root, `src` and `dist` runtime files are identical.
- Added a CI guide and instructions for AI agents.

---

## v1.0.0 — 2026-12-11

The first major stable release.

Version 1.0.0 substantially expands the split-flap animation and presentation model. The headline improvements are **precise control over the flap cycle**, **choice of intermediate character traversal**, and **native icon content**.

### Highlights

#### 1. Configurable split-flap cycle timer

- `cycle_duration` sets the total time for the complete transition, in `HH:MM:SS:MS` format.
- `cycle_count` controls how many random intermediate values appear before the final target.
- The configured duration is distributed across the intermediate sequence and final target.
- Defaults: one-second total duration (`00:00:01:000`) and 8 random intermediate values.

This gives the animation timing and density explicit, independent controls instead of relying on a fixed step interval.

#### 2. Random or ordered flap cycling

- `cycle_mode: random | ordered` selects how intermediate flap values are traversed.
- Random mode provides varied, mechanical-style cycling.
- Ordered mode follows the selected character set in sequence.
- Separate pools keep letters, digits, symbols and icons within their matching content type.
- Switching between different content types flips directly to the target.

#### 3. Integrated Material Design Icons

- `data_type: icon` makes an icon a first-class display content type, occupying one flap slot.
- 43 selected Pictogrammers Material Design Icons are bundled locally.
- The visual editor includes an icon picker grouped into Transport, Library, Arrows, Shapes and Values.
- Monochrome SVG icons use the card text color.
- Icons render locally, with no runtime icon API or external dependency.

### Additional additions

- `data_type: char` for displaying one complete Unicode grapheme in a single flap slot.
- Grapheme-aware character handling using `Intl.Segmenter` where available.
- Automated Node.js tests for grapheme handling, cycle pools, icon count and duration parsing.
- Third-party attribution and license notices for the bundled MDI assets.

### Changed

- Random cycling is the default.
- Letter-to-letter transitions use only letters from the selected charset.
- Digit-to-digit transitions use only digits 0–9.
- Symbol-to-symbol transitions use only the selected symbol set.
- Icon-to-icon transitions use only the bundled MDI icon library.
- The root runtime, `src` source and `dist` distribution are synchronized.
- Package and runtime version metadata are updated to `1.0.0`.
- Public release documentation is updated for v1.0.0.

### Compatibility

- Existing `source`, text, entity, clock, theme, charset, frame and pagination configurations remain supported.
- `data_type` is additive and defaults to `text`.
- Existing `step_interval` values remain accepted as legacy configuration data; `cycle_duration` now controls the full intermediate sequence.
- Existing HACS resource path and `custom:split-flap-card` type remain unchanged.

### Verification status

- Automated JavaScript syntax check: passed in GitHub Actions for the synchronized v1.0.0 runtime files.
- Automated runtime tests: passed in GitHub Actions.
- HACS validation: passed in GitHub Actions for the release-candidate branch and PR.
- Home Assistant visual and functional testing: requires release-candidate review.
- CodeQL JavaScript and Actions analysis: completed successfully on PR #13 after replacing dynamic tile HTML insertion with DOM construction and property-based text updates.

---

## v0.2.0

Feature release adding automatic pagination, configurable split-flap timing and stable in-place display updates.

### Added

- `overflow_mode: truncate | paginate` for fixed-segment displays.
- Word-aware pagination with hyphenation of words longer than the display.
- Character-chunk pagination through `page_wrap: char`.
- Configurable page interval and page-loop behavior.
- Configurable flap duration, left-to-right cascade delay and character-cycle step interval.
- Visual editor controls for pagination and animation timing.
- Fixed-height display shell based on `segment_height`.
- In-place tile updates for entity changes, clock ticks and page changes.

### Changed

- The display shell is rebuilt only when its structure or visual configuration requires it.
- Pagination restarts from page one when the source text changes.
- The visual editor and diagnostics report the runtime version.

### Fixed

- Frameless mode removes the outer card background, padding, border and shadow.
- Frameless mode remains transparent with every `display_depth` setting.
- The shell border is included correctly in the locked-height calculation.

### Notes

- Existing YAML configurations remain compatible; pagination is opt-in.
- Pagination is available with `segments_mode: manual`.
- Refresh the Home Assistant dashboard after updating.
- Clear browser or companion-app cache if the previous JavaScript remains loaded.
- The HACS resource path and `custom:split-flap-card` type remain unchanged.

---

## v0.1.0

First stable public release of **Split-Flap Card** for Home Assistant / HACS.

This release stabilized the beta runtime with reliable HACS installation, a visual editor, built-in themes, support diagnostics and the mechanical display experience.

### Added

- Stable `custom:split-flap-card` runtime for Home Assistant dashboards.
- Visual editor with grouped sections.
- Static text, entity state, entity attribute and browser clock sources.
- Automatic and manual segment modes.
- Built-in themes and font presets.
- Swedish, Nordic, Western, weather, extended and custom charset options.
- Display frame, decorative screw and split-flap depth controls.
- Local support diagnostics and issue report helper.

### Changed

- Promoted the validated beta runtime to stable `0.1.0`.
- Updated runtime and package version metadata to `0.1.0`.

### Fixed

- Refined theme labeling and Nordic Wayfinding theme separation.
- Improved upper-flap motion timing.
- Improved default text restoration when switching back to Text source.
- Improved visual separation between card background, frame and split-flap segments.
