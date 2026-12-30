---
title: "Open an accordion with a link in plain HTML"
date: '2026-12-30'
short: '07'
category: cool-treats
status: LIVE
tags:
  - html
---

Send someone straight to the return policy, even when the answer starts inside a closed accordion. The trick is where you put the ID.

<!-- excerpt -->

## How it works

Link to `#returns` and put `id="returns"` on the answer inside `<details>`. To show that paragraph the browser opens the panel around it. Put the ID on the visible summary or the panel itself and the browser can reach the target while the answer stays hidden.

The link reveals the answer. Following it again keeps the answer open. Use `<summary>` to toggle it.

The two panels share `name="help"`, so opening Returns closes Shipping. Leave the name off if you want people to read both answers at once.

```html
<nav aria-label="Product help">
  <a href="#shipping">Shipping</a>
  <a href="#returns">Returns</a>
</nav>

<details name="help" open>
  <summary>Shipping</summary>
  <p id="shipping">Ships in 2 days.</p>
</details>

<details name="help">
  <summary>Returns</summary>
  <p id="returns">You have 30 days.</p>
</details>
```

## Browser support

Keep the summaries usable so people can open each panel manually. The target has to exist in the document before the link can find it. If you fetch the answer on demand, keep the code that loads it.

[Safari 26.2](https://developer.apple.com/documentation/safari-release-notes/safari-26_2-release-notes) · 2025-12-12 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)
