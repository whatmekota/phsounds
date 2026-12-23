/**
 * A second press before something is removed for good. The first press
 * asks; a press after that, but not at once, does it. A double click lands
 * both its clicks within the wait, so it only ever asks. The question
 * lapses after a while, and asking about one thing drops the others.
 */

/** A second press sooner than this after the first is part of the same click, ms: longer than a slow double click. */
export const CONFIRM_AFTER_MS = 800
/** How long the question stands, ms. */
export const CONFIRM_FOR_MS = 10_000

/** `ask`: say what a second press does. `wait`: too soon, still asking. `go`: do it. */
export type Press = 'ask' | 'wait' | 'go'

export class TwoStep {
  private key: string | null = null
  private at = 0

  press(key: string, now: number): Press {
    const since = now - this.at
    if (this.key !== key || !(since >= 0 && since <= CONFIRM_FOR_MS)) {
      this.key = key
      this.at = now
      return 'ask'
    }
    if (since < CONFIRM_AFTER_MS)
      return 'wait'
    this.key = null
    return 'go'
  }
}
