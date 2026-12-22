import { test } from 'node:test'
import assert from 'node:assert/strict'
import { driveAt, framing, journey } from '../src/motion/travel.mjs'

function close(a, b, tolerance = 1e-9) {
  assert.ok(Math.abs(a - b) < tolerance, `Expected ${b} within ${tolerance}, got ${a}`)
}
const camera = ['angle', 'pitch', 'distance', 'rise']
const light = ['gallery', 'coast', 'night']

test('Switches preserve position, lighting and camera velocity, even when interrupted', () => {
  for (const phone of [0, 0.53, 1]) {
    const view = journey()
    const step = 0.00001
    let current = 0
    view(0, current, phone)
    for (const [time, next] of [
      [3.23, 1],
      [3.47, 0],
      [3.85, 2],
      [5.03, 1],
      [5.11, 2],
      [13.41, 0],
      [15.8, 1],
      [19.99, 2],
      [43.04, 0],
    ]) {
      const first = view(time - step, current, phone)
      const before = view(time, current, phone)
      const after = view(time, next, phone)
      assert.deepEqual(after, before)
      const later = view(time + step, next, phone)
      for (const key of [...camera, ...light]) {
        close((before[key] - first[key]) / step, (later[key] - after[key]) / step, 0.00015)
      }
      current = next
    }
  }
})

test('Lighting remains balanced during rapid changes and always settles on the last selection', () => {
  const view = journey()
  const timeline = [0, 2, 1, 0, 1, 2, 1, 2, 0, 2, 1, 0, 1]
  let index = 0,
    time = 0
  for (let i = 0; i <= 900; i++) {
    time = i / 60
    if (i % 13 === 0 && timeline.length) index = timeline.shift()
    const frame = view(time, index)
    close(frame.gallery + frame.coast + frame.night, 1)
    for (const key of light) assert.ok(frame[key] >= -1e-10 && frame[key] <= 1 + 1e-10)
    for (const key of camera) assert.ok(Number.isFinite(frame[key]))
  }
  const last = view(time, index)
  assert.equal(last.coast, 1)
  assert.equal(last.rise, 0)
})

test('The three camera moves loop without a jump or a change of direction at the seam', () => {
  for (const index of [0, 1, 2]) {
    const view = journey(),
      h = 0.0001
    const initial = view(0, index)
    const before = view(20 - h, index),
      cycle = view(20, index),
      after = view(20 + h, index)
    for (const key of [...camera, ...light]) {
      close(initial[key], cycle[key])
      close((cycle[key] - before[key]) / h, (after[key] - cycle[key]) / h, 0.0001)
    }
  }
})

test('A paused slide change lights the new scene while holding the current camera until play', () => {
  const view = journey()
  const hold = view(4, 0)
  for (const cmd of [1, 2, 0, 2]) {
    const next = view(4, cmd, 0, { still: true })
    for (const key of camera) close(next[key], hold[key])
    close(next[light[cmd]], 1)
  }
  const start = view(4, 2)
  for (const key of camera) close(start[key], hold[key])
  const end = view(7, 2)
  close(end.night, 1)
  close(end.rise, 1)
})

test('Portrait and landscape stills crop vertically without zooming the vehicle', () => {
  for (const [source, ...targets] of [
    [960 / 2560, 390 / 827, 600 / 870, 740 / 1073],
    [1680 / 1350, 768 / 595, 1023 / 770],
    [2160 / 1382, 1440 / 768, 1920 / 948, 1690 / 650],
  ]) {
    const ref = framing(source)
    for (const aspect of targets) {
      const view = framing(aspect)
      close(
        Math.tan((view.aperture * Math.PI) / 360) * aspect,
        Math.tan((ref.aperture * Math.PI) / 360) * source,
      )
      for (const key of ['targetX', 'targetY', 'trackingSize', 'overheadSize']) close(view[key], ref[key])
    }
  }
})

test('Ultrawide views preserve the height and centering of the panoramic still', () => {
  const source = 4872 / 960
  const ref = framing(source)
  for (const aspect of [2.6, 3440 / 1100, 3840 / 948, 5120 / 1100]) {
    const view = framing(aspect)
    close(view.aperture, ref.aperture)
    close(view.targetY, ref.targetY)
    close((view.targetX - 0.5) * aspect, (ref.targetX - 0.5) * source)
    for (const key of ['trackingSize', 'overheadSize']) close(view[key] * aspect, ref[key] * source)
  }
})

test('The connected scan and wheel travel share an uninterrupted road clock', () => {
  const positions = []
  for (let i = 0; i <= 60 * 27; i++) {
    const time = i / 60
    const { speed, distance, scanX, packet } = driveAt(time)
    const next = driveAt(time + 1 / 60)
    close(speed, next.speed)
    close(next.distance - distance, speed / 60)
    close(driveAt(time + 13.5).scanX, scanX)
    assert.ok(Math.abs(next.scanX - scanX) < 0.019)
    assert.ok(packet >= 0 && packet < 1)
    close((1 + next.packet - packet) % 1, 1 / (60 * 3.2))
    positions.push(scanX)
  }
  // A partly scanned first frame resolves into silver before the return pass.
  assert.ok(Math.abs(positions[0]) < 0.3)
  assert.ok(positions[60 * 3] > 2.1)
  assert.ok(Math.min(...positions) < -2.1)
})
