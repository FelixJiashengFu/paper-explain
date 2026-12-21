// Exact 1D Transverse-Field Ising (TFI) Exact Diagonalization +
// Translation-Invariant Restricted Boltzmann Machine (Carleo & Troyer 2017, Appendices A, C, E).

export function hilbertDimension(nSpins: number): number {
  return Math.pow(2, nSpins)
}

export function rbmParamCount(nSpins: number, alpha: number, translationInvariant: boolean): number {
  if (translationInvariant) {
    // a (1 shared visible bias) + alpha hidden biases b^(f) + alpha * N filters W_j^(f)
    return 1 + alpha + alpha * nSpins
  }
  // N visible biases + M (= alpha*N) hidden biases + N*M weights
  const M = alpha * nSpins
  return nSpins + M + nSpins * M
}

/** Decode basis state index s into spins in {-1, +1}. */
function spinAt(s: number, site: number): number {
  return ((s >> site) & 1) === 1 ? -1 : 1
}

/** Exact diagonal energy E_zz(s) = -sum_i sigma_i^z sigma_{i+1}^z (PBC). */
export function tfiDiagonalEnergy(s: number, nSpins: number): number {
  let e = 0
  for (let i = 0; i < nSpins; i += 1) {
    const next = (i + 1) % nSpins
    e -= spinAt(s, i) * spinAt(s, next)
  }
  return e
}

/**
 * Exact ground-state energy of 1D TFI (PBC) via shifted power iteration on H = -h sum sigma^x - sum sigma^z sigma^z.
 * Fast and exact for N <= 10 (dim <= 1024).
 */
export function exactTfiGroundState(nSpins: number, h: number): { energy: number; psi: Float64Array } {
  const dim = 1 << nSpins
  const diag = new Float64Array(dim)
  for (let s = 0; s < dim; s += 1) {
    diag[s] = tfiDiagonalEnergy(s, nSpins)
  }
  // Spectral shift lambda_max bound: ||H|| <= N*(1 + h) + 1
  const shift = nSpins * (1 + Math.abs(h)) + 1.0
  let v = new Float64Array(dim)
  const w = new Float64Array(dim)
  for (let s = 0; s < dim; s += 1) v[s] = 1 / Math.sqrt(dim)

  let energy = 0
  for (let it = 0; it < 220; it += 1) {
    for (let s = 0; s < dim; s += 1) {
      let hs = diag[s] * v[s]
      for (let i = 0; i < nSpins; i += 1) {
        hs -= h * v[s ^ (1 << i)]
      }
      w[s] = shift * v[s] - hs
    }
    let norm = 0
    for (let s = 0; s < dim; s += 1) norm += w[s] * w[s]
    norm = Math.sqrt(norm)
    let diff = 0
    for (let s = 0; s < dim; s += 1) {
      const nv = w[s] / norm
      diff += Math.abs(nv - v[s])
      v[s] = nv
    }
    if (it % 5 === 0 || diff < 1e-11) {
      let rayleigh = 0
      for (let s = 0; s < dim; s += 1) {
        let hs = diag[s] * v[s]
        for (let i = 0; i < nSpins; i += 1) {
          hs -= h * v[s ^ (1 << i)]
        }
        rayleigh += v[s] * hs
      }
      energy = rayleigh
      if (diff < 1e-11) break
    }
  }
  return { energy, psi: v }
}

/** Deterministic PRNG for reproducible in-browser training runs. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Solve symmetric positive-definite linear system A x = b via Gaussian elimination with partial pivoting. */
function solveLinearSystem(A: Float64Array, b: Float64Array, n: number): Float64Array {
  const M = new Float64Array(n * n)
  M.set(A)
  const rhs = new Float64Array(b)
  for (let col = 0; col < n; col += 1) {
    let pivot = col
    let best = Math.abs(M[col * n + col])
    for (let row = col + 1; row < n; row += 1) {
      const val = Math.abs(M[row * n + col])
      if (val > best) {
        best = val
        pivot = row
      }
    }
    if (pivot !== col) {
      for (let j = col; j < n; j += 1) {
        const tmp = M[col * n + j]
        M[col * n + j] = M[pivot * n + j]
        M[pivot * n + j] = tmp
      }
      const tr = rhs[col]
      rhs[col] = rhs[pivot]
      rhs[pivot] = tr
    }
    const diag = M[col * n + col]
    if (Math.abs(diag) < 1e-14) continue
    for (let row = col + 1; row < n; row += 1) {
      const factor = M[row * n + col] / diag
      for (let j = col; j < n; j += 1) {
        M[row * n + j] -= factor * M[col * n + j]
      }
      rhs[row] -= factor * rhs[col]
    }
  }
  const x = new Float64Array(n)
  for (let i = n - 1; i >= 0; i -= 1) {
    let sum = rhs[i]
    for (let j = i + 1; j < n; j += 1) sum -= M[i * n + j] * x[j]
    const diag = M[i * n + i]
    x[i] = Math.abs(diag) < 1e-14 ? 0 : sum / diag
  }
  return x
}

