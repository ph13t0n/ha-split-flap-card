# Credits and Inspiration

Split-Flap Card is a custom-built Home Assistant Lovelace card inspired by the mechanical display concept used in railway stations, airports, transit hubs and information boards.

## Inspiration

The project draws on the general visual and mechanical concept of split-flap displays, sometimes also known as Solari-style displays.

Related references:

| Project / Resource | Notes |
|---|---|
| [SolariDisplay](https://github.com/spite/SolariDisplay) | Split-flap display with CSS and JavaScript |
| [react-split-flap-effect](https://github.com/jayKayEss/react-split-flap-effect) | React-based split-flap display component |
| [Flapper](https://github.com/jayKayEss/Flapper) | jQuery split-flap style number display |
| [FlipDown](https://github.com/PButcher/flipdown) | Countdown display with flip-style animation |
| [Split-flap display](https://en.wikipedia.org/wiki/Split-flap_display) | General background |

These are references and inspiration, not runtime dependencies.

## Third-party assets

### Material Design Icons

Split-Flap Card bundles 43 selected icon path assets from Material Design Icons, maintained by Pictogrammers.

- Project: https://pictogrammers.com/library/mdi/
- Source: https://github.com/Templarian/MaterialDesign-SVG
- Package: `@mdi/svg`
- Bundled package version: `7.4.47`
- Package license declaration: Apache-2.0
- Upstream license notice: Pictogrammers Free License

The upstream Pictogrammers license notes that icon assets may be distributed under Apache 2.0 or their respective licenses. Refer to the included upstream license notice and the upstream repository for asset-specific licensing information.

The selected path data is embedded in the Split-Flap Card JavaScript and rendered as monochrome inline SVG using `currentColor`. The SVG wrapper and rendering integration are part of Split-Flap Card; the original icon artwork remains the property of its respective copyright holders.

Split-Flap Card is an independent project and is not affiliated with or endorsed by Pictogrammers.

See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and the files in [LICENSES](../LICENSES/) for the included notices.
