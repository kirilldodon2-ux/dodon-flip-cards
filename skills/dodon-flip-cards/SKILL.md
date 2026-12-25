---
name: dodon-flip-cards
description: Add or tune a physical two-sided web card for image faces such as a print, deck, flashcard or collectible. Use when both sides should behave like one object with thickness, lift and a moving contact shadow. Do not use for cards whose faces contain links, form controls or text the reader needs to select.
license: MIT
metadata:
  author: Kirill Dodon
  version: "1.2.1"
  homepage: https://kirilldodon2-ux.github.io/dodon-flip-cards/
---

# Flip Cards with a physical turn

Choose this pattern for two image faces. For a face with links, form controls, or text the reader needs to select, keep the toggle outside and render two semantic panels instead.

## Integrate

1. Inspect the host project first. If it already has a component, animation or styling architecture, adapt the motion into it instead of adding a parallel abstraction. For a plain page, copy [card-flip.js](card-flip.js) and [card-flip.css](card-flip.css) and follow [the minimal page](examples/minimal.html).
2. Keep every rule in [references/MOTION.md](references/MOTION.md). They define the physical feel; the code is one way to meet them.
3. Use a native `<button>` with a stable accessible name, such as "Flip card". Keep the images inside it decorative. If the artwork carries meaning, pass a `description` element linked with `aria-describedby`; the component writes the current side's `alt` into it.
4. Give both sides the same aspect ratio. Choose `--dcf-radius`, `--dcf-thickness` (a few pixels for card stock) and `--dcf-lift` for the object. The edge stops at the corner radius by default. The image is the card: the component removes padding from the button and margins from the image.
5. To synchronize a large viewer, read the side from `onChange` and call `setSide('front' | 'back')` to update without emitting a change. Any other value throws. Call `unmount()` on teardown and mount once per button.

## Verify

- Turn both ways with click, tap, Enter and Space. `aria-pressed` reports the reverse side and focus stays on the button.
- Pause the turn at 0, 25, 50, 75 and 100 % and check the invariants in MOTION.md: edge-on at 50 %, faces and edge on one axis, lift and shadow follow the arc, same footprint at rest.
- A second activation during a turn must not start another flight or fire `onChange` twice. Ignoring it is correct.
- Turn a card before its back has loaded: the turned card stays blank until the picture arrives and never shows the front again.
- With reduced motion, the side switches instantly and no flight is created.
- If you changed the component, run the [browser tests](https://github.com/kirilldodon2-ux/dodon-flip-cards/blob/main/tests/index.html) from the repository.
- Report which browser engines and physical devices you used.
