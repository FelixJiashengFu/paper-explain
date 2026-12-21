// Sun et al., arXiv:2603.14155v2, p. 9, Table I. Wall times in seconds.
// CPU is 28 cores. The two GPU columns are single 80 GB devices.
export const waterTimings = [
  { water: 32, basis: 1280, scf: { CPU: 0.52, H100: 0.06, A100: 0.08 }, gradient: { CPU: 1.25, H100: 0.25, A100: 0.39 } },
  { water: 64, basis: 2560, scf: { CPU: 1.83, H100: 0.12, A100: 0.20 }, gradient: { CPU: 3.33, H100: 0.42, A100: 0.69 } },
  { water: 128, basis: 5120, scf: { CPU: 8.97, H100: 0.41, A100: 0.77 }, gradient: { CPU: 9.03, H100: 1.08, A100: 1.96 } },
  { water: 256, basis: 10240, scf: { CPU: 52.52, H100: 1.86, A100: 3.67 }, gradient: { CPU: 29.37, H100: 3.85, A100: 7.47 } },
  { water: 512, basis: 20480, scf: { CPU: 226.28, H100: 13.48, A100: 31.20 }, gradient: { CPU: 108.30, H100: 15.58, A100: 37.46 } },
] as const

export type GPU = 'A100' | 'H100'
export type WaterTask = 'scf' | 'gradient' | 'combined'

export function waterBenchmark(device: GPU, task: WaterTask, cycles: number) {
  if (task === 'combined' && (!Number.isSafeInteger(cycles) || cycles < 1)) {
    throw new RangeError('SCF cycles must be a positive integer.')
  }
  return waterTimings.map(({ water, basis, scf, gradient }) => {
    const seconds = (key: GPU | 'CPU') => {
      if (task === 'scf') return scf[key]
      if (task === 'gradient') return gradient[key]
      // An illustrative sum only. No guess, setup, retry or transfer costs.
      return cycles * scf[key] + gradient[key]
    }
    const cpu = seconds('CPU')
    const gpu = seconds(device)
    return { water, basis, cpu, gpu, speedup: cpu / gpu }
  })
}

// Luise et al., Appendix D.4. Both gaps must be below 0.1 Eh at the SAME
// iteration in the preceding failed attempt. Inputs here are in millihartree.
export function firstSmallGap(steps: readonly (readonly [number, number])[]) {
  return steps.findIndex(([alpha, beta]) => alpha < 100 && beta < 100)
}
