import assert from 'node:assert/strict'
import test from 'node:test'
import { histogram } from './tool.js'

test('the histogram includes every column and ignores transparent pixels', () => {
  const bytes = Uint8ClampedArray.from(Array.from({ length: 16 }, (_, index) =>
    index % 8 === 0 ? [0, 0, 255, 255] : index === 2 ? [255, 255, 255, 0] : [255, 0, 0, 255]).flat())
  const [red, green, blue] = histogram(bytes)
  assert.equal(red[63], 13)
  assert.equal(green[0], 15)
  assert.equal(blue[63], 2)
})
