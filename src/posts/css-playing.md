---
title: "Highlight the track that’s playing with CSS"
date: '2026-12-22'
short: '02'
category: cool-treats
status: LIVE
tags:
  - css
  - html
  - audio
---

A list of identical play buttons gets confusing fast. CSS can light up the right row as soon as a track starts and clear it when the track ends.

<!-- excerpt -->

## How it works

The browser tracks playback for you. The `:playing` selector matches the `audio` or `video` element. Wrap it in `:has()` to style the row containing that player.

Try playing two clips at once. If both play, both rows match. A track can still match while muted or temporarily buffering.

```html
<ul>
  <li>
    Boom bap
    <audio controls aria-label="Boom bap" src="boom-bap.wav"></audio>
  </li>
  <li>
    House
    <audio controls aria-label="House" src="house.wav"></audio>
  </li>
</ul>
```

```css
li:has(audio:playing) {
  outline: 4px solid gold;
}
```

## Browser support

Native controls still work if the browser ignores the selector. If one player sits outside the list and swaps tracks, keep tracking the active row in your app. CSS can tell the player is running, but the row has no player inside it to match.

Chrome 158 · 2026-11-17 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:playing)
