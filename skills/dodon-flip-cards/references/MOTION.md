# Motion invariants

These are the observable properties that make the turn read as one physical card. When you adapt the flip to another codebase, keep them even if the implementation looks different. A result that loses any of them is a generic `rotateY` flip, not this skill.

1. **One object.** Both printed faces and the edge are projected with the same camera (perspective, axis, origin). The back is the reverse of the same card, never a second panel fading in.
2. **Fixed footprint.** The resting card occupies the same rectangle before and after the turn. The button and its hit target never move; only a decorative, `aria-hidden` flight layer animates.
3. **Visible thickness.** The card has an edge as thick as the material (a few pixels for card stock). The edge is most visible around 90°, where it is the clearest cue that the card has depth. It ends where the corners start rounding, so it never sticks out past the radius.
4. **Swap at the half-turn.** The outgoing face hides and the incoming face shows exactly at 50 % of the turn, when the card is edge-on. No crossfade.
5. **Lift on an arc.** Lift is 0 at the start and end and peaks around the half-turn with an ease-in-out curve. Coarse-pointer devices use a lower lift; the rotation stays the same.
6. **Contact shadow.** The shadow stays under the card as a contact cue: during the lift it gets lighter, narrower along the turn axis and shifts slightly away. It returns to the resting shadow on settle.
7. **Cheap to composite.** Animate only `transform`, `translate` and `opacity`. Blur is fixed in CSS and never animated. One turn takes about 460 ms.
8. **Honest state.** The logical side changes once when the turn is accepted. A second activation during a turn does not start another flight or another state change; ignoring it until settle is correct. With reduced motion the side switches instantly and no flight is created.

## How to check

Pause the animation (DevTools Animations panel, or `getAnimations()` with `currentTime`) at 0, ~25 %, 50 %, ~75 % and 100 %:

- 50 %: the card is edge-on and only the edge is visible.
- 25 % / 75 %: the faces and the edge line up along one axis; the lift is near its peak; the shadow is narrower and lighter than at rest.
- 0 % / 100 %: no lift, resting shadow, the same rectangle as the resting image.
