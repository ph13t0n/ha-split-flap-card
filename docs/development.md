# Development

This document describes the development and validation workflow for Split-Flap Card.

## Runtime files

The release repository keeps these JavaScript files synchronized:

- `ha-split-flap-card.js` — HACS root runtime file.
- `src/ha-split-flap-card.js` — source mirror.
- `dist/ha-split-flap-card.js` — distribution mirror.

The card is self-contained and does not require an external runtime package for icon rendering.

## Requirements

- Node.js 22 or later.
- npm.

## Local checks

Run:

```bash
npm run check
npm test
```

The syntax check validates the root runtime, source mirror and distribution mirror. Runtime tests cover grapheme handling, content-specific cycle pools, icon count and cycle-duration parsing.

## Home Assistant validation

Before publishing a stable release, also test in Home Assistant:

- HACS installation and resource loading.
- Text, entity and clock sources.
- Text, char and icon data types.
- All five icon picker categories.
- Random and ordered cycling for letters, digits, symbols and icons.
- Cycle duration and intermediate count settings.
- Pagination and frameless mode.
- Desktop, tablet and narrow editor layouts.
- Browser console and Home Assistant logs.

## Release workflow

1. Create a dedicated release branch.
2. Update the runtime, source and distribution files together.
3. Update package version and public documentation.
4. Run syntax checks and runtime tests.
5. Run HACS and security checks.
6. Open a Pull Request against `main`.
7. Test the release candidate in Home Assistant.
8. Merge only after approval.
9. Create the `v1.0.0` tag and GitHub Release only after the PR is approved.

Do not publish a release tag from an unreviewed candidate branch.
