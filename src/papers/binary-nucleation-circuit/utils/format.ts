export function formatSci(val: number, digits = 2): string {
  if (!Number.isFinite(val)) return '∞'
  if (val === 0) return '0'
  const abs = Math.abs(val)
  if (abs >= 0.01 && abs < 1000) return val.toFixed(digits)
  const exp = Math.floor(Math.log10(abs))
  const mant = val / Math.pow(10, exp)
  return `${mant.toFixed(digits)}×10^${exp}`
}

export function formatSciCompact(val: number): string {
  if (!Number.isFinite(val)) return '∞'
  if (val === 0) return '0'
  const abs = Math.abs(val)
  if (abs >= 0.1 && abs < 100) return val.toPrecision(3)
  return val.toExponential(1)
}

export function formatLogPow10(logVal: number): string {
  const rounded = Math.round(logVal * 10) / 10
  return `10^${rounded}`
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val))
}
