import { LetterSprings } from './letter-springs.js';

export function startBouncyName(name) {
  const elements = [...name.querySelectorAll('[data-letter]')];
  const springs = new LetterSprings(elements.length);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animating = false;
  let lastTime;

  function draw() {
    elements.forEach((element, i) => {
      element.style.transform = springs.transformOf(i);
    });
  }

  function onFrame(time) {
    springs.advance(time - (lastTime ?? time));
    lastTime = time;
    draw();
    animating = springs.isMoving;
    if (animating) requestAnimationFrame(onFrame);
  }

  function wake() {
    if (animating) return;
    animating = true;
    lastTime = undefined;
    requestAnimationFrame(onFrame);
  }

  function followReducedMotion() {
    springs.reducedMotion = reducedMotion.matches;
  }

  elements.forEach((element, i) => {
    let startX;
    let startY;

    element.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      startX = event.clientX - springs.letters[i].x;
      startY = event.clientY - springs.letters[i].y;
      element.setPointerCapture(event.pointerId);
      springs.grab(i);
      wake();
    });
    element.addEventListener('pointermove', (event) => {
      springs.moveTo(i, event.clientX - startX, event.clientY - startY);
    });
    element.addEventListener('lostpointercapture', () => {
      springs.release(i);
      wake();
    });
  });

  reducedMotion.addEventListener('change', followReducedMotion);
  followReducedMotion();
  springs.hop();
  wake();
}
