---
title: "Make gradient borders work with border-radius"
date: '2026-12-21'
short: '03'
category: cool-treats
status: LIVE
tags:
  - css
  - html
---

Paint a gradient with border-image and the corners stay square. Clipping the background to the border lets the gradient follow the curve of a round avatar.

<!-- excerpt -->

## How it works

Reserve the border on both photos so picking a pet never changes the space it takes up. The radio button comes right before its photo, so `input:checked + img` finds the selection.

Paint the gradient out to the edge with `border-box`. Then `background-clip: border-area` cuts it down to just the ring. The transparent border lets the gradient show through. The padding stays clear.

Keep `background-clip` after `background`. The shorthand resets the clip.

```html
<label>
  <input type="radio" name="pet" value="miso" checked>
  <img src="miso.jpg" alt="" width="160"> Miso
</label>
<label>
  <input type="radio" name="pet" value="scout">
  <img src="scout.jpg" alt="" width="160"> Scout
</label>
```

```css
input[name="pet"] + img {
  box-sizing: border-box;
  border: 12px solid transparent;
  border-radius: 50%;
  padding: 7px;
}

input[name="pet"]:checked + img {
  border-color: #ff637f;
}

@supports (background-clip: border-area) {
  input[name="pet"]:checked + img {
    border-color: transparent;
    background: linear-gradient(
      135deg, #ffcc33, #ff4e78 49%, #934cff
    ) border-box;
    background-clip: border-area;
  }
}
```

## Browser support

A solid pink ring marks the selection in browsers that skip the `@supports` block. If your photo is already a CSS background, preserve it as a separate layer so the gradient doesn’t replace it.

Firefox 162 · 2026-12-08 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip)
