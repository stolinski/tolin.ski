---
title: "Show how far you’ve swiped with a CSS progress bar"
date: '2026-12-28'
short: '06'
category: cool-treats
status: LIVE
tags:
  - css
  - animation
  - scroll-snap
---

Swipe halfway through a gallery and the progress bar fills halfway. Drag back a little and the bar follows your finger.

<!-- excerpt -->

## How it works

Put the bar inside the horizontal scroller. `scroll(x)` reads the nearest scroll container’s horizontal position. A sticky rail stays in view while the covers slide past it.

The fill scales from zero to full width around its left edge. Swipe back and the same animation runs in reverse.

Order matters here. Write `animation-timeline` after `animation` because the shorthand resets the timeline. Get those two lines backwards and the bar loses its connection to the swipe.

```html
<section aria-label="Drum covers" tabindex="0">
  <ol>
    <li>Boom bap</li>
    <li>Jungle</li>
    <li>House</li>
  </ol>
  <div class="rail" aria-hidden="true"><div></div></div>
</section>
```

```css
section {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

ol {
  display: flex;
  list-style: none;
  padding: 0;
}

li {
  flex: 0 0 100%;
  scroll-snap-align: start;
}

.rail { display: none; }

@supports (animation-timeline: scroll(x)) {
  @media (prefers-reduced-motion: no-preference) {
    section:has(li + li) .rail {
      display: block;
      position: sticky;
      left: 0;
      height: 0.5rem;
      background: #414146;
    }

    .rail div {
      height: 100%;
      background: #c1ef65;
      transform-origin: left;
      animation: bar auto linear both;
      animation-timeline: scroll(x);
    }
  }
}

@keyframes bar {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
```

## Browser support

The gallery still scrolls with the bar hidden. Keep it hidden for reduced motion, a single cover or a browser without scroll timelines. Keep any script that announces the current slide or loads more results.

[Firefox 159](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159#css) · 2026-10-27 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/scroll)
