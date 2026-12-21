// Ju et al. 2406.11185v1, Table 4 (p. 27). Total job in seconds. Other
// timings are per SCF step, in seconds except the three MPI columns (ms).
export const ubiquitin = [
  { gpu: 8, total: 1439.4, scf: 75.6, fock: 68.2, eriMPI: 1155.1, xcMPI: 636.4, bcast: 429.0 },
  { gpu: 16, total: 826.4, scf: 43.0, fock: 35.5, eriMPI: 1147.9, xcMPI: 587.9, bcast: 453.0 },
  { gpu: 32, total: 525.2, scf: 27.0, fock: 19.5, eriMPI: 1243.7, xcMPI: 617.9, bcast: 498.1 },
  { gpu: 64, total: 378.2, scf: 19.2, fock: 11.5, eriMPI: 1293.7, xcMPI: 648.3, bcast: 579.8 },
  { gpu: 128, total: 305.5, scf: 15.3, fock: 7.6, eriMPI: 1317.0, xcMPI: 661.7, bcast: 596.4 },
] as const

// Converged and subsequently excluded counts (pp. 22–23), with the
// Accelerated DFT rows of Table 2 (p. 25). Each pair has its own cohort.
export const comparison = {
  'M06-2X': [
    { code: 'PySCF', converged: 326, excluded: 13, mean: 21.82, low: 11.59, high: 44.13 },
    { code: 'Psi4', converged: 323, excluded: 10, mean: 14.86, low: 5.50, high: 37.00 },
    { code: 'TURBOMOLE', converged: 307, excluded: 20, mean: 17.90, low: 2.77, high: 66.11 },
    { code: 'GPU4PySCF', converged: 327, excluded: 14, mean: 12.53, low: 1.59, high: 60.84 },
  ],
  'ωB97x': [
    { code: 'PySCF', converged: 326, excluded: 18, mean: 20.15, low: 7.57, high: 38.13 },
    { code: 'Psi4', converged: 325, excluded: 16, mean: 97.14, low: 18.81, high: 160.76 },
    { code: 'TURBOMOLE', converged: 314, excluded: 47, mean: 23.27, low: 4.14, high: 93.54 },
    { code: 'GPU4PySCF', converged: 327, excluded: 19, mean: 20.39, low: 2.83, high: 69.15 },
  ],
} as const
