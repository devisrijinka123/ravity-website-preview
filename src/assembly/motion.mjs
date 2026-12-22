// Travel is measured in seconds. The two dwell intervals let the bearings
// settle into view, while a much slower orbit continues through the stops.
export const period = 11.8
const opening = 0.24
const closing = 6.53
const travel = 4.12
const clamp = (n) => Math.max(0, Math.min(1, n))
export const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n))

export function separationAt(seconds) {
  const time = seconds % period
  return time < closing ? ease((time - opening) / travel) : 1 - ease((time - closing) / travel)
}

export function orbitAt(seconds) {
  const phase = (2 * Math.PI * (seconds % period)) / period
  return { yaw: 0.092 * Math.sin(phase), pitch: 0.055 * Math.sin(phase * 2) }
}

// Invert the opening curve. Hand a scrubbed frame back to Auto at exactly
// the same separation, even when the visitor stopped between two parts.
export function resumeAt(amount) {
  if (amount <= 0) return 0
  return opening + travel * (0.5 - Math.sin(Math.asin(1 - 2 * clamp(amount)) / 3))
}
