---
title: "Keep popovers on screen with CSS anchor positioning"
date: '2026-12-25'
short: '04'
category: cool-treats
status: LIVE
tags:
  - css
  - html
  - popover
---

The last menu in a list is a great place to lose the Download link. Give the browser a second place to open it when the menu runs out of room.

<!-- excerpt -->

## How it works

The button’s `popovertarget` points to the native popover’s `id`. The browser handles opening and dismissal, and the button becomes the popover’s implicit anchor. Use `position-anchor: auto` so `anchor()` can read the button’s edges.

Start below the button. The first two `inset` values put the top of the menu at the button’s bottom edge and line up their right edges. The last two clear the default offsets. Now `position-try: flip-block` can try the other side if the menu overflows.

Using `position: absolute` on a custom menu? Give the trigger an `anchor-name` and reference it with `position-anchor` on the menu. You still need a starting position, and a parent with `overflow: hidden` can still clip it.

```html
<button popovertarget="house" aria-label="House actions">•••</button>
<div id="house" popover>
  <a href="house.wav">Play clip</a>
  <a href="house.svg">Cover art</a>
  <a href="house.wav" download>Download</a>
</div>
```

```css
button[popovertarget="house"] {
  display: block;
  margin-left: auto;
}

#house {
  max-height: min(21rem, 65svh);
  overflow: auto;
}

#house a {
  display: block;
  padding: 1rem;
}

@supports (inset: anchor(bottom) anchor(right) auto auto)
  and (position-try: flip-block) {
  #house {
    margin: 8px 0;
    position-anchor: auto;
    inset: anchor(bottom) anchor(right) auto auto;
    position-try: flip-block;
  }
}
```

## Browser support

Without anchor support the native popover opens in its usual centered position. If neither side has room, limit the menu’s height and let people scroll to the last link.

Firefox 147 · 2026-01-13 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try)