export interface RbmTrainStep {
  step: number
  energy: number
  energyPerSpin: number
  relError: number
}

export interface RbmTrainResult {
  nSpins: number
  h: number
  alpha: number
  optimizer: 'sr' | 'gd'
  exactEnergy: number
  exactEnergyPerSpin: number
  finalEnergy: number
  finalRelError: number
  paramCount: number
  history: RbmTrainStep[]
  /** Learned convolutional filters W[f][j] for f = 0..alpha-1, j = 0..nSpins-1. */
  filters: number[][]
  hiddenBiases: number[]
  visibleBias: number
}

/**
 * Safe log(2 * cosh(x)) avoiding overflow for large |x|.
 */
function log2Cosh(x: number): number {
  const ax = Math.abs(x)
  return ax + Math.log1p(Math.exp(-2 * ax))
}

/**
 * Exact translation-invariant real RBM training on 1D TFI (PBC).
 * Exploits exact 2^N expectation values (zero Monte Carlo variance) to isolate
 * representation power (alpha) and SR (quantum natural gradient) vs plain GD.
 */
export function trainExactTfiRbm(opts: {
  nSpins: number
  h: number
  alpha: number
  optimizer: 'sr' | 'gd'
  steps?: number
  learningRate?: number
  seed?: number
}): RbmTrainResult {
  const {
    nSpins,
    h,
    alpha,
    optimizer,
    steps = 80,
    learningRate = optimizer === 'sr' ? 0.14 : 0.08,
    seed = 42,
  } = opts
  const dim = 1 << nSpins
  const exact = exactTfiGroundState(nSpins, h)

  // Parameter layout: [a (1), b_0..b_{alpha-1}, W_{0,0}..W_{alpha-1, N-1}]
  const nParams = 1 + alpha + alpha * nSpins
  const params = new Float64Array(nParams)
  const rng = mulberry32(seed)
  for (let k = 0; k < nParams; k += 1) {
    params[k] = (rng() - 0.5) * 0.16
  }

  // Precompute diagonal energies and basis spin values.
  const diagE = new Float64Array(dim)
  const spinSum = new Float64Array(dim)
  for (let s = 0; s < dim; s += 1) {
    diagE[s] = tfiDiagonalEnergy(s, nSpins)
    let sum = 0
    for (let i = 0; i < nSpins; i += 1) sum += spinAt(s, i)
    spinSum[s] = sum
  }

  const logPsi = new Float64Array(dim)
  const prob = new Float64Array(dim)
  const eLoc = new Float64Array(dim)
  const O = new Float64Array(dim * nParams)
  const meanO = new Float64Array(nParams)
  const F = new Float64Array(nParams)
  const S = new Float64Array(nParams * nParams)
  const history: RbmTrainStep[] = []

  // Appendix A shift schedule adapted for exact expectations.
  const lambda0 = 2.0
  const decay = 0.88
  const lambdaMin = 1e-4

  const evalAll = () => {
    const a = params[0]
    let maxLog = -Infinity
    for (let s = 0; s < dim; s += 1) {
      let lp = a * spinSum[s]
      const rowOff = s * nParams
      O[rowOff] = spinSum[s]
      for (let f = 0; f < alpha; f += 1) {
        const bf = params[1 + f]
        const wOff = 1 + alpha + f * nSpins
        let oBf = 0
        for (let j = 0; j < nSpins; j += 1) O[rowOff + wOff + j] = 0
        for (let shift = 0; shift < nSpins; shift += 1) {
          let theta = bf
          for (let j = 0; j < nSpins; j += 1) {
            theta += params[wOff + j] * spinAt(s, (shift + j) % nSpins)
          }
          lp += log2Cosh(theta)
          const th = Math.tanh(theta)
          oBf += th
          for (let j = 0; j < nSpins; j += 1) {
            O[rowOff + wOff + j] += spinAt(s, (shift + j) % nSpins) * th
          }
        }
        O[rowOff + 1 + f] = oBf
      }
      logPsi[s] = lp
      if (lp > maxLog) maxLog = lp
    }
    let Z = 0
    for (let s = 0; s < dim; s += 1) {
      const p = Math.exp(2 * (logPsi[s] - maxLog))
      prob[s] = p
      Z += p
    }
    let meanE = 0
    for (let s = 0; s < dim; s += 1) {
      prob[s] /= Z
      let loc = diagE[s]
      for (let i = 0; i < nSpins; i += 1) {
        loc -= h * Math.exp(logPsi[s ^ (1 << i)] - logPsi[s])
      }
      eLoc[s] = loc
      meanE += prob[s] * loc
    }
    return meanE
  }

  for (let step = 0; step <= steps; step += 1) {
    const meanE = evalAll()
    const relError = Math.max(0, (meanE - exact.energy) / Math.abs(exact.energy))
    history.push({
      step,
      energy: meanE,
      energyPerSpin: meanE / nSpins,
      relError,
    })
    if (step === steps) break

    // Compute <O_k> and force F_k = <E_loc O_k> - <E_loc><O_k>
    meanO.fill(0)
    F.fill(0)
    for (let s = 0; s < dim; s += 1) {
      const p = prob[s]
      const rowOff = s * nParams
      for (let k = 0; k < nParams; k += 1) {
        meanO[k] += p * O[rowOff + k]
      }
    }
    for (let s = 0; s < dim; s += 1) {
      const p = prob[s]
      const dE = eLoc[s] - meanE
      const rowOff = s * nParams
      for (let k = 0; k < nParams; k += 1) {
        F[k] += p * dE * (O[rowOff + k] - meanO[k])
      }
    }

    if (optimizer === 'gd') {
      for (let k = 0; k < nParams; k += 1) {
        params[k] -= learningRate * F[k]
      }
    } else {
      // Exact SR covariance matrix S_{kk'} = <O_k O_{k'}> - <O_k><O_{k'}>
      S.fill(0)
      for (let s = 0; s < dim; s += 1) {
        const p = prob[s]
        const rowOff = s * nParams
        for (let k = 0; k < nParams; k += 1) {
          const ok = O[rowOff + k] - meanO[k]
          const pok = p * ok
          for (let kp = k; kp < nParams; kp += 1) {
            S[k * nParams + kp] += pok * (O[rowOff + kp] - meanO[kp])
          }
        }
      }
      const lam = Math.max(lambda0 * Math.pow(decay, step), lambdaMin)
      for (let k = 0; k < nParams; k += 1) {
        for (let kp = k + 1; kp < nParams; kp += 1) {
          S[kp * nParams + k] = S[k * nParams + kp]
        }
        const diag = S[k * nParams + k]
        // Exact Appendix A multiplicative diagonal regularization + tiny zero-var floor.
        S[k * nParams + k] = diag + lam * diag + 1e-8
      }
      const delta = solveLinearSystem(S, F, nParams)
      for (let k = 0; k < nParams; k += 1) {
        params[k] -= learningRate * delta[k]
      }
    }
  }

  const last = history[history.length - 1]
  const filters: number[][] = []
  const hiddenBiases: number[] = []
  for (let f = 0; f < alpha; f += 1) {
    hiddenBiases.push(params[1 + f])
    const wOff = 1 + alpha + f * nSpins
    filters.push(Array.from(params.slice(wOff, wOff + nSpins)))
  }

  return {
    nSpins,
    h,
    alpha,
    optimizer,
    exactEnergy: exact.energy,
    exactEnergyPerSpin: exact.energy / nSpins,
    finalEnergy: last.energy,
    finalRelError: last.relError,
    paramCount: nParams,
    history,
    filters,
    hiddenBiases,
    visibleBias: params[0],
  }
}
