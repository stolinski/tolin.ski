---
title: "Stagger a list with one CSS delay"
date: '2027-01-01'
short: '08'
category: cool-treats
status: LIVE
tags:
  - css
  - html
  - animation
---

Open a list and four things pop in at once. What if your eye could follow them down the page? With `sibling-index()`, one CSS rule gives each row a head start on the next.

<!-- excerpt -->

## How it works

Put the animation on each `li`. The native `details` element gets an `open` attribute when you expand it, so you get a fresh fade every time you open the list.

Here’s the little gotcha. `sibling-index()` starts at 1. Subtract 1 so Hats starts immediately. Multiply by `80ms` and you get delays of 0, 80, 160 and 240 milliseconds. Add a fifth row and it gets 320ms for free.

Put `animation-delay` after the `animation` shorthand or you’ll reset the delay. The `both` at the end of the shorthand keeps each row at the first keyframe while it waits. Otherwise you’ll see the row, watch it disappear and then see it fade in.

CSS counts sibling elements in document order. Remove Hats and the delay for Balls drops to zero. Hide Hats with `display: none` and Balls still waits 80ms. Keep the `summary` outside the list so only the rows count.

I’d try this on a short set of steps you reveal once. Search results that change on every keystroke? I want all of those right away.

```html
<details class="stock">
  <summary>In stock</summary>
  <ul role="list">
    <li>Hats <span>12</span></li>
    <li>Balls <span>8</span></li>
    <li>Tees <span>24</span></li>
    <li>Stickers <span>36</span></li>
  </ul>
</details>
```

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: no-preference) {
  .stock[open] > ul > li {
    animation: fade-in 200ms linear both;
    animation-delay: calc(
      (sibling-index() - 1) * 80ms);
  }
}
```

## Browser support

Chrome 138, Safari 26.2 and Firefox 154 shipped `sibling-index()`. Older browsers can ignore the delay and fade every row in together. With reduced motion enabled, the rows show up immediately. The native disclosure works with the keyboard either way.

[Firefox 154](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/154#css) · 2026-08-18 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-index)
