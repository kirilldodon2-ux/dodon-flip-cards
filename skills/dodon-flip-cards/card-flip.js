// A tag of its own, so that rules a page has for `span` never reach the turning card.
function layer(className, tag = 'dcf-layer') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function face(side, className) {
  const node = layer('dcf-face ' + className);
  const picture = layer('dcf-picture', 'img');
  picture.src = side.src;
  picture.alt = '';
  picture.draggable = false;
  node.append(picture, layer('dcf-glint'));
  return node;
}

function animateCard(button, front, back, fromBack, finished) {
  const flight = layer('dcf-flight');
  flight.setAttribute('aria-hidden', 'true');
  const shadow = layer('dcf-shadow');
  const card = layer('dcf-object');
  const frontPlane = face(front, 'dcf-front');
  const backPlane = face(back, 'dcf-back');
  const edge = layer('dcf-edge');
  card.append(frontPlane, backPlane, edge);
  flight.append(shadow, card);
  button.append(flight);

  const start = fromBack ? 180 : 0;
  const halfThickness = 'calc(var(--dcf-thickness) / 2)';
  const camera = 'perspective(930px) translateZ(calc(var(--dcf-thickness) / -2)) ';
  const timing = { duration: 460, fill: 'both' };
  const arc = 'cubic-bezier(.45,0,.55,1)';
  const animate = (target, frames, options = {}) => target.animate(frames, { ...timing, ...options });

  // Project each surface with the same camera. This keeps the two faces and the
  // near edge aligned without relying on nested preserve-3d compositing.
  function turn(plane, orientation) {
    return animate(plane, [start, start + 180].map(angle => ({
      transform: camera + 'rotateY(' + angle + 'deg) ' + orientation,
    })), { easing: 'cubic-bezier(.34,0,.66,1)' });
  }

  function showHalf(plane, first) {
    return animate(plane, [
      { opacity: first ? 1 : 0, easing: 'steps(1, end)' },
      { opacity: first ? 0 : 1, offset: .5 },
      { opacity: first ? 0 : 1 },
    ]);
  }

  const animations = [
    turn(frontPlane, 'translateZ(' + halfThickness + ')'),
    turn(backPlane, 'rotateY(180deg) translateZ(' + halfThickness + ')'),
    turn(edge, fromBack ? 'translateX(50%) rotateY(90deg)' : 'translateX(-50%) rotateY(-90deg)'),
    showHalf(frontPlane, !fromBack),
    showHalf(backPlane, fromBack),
    animate(card, [
      { translate: '0 0', easing: arc },
      { translate: '0 calc(-1 * var(--dcf-lift))', easing: arc },
      { translate: '0 0' },
    ]),
    animate(shadow, [
      { opacity: .18, transform: 'translate(2px, 6px)', easing: arc },
      { opacity: .10, transform: 'translate(7px, 12px) scale(.38, .96)', easing: arc },
      { opacity: .18, transform: 'translate(2px, 6px)' },
    ]),
    ...Array.from(card.querySelectorAll('.dcf-glint'), glint => animate(glint, [
      { opacity: 0, transform: 'translateX(-48%)' },
      { opacity: .32, transform: 'translateX(0)' },
      { opacity: 0, transform: 'translateX(48%)' },
    ])),
  ];

  Promise.all(animations.map(animation => animation.finished)).then(finished, () => {});
  return () => {
    for (const animation of animations) animation.cancel();
    flight.remove();
  };
}

function assertSide(next) {
  if (next !== 'front' && next !== 'back') throw new TypeError('side must be "front" or "back"');
  return next;
}

/**
 * Mount once on a native button containing a single image. front/back share framing.
 * The image is decorative; pass `description` (an element referenced by the button's
 * aria-describedby) to expose the current side's alt text to assistive technology.
 * setSide selects a face immediately and never emits onChange.
 */
export function mountCardFlip({ button, image = button.querySelector('img'), front, back, description, onChange, canFlip }) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const originalPressed = button.getAttribute('aria-pressed');
  const originalAlt = image.getAttribute('alt');
  let side = 'front';
  let stop;
  let waiting = false;
  let held = [];
  button.classList.add('dcf-button');
  image.classList.add('dcf-resting');

  function settle() {
    if (!stop) return;
    stop();
    stop = null;
    waiting = false;
    // Show the image at once: read a style before the site's own transition may work again.
    image.classList.add('dcf-still');
    button.classList.remove('dcf-turning');
    void getComputedStyle(image).opacity;
    image.classList.remove('dcf-still');
  }

  // The turn is over, but the picture may still be loading. Until it is here, the image would show the other side.
  function land() {
    if (image.complete) return settle();
    const turn = stop;
    const show = () => { if (stop === turn) settle(); };
    waiting = true;
    image.addEventListener('load', show, { once: true });
    image.addEventListener('error', show, { once: true });
  }

  // srcset beats src, in a <picture> too: it leaves while the back is up and returns with the front.
  function holdSrcset(hold) {
    for (const [node, srcset] of held) node.setAttribute('srcset', srcset);
    held = hold ? [image, ...(image.closest('picture')?.querySelectorAll('source') ?? [])]
      .filter(node => node.hasAttribute('srcset')).map(node => [node, node.getAttribute('srcset')]) : [];
    for (const [node] of held) node.removeAttribute('srcset');
  }

  function render(next) {
    side = assertSide(next);
    holdSrcset(side === 'back');
    const art = side === 'back' ? back : front;
    image.src = art.src;
    image.alt = '';
    if (description) description.textContent = art.alt || '';
    button.setAttribute('aria-pressed', String(side === 'back'));
  }

  function flip() {
    if ((stop && !waiting) || canFlip?.() === false) return;
    settle();
    const fromBack = side === 'back';
    if (!motion.matches && typeof button.animate === 'function') {
      stop = animateCard(button, front, back, fromBack, land);
      button.classList.add('dcf-turning');
    }
    const next = fromBack ? 'front' : 'back';
    render(next);
    onChange?.(next);
  }

  function reduce() {
    if (motion.matches) settle();
  }

  button.addEventListener('click', flip);
  motion.addEventListener('change', reduce);
  // Decode the reverse while the front is available to interact with.
  const reverse = new Image();
  reverse.src = back.src;
  reverse.decode?.().catch(() => {});
  render('front');

  return {
    setSide(next) {
      assertSide(next);
      settle();
      render(next);
    },
    unmount() {
      settle();
      holdSrcset(false);
      button.removeEventListener('click', flip);
      motion.removeEventListener('change', reduce);
      button.classList.remove('dcf-button');
      image.classList.remove('dcf-resting');
      if (originalAlt !== null) image.setAttribute('alt', originalAlt);
      if (originalPressed === null) button.removeAttribute('aria-pressed');
      else button.setAttribute('aria-pressed', originalPressed);
    },
  };
}
