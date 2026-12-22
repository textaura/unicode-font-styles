# Unicode Font Styles

A tiny, dependency-free JavaScript library that turns plain text into Unicode "font" styles such as **bold**, *italic*, 𝒸𝓊𝓇𝓈𝒾𝓋ℯ, 𝔤𝔬𝔱𝔥𝔦𝔠, 𝕕𝕠𝕦𝕓𝕝𝕖-𝕤𝕥𝕣𝕦𝕔𝕜, ⓑⓤⓑⓑⓛⓔ and more.

These are not real fonts. Each style is a block of Unicode letters, which is why the result can be copied and pasted into Instagram bios, TikTok captions, Discord names, game usernames and chats.

> **Want it without code?** Try the free online version at **[TextAura font generator](https://textaura.art/)**. It has 90+ styles, live preview and one-click copy.

## Quick start

```html
<script src="fancy-text.js"></script>
<script>
  FancyText.convert('Hello World', 'bold');    // 𝐇𝐞𝐥𝐥𝐨 𝐖𝐨𝐫𝐥𝐝
  FancyText.convert('Hello World', 'script');  // ℋℯ𝓁𝓁ℴ 𝒲ℴ𝓇𝓁𝒹
  FancyText.all('Hello');                      // every style at once
</script>
```

Node.js:

```js
const FancyText = require('./fancy-text.js');
console.log(FancyText.convert('TextAura', 'fraktur')); // 𝔗𝔢𝔵𝔱𝔄𝔲𝔯𝔞
```

## Available styles

| Style | Example | Online tool |
|---|---|---|
| `bold` | 𝐓𝐞𝐱𝐭𝐀𝐮𝐫𝐚 | [Bold text generator](https://textaura.art/bold-text-generator/) |
| `italic` | 𝑇𝑒𝑥𝑡𝐴𝑢𝑟𝑎 | [Italic text generator](https://textaura.art/italic-text-generator/) |
| `boldItalic` | 𝑻𝒆𝒙𝒕𝑨𝒖𝒓𝒂 | [Font styles](https://textaura.art/font-styles/) |
| `script` | 𝒯ℯ𝓍𝓉𝒜𝓊𝓇𝒶 | [Cursive text generator](https://textaura.art/cursive-text-generator/) |
| `boldScript` | 𝓣𝓮𝔁𝓽𝓐𝓾𝓻𝓪 | [Cursive text generator](https://textaura.art/cursive-text-generator/) |
| `fraktur` | 𝔗𝔢𝔵𝔱𝔄𝔲𝔯𝔞 | [Gothic text generator](https://textaura.art/gothic-text-generator/) |
| `boldFraktur` | 𝕿𝖊𝖝𝖙𝕬𝖚𝖗𝖆 | [Old English text](https://textaura.art/old-english-text-generator/) |
| `doubleStruck` | 𝕋𝕖𝕩𝕥𝔸𝕦𝕣𝕒 | [Double-struck text](https://textaura.art/double-struck-text-generator/) |
| `sans`, `sansBold`, `sansItalic`, `sansBoldItalic` | 𝗧𝗲𝘅𝘁𝗔𝘂𝗿𝗮 | [Stylish font generator](https://textaura.art/stylish-font-generator/) |
| `monospace` | 𝚃𝚎𝚡𝚝𝙰𝚞𝚛𝚊 | [Typewriter text](https://textaura.art/typewriter-text-generator/) |
| `circled` | ⓉⓔⓧⓣⒶⓤⓡⓐ | [Bubble text generator](https://textaura.art/bubble-text-generator/) |
| `fullwidth` | ＴｅｘｔＡｕｒａ | [Wide text generator](https://textaura.art/wide-text-generator/) |
| `strikethrough` | T̶e̶x̶t̶ | [Strikethrough text](https://textaura.art/strikethrough-text-generator/) |
| `underline` | T̲e̲x̲t̲ | [Underline text](https://textaura.art/underline-text-generator/) |
| `overline` | T̅e̅x̅t̅ | [Overline text](https://textaura.art/overline-text-generator/) |
| `slash` | T̸e̸x̸t̸ | [Text effects](https://textaura.art/text-effects/) |

## How it works

Unicode's *Mathematical Alphanumeric Symbols* block (U+1D400 to U+1D7FF) holds complete alphabets in bold, italic, script, fraktur, double-struck, sans-serif and monospace. Each letter sits at a fixed offset from the start of its alphabet, so converting `A` to bold `𝐀` is simple arithmetic.

A few letters were already encoded earlier in the *Letterlike Symbols* block (for example `ℎ`, `ℬ`, `ℭ`, `ℍ`), so those positions are reserved and the library swaps in the older characters. Effects like strikethrough and underline use *combining marks* placed after each character.

## Good to know

- **Accessibility.** Screen readers often read these characters badly or skip them. Keep important text plain.
- **Search.** Styled letters are different characters, so they are not matched by normal search.
- **Support.** Older devices may show boxes for some styles. Bold, italic and script have the widest support.
- **Limits.** Only A to Z, a to z and 0 to 9 change. Other characters pass through untouched.

## More free tools

- [Instagram font generator](https://textaura.art/instagram-font-generator/)
- [Discord font generator](https://textaura.art/discord-font-generator/)
- [Glitch text generator](https://textaura.art/glitch-text-generator/)
- [Small text generator](https://textaura.art/small-text-generator/)
- [Upside down text](https://textaura.art/upside-down-text-generator/)
- [Symbols to copy and paste](https://textaura.art/symbols/)

All of them live at [textaura.art](https://textaura.art/).

## License

MIT. Made by [TextAura](https://textaura.art/).
