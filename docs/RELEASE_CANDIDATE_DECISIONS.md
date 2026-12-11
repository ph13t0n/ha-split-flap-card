# Release Candidate Decisions — Split-Flap Card v1.0.0

This document records the decisions approved for the v1.0.0 release candidate.

## Version and release channel

- Runtime and package version: `1.0.0`.
- Proposed Git tag: `v1.0.0`.
- All public repository and release documentation is written in English.
- The tag and public release must not be created until the release candidate is reviewed and approved.

## Runtime and distribution files

The following files must contain the same v1.0.0 runtime:

- `ha-split-flap-card.js` — HACS root runtime.
- `src/ha-split-flap-card.js` — source mirror.
- `dist/ha-split-flap-card.js` — distribution mirror.

## Data types

The card supports:

- `text` — normal text output.
- `char` — one complete Unicode grapheme in one flap slot.
- `icon` — one bundled MDI icon in one flap slot.

## Icon library

The first icon library contains exactly 43 selected Material Design Icons, grouped as:

- Transport — 10.
- Library — 10.
- Arrows — 6.
- Shapes — 9.
- Values — 8.

The icons are monochrome inline SVGs, inherit the card text color and remain separate from text charset handling. No external runtime requests are made.

## Animation behavior

- User-selectable modes: Random and Charset order.
- Default mode: Random.
- Default total cycle time: `00:00:01:000`.
- Default random intermediate count: 8.
- Letters, digits, symbols and icons use separate intermediate pools.
- The total cycle duration is distributed across the intermediate values and final target.
- `cycle_chars: false` disables intermediate values.

## Public visual material

Do not publish screenshots from earlier canary versions as final v1.0.0 release assets. Use only a Home Assistant-validated v1.0.0 rendering for final screenshots.

## Release gates

- Automated syntax checks pass for root, source and distribution files.
- Runtime tests pass.
- HACS validation passes.
- CodeQL/security findings are resolved or explicitly reviewed.
- Home Assistant functional and visual tests are completed.
- Documentation and third-party notices are complete.
