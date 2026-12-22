/**
 * fancy-text.js
 * Convert plain text into Unicode "font" styles (bold, italic, cursive, gothic and more).
 * No dependencies. Works in browsers and Node.js.
 *
 * Live demo with 90+ styles: https://textaura.art/
 * MIT License
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FancyText = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // [uppercase A, lowercase a, digit 0, exceptions for reserved code points]
  var STYLES = {
    bold:              [0x1D400, 0x1D41A, 0x1D7CE],
    italic:            [0x1D434, 0x1D44E, 0, { h: 'ℎ' }],
    boldItalic:        [0x1D468, 0x1D482, 0],
    script:            [0x1D49C, 0x1D4B6, 0, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }],
    boldScript:        [0x1D4D0, 0x1D4EA, 0],
    fraktur:           [0x1D504, 0x1D51E, 0, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }],
    boldFraktur:       [0x1D56C, 0x1D586, 0],
    doubleStruck:      [0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }],
    sans:              [0x1D5A0, 0x1D5BA, 0x1D7E2],
    sansBold:          [0x1D5D4, 0x1D5EE, 0x1D7EC],
    sansItalic:        [0x1D608, 0x1D622, 0],
    sansBoldItalic:    [0x1D63C, 0x1D656, 0],
    monospace:         [0x1D670, 0x1D68A, 0x1D7F6],
    circled:           [0x24B6, 0x24D0, 0, { '0': '⓪', '1': '①', '2': '②', '3': '③', '4': '④', '5': '⑤', '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨' }],
    fullwidth:         [0xFF21, 0xFF41, 0xFF10, { ' ': '　' }]
  };

  function convert(text, style) {
    var s = STYLES[style];
    if (!s) throw new Error('Unknown style: ' + style + '. Use FancyText.styles() to list them.');
    var ex = s[3] || {};
    var out = '';
    for (var ch of String(text)) {
      if (ex[ch]) { out += ex[ch]; continue; }
      var c = ch.codePointAt(0);
      if (c >= 65 && c <= 90 && s[0]) out += String.fromCodePoint(s[0] + c - 65);
      else if (c >= 97 && c <= 122 && s[1]) out += String.fromCodePoint(s[1] + c - 97);
      else if (c >= 48 && c <= 57 && s[2]) out += String.fromCodePoint(s[2] + c - 48);
      else out += ch;
    }
    return out;
  }

  // Combining-mark effects
  function combine(text, mark) {
    var out = '';
    for (var ch of String(text)) out += ch === ' ' ? ch : ch + mark;
    return out;
  }

  var EFFECTS = {
    strikethrough: function (t) { return combine(t, '\u0336'); },
    underline:     function (t) { return combine(t, '\u0332'); },
    overline:      function (t) { return combine(t, '\u0305'); },
    slash:         function (t) { return combine(t, '\u0338'); }
  };

  return {
    convert: function (text, style) {
      return EFFECTS[style] ? EFFECTS[style](text) : convert(text, style);
    },
    all: function (text) {
      var r = {};
      Object.keys(STYLES).concat(Object.keys(EFFECTS)).forEach(function (k) { r[k] = this.convert(text, k); }, this);
      return r;
    },
    styles: function () { return Object.keys(STYLES).concat(Object.keys(EFFECTS)); }
  };
});
