import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LetterSprings } from './letter-springs.js';

const FRAME = 1000 / 60;

function runUntilStill(springs, frame = FRAME) {
  let elapsed = 0;
  while (springs.isMoving && elapsed < 20000) {
    springs.advance(frame);
    elapsed += frame;
  }
  return elapsed;
}

test('letters start still and in place', () => {
  const springs = new LetterSprings(6);
  assert.equal(springs.isMoving, false);
  assert.equal(springs.transformOf(0), 'none');
});

test('a held letter follows the pointer', () => {
  const springs = new LetterSprings(6);
  springs.grab(2);
  springs.moveTo(2, 80, -40);
  springs.advance(FRAME);
  assert.equal(springs.letters[2].x, 80);
  assert.equal(springs.letters[2].y, -40);
  assert.equal(springs.isMoving, true);
});

test('a letter that is not held ignores the pointer', () => {
  const springs = new LetterSprings(6);
  springs.moveTo(2, 80, -40);
  assert.equal(springs.letters[2].x, 0);
});

test('pulling a letter tugs its neighbour the same way', () => {
  const springs = new LetterSprings(6);
  springs.grab(2);
  springs.moveTo(2, 100, 0);
  for (let i = 0; i < 10; i++) springs.advance(FRAME);
  assert.ok(springs.letters[1].x > 1);
  assert.ok(springs.letters[3].x > 1);
});

test('a released letter overshoots, then settles exactly in place', () => {
  const springs = new LetterSprings(6);
  springs.grab(0);
  springs.moveTo(0, 200, 0);
  springs.release(0);
  let furthestPast = 0;
  while (springs.isMoving) {
    springs.advance(FRAME);
    furthestPast = Math.min(furthestPast, springs.letters[0].x);
  }
  assert.ok(furthestPast < -5);
  assert.equal(springs.transformOf(0), 'none');
});

test('the bounce takes the same time on a 60Hz and a 120Hz screen', () => {
  const timeToSettle = (frame) => {
    const springs = new LetterSprings(6);
    springs.hop();
    return runUntilStill(springs, frame);
  };
  assert.ok(Math.abs(timeToSettle(1000 / 60) - timeToSettle(1000 / 120)) < 50);
});

test('coming back to a paused tab does not make the letters leap', () => {
  const springs = new LetterSprings(6);
  springs.hop();
  springs.advance(60000);
  assert.ok(springs.letters.every(({ y }) => Math.abs(y) < 100));
});

test('with reduced motion, a released letter goes straight back without bouncing', () => {
  const springs = new LetterSprings(6);
  springs.reducedMotion = true;
  springs.grab(1);
  springs.moveTo(1, 50, 50);
  springs.advance(FRAME);
  assert.equal(springs.letters[1].x, 50);
  springs.release(1);
  springs.advance(FRAME);
  assert.equal(springs.isMoving, false);
  assert.equal(springs.transformOf(1), 'none');
});

test('with reduced motion, the opening hop does nothing', () => {
  const springs = new LetterSprings(6);
  springs.reducedMotion = true;
  springs.hop();
  assert.equal(springs.isMoving, false);
});
