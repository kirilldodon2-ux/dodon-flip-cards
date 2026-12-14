# Flip Cards

![Flip Cards by Dodon Web Skills. Three printed cards; the middle one is caught mid-turn, showing its edge.](media/cover.png)

A physical half-turn for two-sided prints, flashcards, and collectibles. One native button handles click, tap, Enter, and Space. The card lifts, shows its edge, and settles back into the same footprint.

**[Try the live demo](https://kirilldodon2-ux.github.io/dodon-flip-cards/)** · [Read the agent skill](SKILL.md) · [See the demo source](index.html) · [Watch the MP4](media/motion.mp4) · [The room of things ↗](https://dodon.one/)

## Motion study

![Before and after on desktop and touch. The revised card keeps its edge and shadow as it turns.](media/motion.gif)

The component draws the two printable faces and the near edge with the same perspective. Coarse-pointer devices use a lower lift. Reduced motion switches sides immediately.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/), or use the [live demo](https://kirilldodon2-ux.github.io/dodon-flip-cards/) and its [browser tests](https://kirilldodon2-ux.github.io/dodon-flip-cards/tests/). The demo uses local assets and has no build step or runtime dependencies.

## Use it in your project

Copy `card-flip.js` and `card-flip.css`. Link the stylesheet and mount the component on a native button with one image. Give both sides the same aspect ratio and use a stable accessible name.

```html
<link rel="stylesheet" href="./card-flip.css">
<button id="print" type="button" aria-label="Flip card" aria-describedby="print-side">
  <img src="./front.svg" alt="" width="220" height="308">
</button>
<span id="print-side" class="visually-hidden"></span>
<script type="module">
  import { mountCardFlip } from './card-flip.js';

  mountCardFlip({
    button: document.querySelector('#print'),
    description: document.querySelector('#print-side'),
    front: { src: './front.svg', alt: 'Front artwork' },
    back: { src: './back.svg', alt: 'Reverse artwork' },
  });
</script>
```

`visually-hidden` is your project's screen-reader-only utility class.

| API | Behavior |
| --- | --- |
| `onChange(side)` | Fires once per accepted user turn with `'front'` or `'back'`. |
| `canFlip()` | Return `false` to block a turn during a parent transition. |
| `description` | Optional element referenced by `aria-describedby`; receives the current side's `alt`. The image itself stays decorative. |
| `setSide(side)` | Switch immediately without firing `onChange`. Throws on anything but `'front'` or `'back'`. |
| `unmount()` | Cancel a turn and remove the component's listeners and styles. |

Set `--dcf-radius`, `--dcf-thickness`, and `--dcf-lift` on the button to suit the object. The edge stops at the corner radius. Mount once per button. A second activation during a turn is ignored. Read `aria-pressed` for the current state. For a face containing links or form inputs, use two semantic panels and a separate toggle.

## Motion rules and tests

[references/MOTION.md](references/MOTION.md) lists the eight observable properties that make the turn read as one physical card. Agents adapting the skill to another codebase must keep them.

With the local server running, open [localhost:8000/tests/](http://127.0.0.1:8000/tests/) to run the browser tests. They cover state, rapid reactivation, `setSide`, reduced motion and teardown. The page title reads `PASS` when all pass.

## Install and use with agents

From your project's root, install the pinned skill into Codex's project skills folder.

```sh
mkdir -p .agents/skills
git clone --branch v1.1.0 --depth 1 \
  https://github.com/kirilldodon2-ux/dodon-flip-cards.git \
  .agents/skills/dodon-flip-cards
```

If you downloaded the release ZIP, extract it into `.agents/skills` for a new installation.

```sh
mkdir -p .agents/skills
unzip -n dodon-flip-cards.zip -d .agents/skills
```

In Codex, invoke `$dodon-flip-cards`. For another Agent Skills client, place the whole skill folder in its configured skills directory. For an agent without skill discovery, point it to the local `SKILL.md` and keep its linked files alongside it.

> Use the Dodon Flip Cards skill to add a two-sided print card to this page. Reuse my project's artwork and styles. Verify click, tap, Enter, Space, and reduced motion.

## License

[MIT](LICENSE) for code and documentation. [Media and artwork](media/README.md) have separate terms.
