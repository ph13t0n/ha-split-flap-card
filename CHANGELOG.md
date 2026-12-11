# Changelog

All notable changes to **Split-Flap Card** are documented here.

This project follows semantic versioning.

## v1.0.0 — Release candidate

The proposed first major stable release. This release candidate is submitted for review; the public v1.0.0 tag must not be created until the pull request is approved and the remaining release checks are complete.

### Added

- `data_type: char` for displaying one complete Unicode grapheme in a single flap slot.
- Grapheme-aware character handling using `Intl.Segmenter` where available.
- `data_type: icon` for displaying one selected icon in a single flap slot.
- A bundled library of 43 selected Material Design Icons from Pictogrammers.
- A visual icon picker grouped into Transport, Library, Arrows, Shapes and Values.
- Local inline SVG rendering with no runtime icon API or external dependency.
- `cycle_mode: random | ordered` for choosing intermediate flap values.
- Content-specific intermediate pools for letters, digits, symbols and icons.
- `cycle_duration` in `HH:MM:SS:MS` format to control total cycle time.
- `cycle_count` to configure the number of random intermediate values.
- Automated Node.js tests for grapheme handling, cycle pools, icon count and duration parsing.
- Third-party attribution and license notices for the bundled MDI assets.

### Changed

- Random cycling is the default.
- Default total cycle duration is `00:00:01:000`.
- Default random intermediate count is 8.
- Letter-to-letter transitions use only letters from the selected charset.
- Digit-to-digit transitions use only digits 0–9.
- Symbol-to-symbol transitions use only the selected symbol set.
- Icon-to-icon transitions use only the bundled MDI icon library.
- Transitions between different content types flip directly to the target.
- The total cycle duration is distributed across intermediate values and the final target.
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
