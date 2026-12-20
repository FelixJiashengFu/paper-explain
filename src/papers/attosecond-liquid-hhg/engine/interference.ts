// Extended Data Fig. 1. C1 = 2 A p cos(phi), C2 = A.
const amplitude = 54
export const fittedContrast = -106 / (2 * amplitude)

export function harmonic(contrast: number) {
  if (!Number.isFinite(contrast) || Math.abs(contrast) > 1)
    throw new RangeError('Contrast must lie in [-1, 1]')
  // Minimum on the physical half-line of nonnegative molar ratios.
  const minimumAt = Math.max(0, -contrast / amplitude)
  function yieldAt(x: number) {
    if (!Number.isFinite(x) || x < 0) throw new RangeError('Molar ratio must be nonnegative')
    const r = amplitude * x
    return (1 - r) ** 2 + 2 * r * (1 + contrast)
  }
  return { yieldAt, minimumAt, floor: yieldAt(minimumAt) }
}

// Fig. 3d. Use eV, nm and attoseconds rather than atomic units.
const hbar = 658.2119569
export const energyPerOrder = 1239.841984 / 1800
export const bindingGap = 11.67 - 9.55
export function transitSlope(phasePerOrder: number) {
  return (hbar * phasePerOrder) / (bindingGap * energyPerOrder)
}
