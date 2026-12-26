---
title: "Make a textarea grow as you type with CSS"
date: '2026-12-26'
short: '05'
category: cool-treats
status: LIVE
tags:
  - css
  - html
  - forms
---

A two-line notes field works fine until line three makes line one disappear. Let the field grow with the notes and put a cap on how much space it can take.

<!-- excerpt -->

## How it works

Give the textarea a width so the text wraps, and leave its height on `auto`. With `field-sizing: content` the browser sizes it as you type, paste or delete text.

Once content sizing kicks in, `rows` stops setting the preferred height. Use `min-height` to keep a little room when the field is empty.

One `lh` is the field’s line height. These notes get two lines to start, grow up to six, then scroll. Putting the padding on the surrounding paper leaves six full lines of writing space.

```html
<form>
  <label for="notes">Loop notes</label>
  <div class="paper">
    <textarea id="notes" name="notes" rows="2">Tight kick</textarea>
  </div>
  <button type="reset">Reset</button>
</form>
```

```css
.paper {
  padding: 0.875rem 1.125rem;
  border: 1px solid;
}

#notes {
  display: block;
  width: 100%;
  height: auto;
  padding: 0;
  border: 0;
  field-sizing: content;
  min-height: 2lh;
  max-height: 6lh;
  overflow: auto;
  resize: vertical;
}
```

## Browser support

Keep `rows="2"` for browsers without content sizing. Pick the limits for your layout. A chat box might need a tighter cap to keep the Send button in reach.

[Firefox 152](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/152#css) · 2026-06-16 · [Check support on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing)
