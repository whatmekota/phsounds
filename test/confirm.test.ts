import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { CONFIRM_AFTER_MS, CONFIRM_FOR_MS, TwoStep } from '../src/confirm'

describe('the second press before removing', () => {
  it('asks first, and goes on a later press', () => {
    const c = new TwoStep()
    assert.equal(c.press('slap', 1000), 'ask')
    assert.equal(c.press('slap', 1000 + CONFIRM_AFTER_MS), 'go')
    // Done: the next press asks again.
    assert.equal(c.press('slap', 1000 + CONFIRM_AFTER_MS + 2000), 'ask')
  })

  it('never goes on a double click, or a triple one', () => {
    const c = new TwoStep()
    assert.equal(c.press('slap', 1000), 'ask')
    assert.equal(c.press('slap', 1120), 'wait')
    assert.equal(c.press('slap', 1000 + CONFIRM_AFTER_MS - 1), 'wait')
    // The wait counts from the first press, so the real second press still works.
    assert.equal(c.press('slap', 1000 + CONFIRM_AFTER_MS + 400), 'go')
  })

  it('lapses, and keeps each thing apart', () => {
    const c = new TwoStep()
    assert.equal(c.press('slap', 0), 'ask')
    assert.equal(c.press('slap', CONFIRM_FOR_MS + 1), 'ask')
    assert.equal(c.press('moan', CONFIRM_FOR_MS + 2000), 'ask')
    // Asking about the moans dropped the question about the slaps.
    assert.equal(c.press('slap', CONFIRM_FOR_MS + 4000), 'ask')
    assert.equal(c.press('moan', CONFIRM_FOR_MS + 5000), 'ask')
  })
})
