const STEP_MS = 1000 / 60;
const MAX_STEPS_PER_ADVANCE = 4;
const PULL_HOME = 0.13;
const PULL_FROM_NEIGHBOURS = 0.035;
const DAMPING = 0.88;
const STILL_BELOW = 0.1;
const MAX_SQUASH = 0.18;

export class LetterSprings {
  reducedMotion = false;
  #unspentMs = 0;

  constructor(count) {
    this.letters = Array.from({ length: count }, () => ({ x: 0, y: 0, vx: 0, vy: 0, held: false }));
  }

  get isMoving() {
    return this.letters.some(
      ({ x, y, vx, vy, held }) => held || x !== 0 || y !== 0 || vx !== 0 || vy !== 0,
    );
  }

  hop() {
    if (this.reducedMotion) return;
    this.letters.forEach((letter, i) => {
      letter.vy = -5 - i * 1.5;
    });
  }

  grab(index) {
    this.letters[index].held = true;
  }

  moveTo(index, x, y) {
    const letter = this.letters[index];
    if (letter.held) Object.assign(letter, { x, y });
  }

  release(index) {
    Object.assign(this.letters[index], { held: false, vx: 0, vy: 0 });
  }

  // Fixed-size steps keep the bounce the same speed on 60Hz and 120Hz screens.
  advance(elapsedMs) {
    this.#unspentMs = Math.min(this.#unspentMs + elapsedMs, STEP_MS * MAX_STEPS_PER_ADVANCE);
    while (this.#unspentMs >= STEP_MS - 0.001) {
      this.#unspentMs -= STEP_MS;
      this.#step();
    }
  }

  transformOf(index) {
    const { x, y, vy } = this.letters[index];
    if (x === 0 && y === 0 && vy === 0) return 'none';
    const squash = Math.max(-MAX_SQUASH, Math.min(MAX_SQUASH, vy * 0.008));
    return `translate(${x}px, ${y}px) rotate(${x * 0.08}deg) scale(${1 - squash}, ${1 + squash})`;
  }

  #step() {
    this.letters.forEach((letter, i) => {
      if (letter.held) return;
      if (this.reducedMotion) {
        Object.assign(letter, { x: 0, y: 0, vx: 0, vy: 0 });
        return;
      }
      const before = this.letters[i - 1];
      const after = this.letters[i + 1];
      const neighboursX = (before?.x ?? 0) + (after?.x ?? 0);
      const neighboursY = (before?.y ?? 0) + (after?.y ?? 0);
      letter.vx = (letter.vx - letter.x * PULL_HOME + neighboursX * PULL_FROM_NEIGHBOURS) * DAMPING;
      letter.vy = (letter.vy - letter.y * PULL_HOME + neighboursY * PULL_FROM_NEIGHBOURS) * DAMPING;
      letter.x += letter.vx;
      letter.y += letter.vy;
    });

    const settled = this.letters.every(
      ({ x, y, vx, vy, held }) =>
        !held && Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) < STILL_BELOW,
    );
    if (settled) {
      this.letters.forEach((letter) => Object.assign(letter, { x: 0, y: 0, vx: 0, vy: 0 }));
    }
  }
}
