# Flip Cards

![Flip Cards by Dodon Web Skills. A transparent card turns over a brushed metal card on concrete.](media/cover.png)

A physical half-turn for two-sided prints, flashcards, and collectibles. One native button handles click, tap, Enter, and Space. The card lifts, shows its edge, and settles back into the same footprint.

[Read the agent skill](SKILL.md) · [See the demo source](index.html) · [Watch the MP4](media/motion.mp4)

## Motion study

![Before and after on desktop and touch. The revised card keeps its edge and shadow as it turns.](media/motion.gif)

The component draws the two printable faces and the near edge with the same perspective. Touch uses a lower lift. Reduced motion switches sides immediately.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). The demo uses local assets and has no build step or runtime dependencies.

## Use it in your project

Copy `card-flip.js` and `card-flip.css`. Link the stylesheet and mount the component on a native button with one image. Give both sides the same aspect ratio and use a stable accessible name.

```html
<link rel="stylesheet" href="./card-flip.css">
<button id="print" type="button" aria-label="Show reverse side">
  <img src="./front.svg" alt="Front artwork" width="220" height="308">
</button>
<script type="module">
  import { mountCardFlip } from './card-flip.js';

  mountCardFlip({
    button: document.querySelector('#print'),
    front: { src: './front.svg', alt: 'Front artwork' },
    back: { src: './back.svg', alt: 'Reverse artwork' },
  });
</script>
```

| API | Behavior |
| --- | --- |
| `onChange(side)` | Fires once per accepted user turn with `'front'` or `'back'`. |
| `canFlip()` | Return `false` to block a turn during a parent transition. |
| `setSide(side)` | Switch immediately without firing `onChange`. |
| `unmount()` | Cancel a turn and remove the component's listeners and styles. |

Set `--dcf-radius`, `--dcf-thickness`, and `--dcf-lift` on the button to suit the object. Read `aria-pressed` for the current state. For a face containing links or form inputs, use two semantic panels and a separate toggle.

## For AI agents

Add the repository folder to a client that supports [Agent Skills](https://agentskills.io/specification), or give any coding agent [`SKILL.md`](SKILL.md) as its entry point. The skill links directly to the implementation and the runnable example.

## License

[MIT](LICENSE) for code and documentation. [Media and artwork](media/README.md) have separate terms.
