# Flip Cards

![Flip Cards by Dodon Web Skills. Three printed cards; the middle one is caught mid-turn, showing its edge.](media/cover.png)

**A skill for Claude Code, Codex, Cursor, Antigravity, Copilot, Gemini CLI and other AI agents, and a plain web component without one.** A physical half-turn for two-sided prints, flashcards, and collectibles. One native button handles click, tap, Enter, and Space. The card lifts, shows its edge, and settles back into the same footprint.

**[Try the live demo](https://kirilldodon2-ux.github.io/dodon-flip-cards/)** · [Read the agent skill](skills/dodon-flip-cards/SKILL.md) · [See the demo source](index.html) · [Watch the MP4](media/motion.mp4) · [The room of things ↗](https://dodon.one/)

## Install

```sh
npx skills add kirilldodon2-ux/dodon-flip-cards
```

It needs Node 22 and asks which of your agents should get the skill. Then ask your agent:

> Add a two-sided print card to this page. Reuse my project's artwork and styles.

> Make our flashcards turn like real card stock, with a visible edge and a moving shadow.

<details>
<summary>Install without npx: Claude Code plugin, by hand, local models</summary>

**Claude Code plugin**

```
/plugin marketplace add kirilldodon2-ux/dodon-flip-cards
/plugin install dodon-flip-cards@dodon-flip-cards
```

**By hand.** Copy the [skills/dodon-flip-cards](skills/dodon-flip-cards) folder into your project:

| Agent | Where |
| --- | --- |
| Claude Code | `.claude/skills/dodon-flip-cards/` |
| Codex | `.agents/skills/dodon-flip-cards/` |
| Cursor | `.agents/skills/dodon-flip-cards/` or `.cursor/skills/dodon-flip-cards/` |
| Antigravity, GitHub Copilot, Gemini CLI, OpenCode, Windsurf | `.agents/skills/dodon-flip-cards/` |
| Claude app | add `dodon-flip-cards.zip` from the [latest release](https://github.com/kirilldodon2-ux/dodon-flip-cards/releases/latest) in the skills settings |
| Other agents with skills | the folder named in their documentation |
| Local models and anything else | anywhere, then say "Read dodon-flip-cards/SKILL.md and follow it" |

</details>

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

Copy [card-flip.js](skills/dodon-flip-cards/card-flip.js) and [card-flip.css](skills/dodon-flip-cards/card-flip.css), or start from the [minimal page](skills/dodon-flip-cards/examples/minimal.html). Link the stylesheet and mount the component on a native button with one image. Give both sides the same aspect ratio and use a stable accessible name.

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

Set `--dcf-radius`, `--dcf-thickness`, and `--dcf-lift` on the button to suit the object. The edge stops at the corner radius. The image is the card, so the component removes padding from the button and margins from the image. Images with `srcset` or inside `<picture>` work: `back.src` is shown while the back is up. Mount once per button. A second activation during a turn is ignored. Read `aria-pressed` for the current state. For a face containing links or form inputs, use two semantic panels and a separate toggle.

## Motion rules and tests

[MOTION.md](skills/dodon-flip-cards/references/MOTION.md) lists the eight observable properties that make the turn read as one physical card. Agents adapting the skill to another codebase must keep them.

With the local server running, open [localhost:8000/tests/](http://127.0.0.1:8000/tests/) to run the browser tests. They cover state, rapid reactivation, `setSide`, reduced motion, teardown, `srcset`, late pictures and page styles. The page title reads `PASS` when all pass.

## License

[MIT](LICENSE) for code and documentation. [Media and artwork](media/README.md) have separate terms.
