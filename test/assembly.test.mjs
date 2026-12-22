import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { orbitAt, period, resumeAt, separationAt } from '../src/assembly/motion.mjs'

test('The brake model opens, holds, reverses and reassembles in one continuous take', () => {
  let last = 0
  let opened = false
  let dwell = 0
  for (let i = 0; i <= Math.round(period * 120); i++) {
    const time = i / 120
    const amount = separationAt(time)
    assert.ok(amount >= 0 && amount <= 1)
    assert.ok(Math.abs(last - amount) < 0.004)
    assert.ok(opened ? last >= amount : last <= amount)
    if (amount === 1) {
      opened = true
      dwell++
    }
    last = amount
  }
  assert.ok(dwell >= 2 * 120)
  assert.equal(last, 0)
  assert.deepEqual(orbitAt(0), orbitAt(period))
  assert.notEqual(orbitAt(4.5).yaw, orbitAt(6).yaw)
  for (const key of ['yaw', 'pitch']) {
    const step = 0.00001
    const left = orbitAt(period - step)[key]
    const right = orbitAt(step)[key]
    assert.ok(Math.abs(left + right) < 1e-9)
  }
})

test('Auto can resume from every slider position with no jump', () => {
  for (let i = 0; i <= 100; i++) {
    const position = i / 100
    const restored = separationAt(resumeAt(position))
    assert.ok(Math.abs(restored - position) < 1e-9)
  }
})

test('Component Performance links to an interactive scene with a local fallback', () => {
  const html = readFileSync(
    new URL('../site/solution/vehicle-engineering/index.html', import.meta.url),
    'utf8',
  )
  assert.match(html, /id="component-performance"/)
  assert.match(html, /data-walkthrough="assembly" data-scene="component-performance"/)
  assert.match(html, /Open Component Performance in full screen/)
  assert.match(html, /Drag to rotate/)
  assert.ok(readFileSync(new URL('../site/assets/walkthroughs/brake-poses.webp', import.meta.url)).length > 0)
})
