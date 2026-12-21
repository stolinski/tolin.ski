---
title: This Component Could Have Been a Div
date: '2026-06-10'
tags:
  - html
  - css
  - react
category: posts
status: LIVE
---

Everything from my React Summit 2026 talk — every demo, live, as plain HTML and CSS.

<!-- excerpt -->

This is the written compendium of my React Summit 2026 talk, "This Component Could Have Been A Div." The deck itself is a React app rendered inside a three.js solar system (yes, really — the [source is on GitHub](https://github.com/stolinski/react-summit-talk-2026)), but every demo in it uses **only the platform**. No modal library, no gesture library, no positioning library, no carousel library.

The premise: a huge amount of what we install from npm is now a built-in browser feature. The talk tours those features from "shipped everywhere years ago" to "behind a flag in Chrome last month," and ends with why this matters more than ever now that agents write so much of our UI code.

Below is every demo, in talk order, rebuilt as **plain HTML and CSS** — each one runs live right here, with its complete source printed underneath. No React, no build step. The handful that include any JavaScript at all do so because the platform API itself is JavaScript — one line to open a dialog. Browser support is listed as it appeared on the slides; the newest ones only play in a browser that supports them, so check the support line if a demo looks inert.

## Table of Contents

## Stop 1: Native HTML

### A basic modal with `<dialog>`

**Chrome 37 · Safari 15.4 · Firefox 98**

This is the template for every "this could have been a div" demo. Click the button and a real native modal opens — focus trap, ESC-to-close, `::backdrop`, all free. The only JavaScript is one method call (elements with an `id` are reachable as globals, so it fits in the attribute).

$$ div-dialog

Two free bonuses in there: the `<form method="dialog">` closes the dialog on submit, no close handler. And in newer browsers you can drop even the one line of JS with invoker commands:

```html
<!-- zero JS at all — invoker commands (Chrome 135+) -->
<button commandfor="demoModal" command="show-modal">Open modal</button>
```

### A drawer that slides in… and back out

**Chrome 117 · Safari 17.4/17.5 · Firefox 129**

The exit is the kill shot. Sliding *in* was always easy; the reason people reach for `vaul` is that animating *out* used to need JavaScript — wait for the animation to finish, THEN remove it. Now it's a native `<dialog>` plus a CSS `translate` transition: `@starting-style` handles the enter, and `allow-discrete` on `display` and `overlay` keeps the dialog rendered and in the top layer long enough to play the slide-out. One line of JS to open it. Zero dependencies.

$$ div-drawer

Closing a `<dialog>` normally yanks it out instantly — `display: none` hits and the exit never plays. `allow-discrete` is what keeps it rendered and on top long enough to animate out. That's the exact part people install a library for.

## Stop 2: Scroll-snap UI

### A feed that snaps, post by post

**Chrome 69 · Safari 11 · Firefox 68**

The plainest possible scroll-snap: a vertical, Instagram-reel feed. Each post is one viewport tall and the feed snaps to it as you flick. Two CSS rules carry the entire gesture: the feed snaps on the y axis, and every post is a snap target. No carousel library, no JS, no state.

$$ div-reel

### A bottom sheet that snaps to size

**Chrome 69 · Safari 11 · Firefox 68**

The multi-detent bottom sheet people reach for `vaul` to get: it rests at three positions — peek, half, full — and drags smoothly between them with real momentum. The trick is that those rest positions are just CSS scroll-snap points, so the browser's native scrolling IS the gesture. No drag handler, no spring physics library, no open/half/full state in JS. Grab the sheet (or scroll on it) and let go.

The geometry falls out of one rule: **visible sheet height = deviceHeight − panelTop + scrollTop**. Pick the three heights you want to rest at — here, on a 360×460 device, that's 96px (peek), 250px (half), and 430px (full) — and everything else is derived: the panel offset is 460 − 96 = 364, the snap offsets land at 0 / 154 / 334, and the transparent "rungs" stacked above the panel (whose top edges are the snap points) get the gaps between them: 154px, 180px, 30px.

$$ div-sheet

Bonus detail in there: `scroll-timeline: --bs y` plus `timeline-scope: --bs` lets a *sibling* element (the dim layer) animate off the sheet's scroll position. The backdrop fades in as you drag the sheet up, with zero JavaScript.

### A row swiper with ZERO JavaScript

**Chrome 105 · Safari 16 · Firefox 110**

This is Graffiti's `.swipe` pattern. Each row is a horizontal scroll-snap container laid out `auto 1fr auto`, and the middle cell is sized `100cqw` — exactly the row's width — so the two action buttons sit just offscreen on either side. The browser's native horizontal scroll IS the swipe. The centered cell is the only snap point, so a released swipe always springs straight back to center. No drag handlers, no state, no spring physics, and nothing to reset between runs. Swipe a row sideways (two-finger trackpad gesture or touch).

$$ div-swipe

### The carousel builds its own controls

**Chrome 135 · not yet in Safari or Firefox**

A carousel whose dot markers and prev/next buttons are **generated by the browser** — zero JS, zero extra markup. `::scroll-button()` makes the arrows, `::scroll-marker` makes the dots, and `:target-current` highlights the active one. Look at how little HTML there is.

$$ div-carousel

## Stop 3: Scroll-driven CSS

### A cover-flow gallery that scrubs as you scroll

**Chrome 115 · Safari 26 · Firefox behind a flag**

Each card scales up and turns to face you as it passes center, then falls back as it leaves. The whole effect is `animation-timeline: view()` — every card animates off its own position in the scroller. No scroll listeners, no rAF, no library.

$$ div-scrub

### A header that knows it's stuck

**Chrome 133 · not yet in Safari or Firefox**

A sticky header that restyles itself the instant it sticks — pure CSS, via a `scroll-state()` container query. No IntersectionObserver, no scroll handler. The header is `position: sticky` and a `scroll-state` container; the moment it pins to the top, a container query restyles it.

$$ div-sticky

## Stop 4: CSS as a language

### Numbers that count themselves

**Chrome 85 · Safari 16.4 · Firefox 128**

A stat counting up from 0 to 1,000,000 with zero JavaScript. An `@property`-typed `<integer>` custom property is animated by keyframes; `counter()` prints it. No timer, no rAF. The entire markup is one empty div.

$$ div-counter

The magic: `@property` declares the custom property as a real `<integer>`, which makes it interpolable. Animate it with keyframes, pipe it through `counter-reset`, and print it with `content: counter()`.

### Every element knows its index

**Chrome 138 · Safari 26.2 · not yet in Firefox**

A bar chart where every bar's height, hue, and animation delay come from `sibling-index()`. No inline `style="--i"` anywhere — each element simply knows its own position among its siblings, so it staggers in on its own.

$$ div-siblings

## Stop 5: Overlays and menus

### A menu that flips to stay on screen

**Chrome 125 · Safari 18.4 · Firefox 147**

The job people install Floating UI / Popper.js / Tippy for: a menu anchored to a trigger that flips to the other side when it would run off-screen. The positioning is pure CSS — `anchor-name` + `position-anchor` tie the menu to the button, `position-area` puts it below, and `position-try-fallbacks` flips it above or to the side when there's no room.

Pair it with the `popover` attribute and `popovertarget`, and the *entire* menu — opening, closing, light dismiss, ESC, positioning, flipping — is zero JavaScript. In this demo the button is parked at the bottom of the frame on purpose: there's no room below it, so you can watch `position-try-fallbacks` flip the menu on top. The browser recomputes the side on its own; you never touch it.

$$ div-anchor

In the talk this demo had a draggable trigger so the room could watch the menu hop sides in real time as the button approached each edge. The flip needs nothing from you — the browser recomputes it every frame.

### Select lists no longer suck

**Chrome 135 · Safari Technology Preview (flag) · not yet in Firefox**

The styled dropdown everyone reaches for react-select / Radix Select / Headless UI Listbox to build: a trigger showing the picked option with an avatar, opening a popover of rich options. This is a **real native `<select>`** — keyboard, typeahead, form submission, and screen-reader semantics all free — opted into full styling with one declaration: `appearance: base-select` on the control AND its `::picker(select)` popover.

The custom trigger is a `<button>` holding a `<selectedcontent>` element, which the browser fills with a live clone of the chosen `<option>`'s markup. Rich markup inside `<option>` is now valid HTML under the customizable-select spec — that's the whole point. The option list is the picker popover; open state and the active row are plain CSS (`:open`, `option:checked`). Zero JS, zero dependency.

$$ div-select

Notice the picker is a real popover, so it gets `@starting-style` + `allow-discrete` open/close animation for free — the same trick as the drawer.

### An emoji reaction picker — still one native `<select>`

**Chrome 135 · Safari Technology Preview (flag) · not yet in Firefox**

This one is by [Una Kravets](https://una.im) — her ["Emoji Picker with fallback" pen](https://codepen.io/una/pen/RNaWYNK), which I used in the talk verbatim, with credit. The shock: this Facebook-style reaction bar is the **same native `<select>`** as the previous demo — the only trick is laying its picker out as a horizontal row of round emoji (`::picker(select) { flex-direction: row }`). And because she wraps the styling in `@supports (appearance: base-select)`, browsers without support just get a normal, working `<select>`.

Here's her pen, live — click the emoji (in a Chrome 135+ browser) and poke through the HTML/CSS tabs for the full source:

<iframe height="450" style="width: 100%;" scrolling="no" title="Emoji Picker with fallback by Una Kravets" src="https://codepen.io/una/embed/RNaWYNK?default-tab=css%2Cresult" loading="lazy" allowtransparency="true" allowfullscreen="true"></iframe>

The unique bit that turns a dropdown into a reaction bar is just this:

```css
/* the picker is a horizontal row of round */
/* emoji — a reaction bar, not a dropdown */
::picker(select) {
  flex-direction: row;
}

option {
  font-size: 1.8rem;
  border-radius: 50%;
  padding: 0.7rem;
  &::checkmark { display: none }
}
```

## Stop 6: Bleeding edge

These last two are behind flags, so no live embeds — the code is the demo.

### HTML that streams in, out of order

**Chrome 148 · experimental flag**

No fetch, no `innerHTML`, no hydration. [Declarative partial updates](https://developer.chrome.com/blog/declarative-partial-updates) let server HTML reserve slots up front and fill them whenever each chunk arrives — in any order — with zero JavaScript. The genuine syntax:

```html
<ul id="results">
  <?start name="results"> Loading… <?end>
</ul>

<!-- each chunk fills the slot the moment
     it arrives — in any order, no JS -->
<template for="results">
  <li>web.dev</li>
  <?marker name="results">
</template>
```

A `<?start name>…<?end>` placeholder holds the spot, and each `<template for="…">` chunk fills its marker whenever it arrives — the server just keeps writing chunks down the same response, in whatever order they finish. Slots stay in document order; content lands in the right one regardless of arrival order. In the talk this was the moment the room realized HTML itself is gaining the streaming/out-of-order rendering story frameworks have been building in userland.

### Draw live HTML into a canvas

**Chrome 148 · `drawElementImage` · experimental flag**

The finale's setup. For years, getting DOM into a canvas or WebGL meant a screenshot (html2canvas) or a separate CSS3D layer that can't composite with the scene. The new [html-in-canvas](https://github.com/WICG/html-in-canvas) API — `ctx.drawElementImage()` — rasterizes a **live, interactive** element straight into a 2D context. Real fonts, real inputs, real CSS.

The whole demo is plain HTML plus a few lines of vanilla JS (the API itself is a canvas method, so this is as JS-free as it gets). The element must be a child of a `<canvas layoutsubtree>` — it stays live and focusable; the canvas just mirrors its pixels. Type in the input and watch the canvas copy update:

```html
<canvas id="mirror" layoutsubtree width="1024" height="640">
  <!-- live, interactive — focusable, typeable -->
  <section id="card" class="card">
    <h2>This Component Could Have Been A Div</h2>
    <input value="Hello from the DOM" />
    <select>
      <option>Aurora</option>
      <option>Sentry</option>
      <option>Syntax</option>
      <option>Graffiti</option>
    </select>
  </section>
</canvas>

<script>
  const ctx = mirror.getContext('2d')

  function paint() {
    ctx.clearRect(0, 0, mirror.width, mirror.height)
    // the element stays live — this just rasterizes its current pixels
    ctx.drawElementImage(card, 0, 0, mirror.width, mirror.height)
    requestAnimationFrame(paint)
  }
  requestAnimationFrame(paint)
</script>
```

And since it lands in a canvas, it's one step from being a GPU texture:

```javascript
// it's a texture now — feed it to the GPU
material.map = new THREE.CanvasTexture(mirror)
```

Drawing DOM that looks like DOM is a parlor trick; the point is that once it's a texture, the whole GPU is yours. In the talk, this is how the deck's own title card became a particle field that dissolved into a galaxy — the slide was rendered with the very API it was demonstrating. (That particle scatter is three.js scenery, not platform — it lives in the repo at [`src/scene/DissolveCard.jsx`](https://github.com/stolinski/react-summit-talk-2026/blob/main/src/scene/DissolveCard.jsx) if you want it.)

The API ships in Chrome 148+ behind `chrome://flags/#canvas-draw-element` (origin trial 148–150), so feature-detect and degrade:

```javascript
/** True only when the real drawElementImage API is present (flag enabled). */
const HTML_IN_CANVAS_SUPPORTED =
    typeof CanvasRenderingContext2D !== "undefined" &&
    typeof CanvasRenderingContext2D.prototype.drawElementImage === "function";

/**
 * Rasterize a live element into a 2D context with the real API. `el` MUST be a
 * descendant of a `<canvas layoutsubtree>` (typically the very canvas we draw
 * into). Returns true on success; false if the API threw or is unavailable, so
 * callers can fall back without a black frame.
 */
function paintElement(ctx, el, w, h) {
    if (!HTML_IN_CANVAS_SUPPORTED || !el) return false;
    try {
        ctx.reset?.();
        ctx.clearRect(0, 0, w, h);
        // drawElementImage(element, dx, dy, dWidth, dHeight) — scale to fit.
        ctx.drawElementImage(el, 0, 0, w, h);
        return true;
    } catch {
        return false;
    }
}
```

### Proof it scales: Graffiti

The credibility payoff capping the tour: none of this is toys. [Graffiti](https://graffiti-ui.com/) is my platform-only component library — HTML and CSS, no JS framework required — built entirely on the techniques above. Drawers, swipes, sheets, menus, the lot. In the talk it was embedded live, full screen (an `<iframe>` dressed up as a desktop browser window), as the answer to "sure, but does this hold up for a whole real library?"

## The close: your agents can write this too

The reason this all matters more than ever: agents write a huge share of UI code now, and left to their average, they default to div soup plus a dependency. Your platform knowledge is the ceiling on what they ship.

### The same menu, two supply chains

Every import is a trust decision. The talk put two ways to get the exact same dropdown side by side. The usual way:

```text
$ npm i @floating-ui/react

@floating-ui/react
└─ @floating-ui/react-dom
   └─ @floating-ui/dom
      └─ @floating-ui/core
         └─ @floating-ui/utils
```

Five packages you didn't write — shipped to every user, forever yours to patch. Versus the platform:

```css
.menu {
  position-anchor: --btn;
  position-try-fallbacks: flip-block;
}
```

Zero packages. Zero kilobytes shipped. Audited by the browser vendors.

### The reason you installed it is gone

You pulled in the library because writing it yourself was the expensive part. It isn't anymore. The dependency stopped being a trade and became risk you kept for nothing.

And there's the other edge: point an agent at nothing and it installs. Left to its average, an agent reaches for the registry — and will confidently import a package that doesn't exist, a name attackers now register to catch the guess. The same tool that can delete dependencies will happily add a hostile one.

### You write its defaults

You can't approve what you can't recognize. The fix is the same as it's always been — know the platform — except now you can also write it down once and have it apply to everything your agents ship:

```text
# CLAUDE.md / .cursorrules

Prefer the platform over packages:
  <dialog>        over a modal library
  :has()          over state
  anchor + try    over Floating UI
  scroll timeline over scroll listeners

No new dependency without asking first.
```

## This component could have been a div

Now you're the one who decides it is. Every component you write becomes the next model's training data — ship the platform and you raise the floor for everyone.

The full deck — solar system, dissolving title card and all — is at [github.com/stolinski/react-summit-talk-2026](https://github.com/stolinski/react-summit-talk-2026).
