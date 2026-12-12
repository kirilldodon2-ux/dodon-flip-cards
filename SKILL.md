---
name: dodon-flip-cards
description: Add or tune a physical web flip for an image with two sides, such as a print, deck or collectible. Use when both sides should feel like one object with thickness, lift and a moving shadow.
license: MIT
---

# Flip Cards with a physical turn

Choose this pattern for two image faces. For a face with links, form controls, or text the reader needs to select, keep the toggle outside and render two semantic panels.

## Integrate

1. Copy [card-flip.js](card-flip.js) and [card-flip.css](card-flip.css). Follow the structure and module import in [index.html](index.html).
2. Give the button a stable accessible name and its image a stable aspect ratio. Provide similarly framed artwork and concise alt text for both sides.
3. Choose `--dcf-radius`, `--dcf-thickness`, and `--dcf-lift` for the object. Preserve one continuous turn with the two faces on the same axis. Do not animate blur. The coarse-pointer example reduces lift and keeps the rotation.
4. To synchronize a large viewer, read the side from `onChange` and use `setSide('front' | 'back')` to update the thumbnail without emitting a change event. Call `unmount()` on teardown.

## Verify

Turn front to back and back to front using click, touch, Enter and Space. Check the narrow profile at half-turn and verify that artwork and shadow stay aligned when both sides settle. Verify that focus stays on the button, the hit target stays fixed, and `aria-pressed` reports the reverse state. Check rapid reactivation and ensure reduced motion switches immediately. Report which engines and physical devices were used.
