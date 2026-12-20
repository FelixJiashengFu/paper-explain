// State-specific labels inside the panels of Fig. 4, arXiv:2603.13837v2.
export const settings = [
  { photons: 1, f0: 0.535, f1: 0.537, reportedNs: 546 },
  { photons: 10, f0: 0.79, f1: 0.791, reportedNs: 729 },
  { photons: 109, f0: 0.992, f1: 0.992, reportedNs: 920 },
] as const

/** Bayes identity preceding Eq. S4, without imposing an equal prior. */
export function readOne(prior: number, setting: (typeof settings)[number]) {
  if (!(prior >= 0 && prior <= 1)) throw new RangeError('Prior outside [0,1]')
  const correct = prior * setting.f1
  const spurious = (1 - prior) * (1 - setting.f0)
  return { correct, spurious, posterior: correct / (correct + spurious) }
}

// Fig. 4 caption and Table S1. κ/(2π) is in MHz so κ⁻¹ is in microseconds.
export function decayNs(photons: number, linewidthMHz = 1.997, residual = 1.06e-3) {
  if (!(photons >= residual && residual > 0 && linewidthMHz > 0))
    throw new RangeError('Invalid decay parameters')
  return (1000 * Math.log(photons / residual)) / (2 * Math.PI * linewidthMHz)
}
