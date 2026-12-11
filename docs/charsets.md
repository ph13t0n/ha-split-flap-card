# Character Sets and Unicode Characters

Split-Flap Card uses a character set to determine which letters and symbols are available for ordered or random intermediate flap sequences.

The card treats displayed text as Unicode grapheme clusters rather than assuming that every visible character is exactly one Unicode code point.

## Built-in character sets

| Charset | Description |
|---|---|
| `en` | English letters, digits and common punctuation |
| `sv` | English plus Swedish Å, Ä and Ö |
| `nordic` | Swedish plus Æ and Ø |
| `western` | Western European characters |
| `weather` | English letters, digits and weather symbols |
| `weather_sv` | Swedish letters, digits and weather symbols |
| `extended` | Extended Latin characters and symbols |
| `custom` | User-defined character sequence |

## Custom character set

The order of characters in a custom charset is the order used by **Charset order** animation.

```yaml
charset: custom
custom_charset: " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ:-.,°"
```

Use the smallest character set that supports the content. The animation uses separate pools for letters, digits and symbols, so a letter-to-letter transition does not cycle through numbers or punctuation.

## Unicode grapheme handling

A visible character can contain multiple code points. For example, an accented letter may be represented as a base letter followed by a combining mark.

The card uses `Intl.Segmenter` with grapheme granularity where available. This ensures that:

- Combined accents remain one displayed character.
- Joined emoji sequences remain one displayed character in supported browsers.
- Character-based pagination does not split a grapheme cluster.
- `data_type: char` displays one complete grapheme in one flap slot.

Example:

```yaml
type: custom:split-flap-card
source: text
data_type: char
text: "é"
```

## Cycling pools

- Letters use the letter entries in the selected charset.
- Digits use the fixed sequence `0–9`.
- Punctuation and symbols use the symbol entries in the selected charset.
- MDI icons use the separate bundled icon library and never enter the text charset.

## Related documentation

- [Configuration](configuration.md)
- [Icon Library](icon-tokens.md)
- [Visual Editor Manual](UI_EDITOR_MANUAL.md)
