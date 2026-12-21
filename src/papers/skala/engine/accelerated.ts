import { ubiquitin } from '../data/accelerated'

// Ju et al., p. 8: S is the Schwarz upper bound. The paper gives only
// strict inequalities, so do not invent a dispatch policy at either tie.
export function chooseKernel(logS: number) {
  if (!Number.isFinite(logS)) throw new RangeError('Expected finite log10(S)')
  if (logS === -12 || logS === -7) return 'unspecified'
  if (logS < -12) return 'skip'
  return logS < -7 ? 'single' : 'double'
}

export type TimeMetric = 'total' | 'scf' | 'fock'

export function strongScaling(metric: TimeMetric) {
  const baseline = ubiquitin[0]
  return ubiquitin.map((row) => {
    const factor = row.gpu / baseline.gpu
    const speedup = baseline[metric] / row[metric]
    const communication = (row.eriMPI + row.xcMPI + row.bcast) / 1000
    return {
      gpu: row.gpu,
      time: row[metric],
      ideal: baseline[metric] / factor,
      speedup,
      efficiency: speedup / factor,
      // All MPI timings in Table 4 are per SCF step, regardless of metric.
      communication,
      scfShare: communication / row.scf,
    }
  })
}
