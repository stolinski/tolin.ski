---
title: "Animate a product photo between pages with CSS"
date: '2026-12-17'
short: '01'
category: cool-treats
status: LIVE
tags:
  - css
  - html
  - animation
---

Click a thumbnail and it grows into the product photo. Hit Back and it shrinks into place. Both pages need to agree on which photo is moving.

<!-- excerpt -->

## How it works

Load the same stylesheet on the listing and the product page. Both documents need to share an origin and opt in with `@view-transition`. That gets you a page crossfade.

To move the photo, give the thumbnail and its larger version the same `view-transition-name`. Here the `data-photo` value identifies the product so the CSS can pair up the images.

Each name gets one rendered element per page. If the basketball also shows up under “You might also like”, leave that copy unnamed. Duplicate names can skip the whole transition.

```html
<!-- index.html -->
<link rel="stylesheet" href="motion.css">
<a href="ball.html">
  <img data-photo="syntax-basketball" src="ball.jpg"
    width="160" alt="Syntax basketball">
</a>
```

```html
<!-- ball.html -->
<link rel="stylesheet" href="motion.css">
<img data-photo="syntax-basketball" src="ball.jpg"
  width="360" alt="Syntax basketball">
```

```css
/* motion.css */
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }

  img[data-photo="syntax-basketball"] {
    view-transition-name: ball;
  }
}
```

## Browser support

The links still work with reduced motion or without view transitions. If a client-side router handles the click, the browser never loads a second document. Check the router’s transition support first.

Firefox 162 · 2026-12-08 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition)
