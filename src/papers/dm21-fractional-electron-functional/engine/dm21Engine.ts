/**
 * Pure-TS numerical core for the DM21 walkthrough
 * (Kirkpatrick et al., Science 374, 1385–1389 (2021), DOI 10.1126/science.abj6511).
 *
 * Two kinds of functions live here and are kept strictly apart in naming:
 *  - `reported*` / table-derived helpers reproduce equations and numbers printed
 *    in the paper or its Supplementary Materials (Eq. S1, S5, S6, S36; Tables S1–S6);
 *  - `teach*` helpers are transparent teaching reconstructions (piecewise-linearity
 *    curvature, two-site dimer, Morse-stretch curves). They are analytic models
 *    parameterised in the UI and are NOT fitted to, or digitised from, paper figures.
 */

export const KCAL_PER_EV = 23.0605
export const HA_PER_EV = 1 / 27.211386245988

export function evToKcal(ev: number): number {
  return ev * KCAL_PER_EV
}

export function kcalToEv(kcal: number): number {
  return kcal / KCAL_PER_EV
}

export function mean(values: readonly number[]): number {
  if (values.length === 0) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

/** Population standard deviation (the convention used by Table S1's st.dev. rows). */
export function populationStd(values: readonly number[]): number {
  if (values.length === 0) return 0
  const m = mean(values)
  return Math.sqrt(values.reduce((a, b) => a + (b - m) ** 2, 0) / values.length)
}

/* ------------------------------------------------------------------ */
/* Fractional-charge (FC) and fractional-spin (FS) conditions         */
/* ------------------------------------------------------------------ */

/**
 * Exact FC condition (Perdew–Parr–Levy–Balduz): between neighbouring integer
 * electron numbers the exact energy is a straight line.
 * e0 = E(N), e1 = E(N−1); f ∈ [0, 1] is the fraction of an electron removed.
 */
export function teachPiecewiseLinear(f: number, e0: number, e1: number): number {
  return (1 - f) * e0 + f * e1
}

/**
 * Convex FC error: E(f) = E_linear(f) − κ·f(1−f). κ > 0 lowers the energy of
 * fractional charge, which is what makes charge spread over a molecule.
 * Returns the deviation from the straight line (≤ 0 for κ > 0).
 */
export function teachFcDeviation(f: number, kappaEv: number): number {
  return -kappaEv * f * (1 - f)
}

/** Deepest point of the convex sag: κ/4 at f = 1/2 (eV). */
export function teachFcMaxSag(kappaEv: number): number {
  return kappaEv / 4
}

/**
 * Concave FS error (Cohen–Mori-Sánchez–Yang): along the interpolation
 * ρ[S, γ] = (1/2 + γ/2S) ρ[S,S] + (1/2 − γ/2S) ρ[S,−S] the exact energy is
 * constant. A concave functional raises the spin-delocalised midpoint:
 * E(γ) − E(S) = κ·(1 − (γ/S)²). `u = γ/S` ∈ [0, 1]; returns the arch height (≥ 0).
 */
export function teachFsArch(u: number, kappaEv: number): number {
  const clamped = Math.min(1, Math.max(0, u))
  return kappaEv * (1 - clamped * clamped)
}

/* ------------------------------------------------------------------ */
/* Two-site charged dimer (teaching model for Fig. 3A-type physics)   */
/* ------------------------------------------------------------------ */

export interface TwoSiteDimerResult {
  /** Equilibrium fraction of the hole on site A (site A = deeper IP when ΔIP > 0). */
  deltaStar: number
  regime: 'localized' | 'partial' | 'symmetric'
  /** Energy lowering relative to the best localised state (eV, ≤ 0). */
  stabilizationEv: number
  stabilizationKcal: number
  /** Convexity above which delocalisation sets in: |ΔIP| / 2. */
  criticalKappaEv: number
}

/**
 * Two sites A, B carrying one hole in total. Site A's ionisation potential
 * exceeds B's by ΔIP = IP_A − IP_B (eV). Each site has the same convex FC
 * curvature κ (eV) in E(x) = (1−x)E(0) + xE(1) − κ x(1−x), so with δ = hole
 * fraction on A:
 *
 *   E(δ) = −δ·IP_A − (1−δ)·IP_B − 2κ·δ(1−δ)   (+ const)
 *
 * Minimising gives δ* = 1/2 + ΔIP/(4κ) clamped to [0,1]:
 *   |ΔIP| ≥ 2κ  → strictly localised on the deeper-IP site;
 *   |ΔIP| < 2κ  → partial delocalisation (κ > |ΔIP|/2);
 *   ΔIP = 0     → δ* = 1/2 for any κ > 0 (symmetric dimer spreads the hole).
 * The stabilisation relative to the localised state is −(2κ − |ΔIP|)²/(8κ).
 */
export function teachTwoSiteDimer(deltaIpEv: number, kappaEv: number): TwoSiteDimerResult {
  const absDelta = Math.abs(deltaIpEv)
  const localizedDelta = deltaIpEv > 0 ? 1 : deltaIpEv < 0 ? 0 : 0.5
  const criticalKappaEv = absDelta / 2

  if (kappaEv <= 0) {
    return {
      deltaStar: localizedDelta,
      regime: deltaIpEv === 0 ? 'symmetric' : 'localized',
      stabilizationEv: 0,
      stabilizationKcal: 0,
      criticalKappaEv,
    }
  }

  if (absDelta >= 2 * kappaEv) {
    return {
      deltaStar: deltaIpEv >= 0 ? 1 : 0,
      regime: deltaIpEv === 0 ? 'symmetric' : 'localized',
      stabilizationEv: 0,
      stabilizationKcal: 0,
      criticalKappaEv,
    }
  }

  const deltaStar = 0.5 + deltaIpEv / (4 * kappaEv)
  const stabilizationEv = -((2 * kappaEv - absDelta) ** 2) / (8 * kappaEv)
  return {
    deltaStar,
    regime: deltaIpEv === 0 ? 'symmetric' : 'partial',
    stabilizationEv,
    stabilizationKcal: stabilizationEv * KCAL_PER_EV,
    criticalKappaEv,
  }
}

/** Energy of the two-site model at hole fraction δ on A, with IP_B set to 0 (eV). */
export function teachTwoSiteEnergy(delta: number, deltaIpEv: number, kappaEv: number): number {
  return -delta * deltaIpEv - 2 * kappaEv * delta * (1 - delta)
}

/* ------------------------------------------------------------------ */
/* Network architecture (SI S1.2)                                     */
/* ------------------------------------------------------------------ */

export interface MlpParamBreakdown {
  inputLayer: number
  hiddenLayers: number
  outputLayer: number
  total: number
  layerNormAffineIfPresent: number
}

/**
 * SI S1.2 architecture: 11 inputs → linear + tanh to 256 → six width-256
 * MLP layers (ELU + LayerNorm) → linear to 3 → scaled sigmoid.
 * Counts weights + biases only (LayerNorm affine terms reported separately).
 */
export function teachMlpParameterCount(): MlpParamBreakdown {
  const inputDim = 11
  const width = 256
  const hiddenLayers = 6
  const outputDim = 3
  const inputLayer = inputDim * width + width
  const hidden = hiddenLayers * (width * width + width)
  const outputLayer = width * outputDim + outputDim
  // Affine scale + shift for the 256-wide activations feeding 6 hidden layers + output.
  const layerNormAffineIfPresent = 2 * width * (hiddenLayers + 1)
  return {
    inputLayer,
    hiddenLayers: hidden,
    outputLayer,
    total: inputLayer + hidden + outputLayer,
    layerNormAffineIfPresent,
  }
}

/** Feature-vector composition from SI S1.1: 2 + 3 + 2 + 4 = 11. */
export const FEATURE_GROUPS = [
  { key: 'rho', count: 2, tex: String.raw`\rho_\uparrow,\ \rho_\downarrow` },
  { key: 'grad', count: 3, tex: String.raw`|\nabla\rho_\uparrow|^2,\ |\nabla\rho_\downarrow|^2,\ |\nabla(\rho_\uparrow+\rho_\downarrow)|^2` },
  { key: 'tau', count: 2, tex: String.raw`\tau_\uparrow,\ \tau_\downarrow` },
  { key: 'hf', count: 4, tex: String.raw`e^{\omega\mathrm{HF}}_{\sigma}\ (\omega=0.4),\ e^{\mathrm{HF}}_{\sigma}\ (\omega\to\infty)` },
] as const

/* ------------------------------------------------------------------ */
/* SCF gradient regularisation (Eq. S6 and its two-level exact check) */
/* ------------------------------------------------------------------ */

export interface TwoLevelInput {
  /** Occupation of the lower (occupied-like) orbital, 0–2. */
  nOcc: number
  /** Occupation of the upper (virtual-like) orbital, 0–2. */
  nVirt: number
  /** Orbital energy of the lower orbital (Hartree). */
  epsOcc: number
  /** Orbital energy of the upper orbital (Hartree), epsVirt > epsOcc. */
  epsVirt: number
  /** Off-diagonal Fock matrix element [CᵀFC]₁₂ in the supplied orbital basis (Hartree). */
  fockOv: number
}

/**
 * Eq. (S6): δE_SCF = ½ Σ_{i≠j} (n_i − n_j)/(ε_i − ε_j) |[CᵀFC]_ij|².
 * For a two-level system (i = occ, j = virt) both ordered pairs contribute
 * equally, giving δE = (nOcc − nVirt) · F_ov² / (ε_occ − ε_virt) ≤ 0.
 */
export function reportedScfDeltaEPt2(input: TwoLevelInput): number {
  const { nOcc, nVirt, epsOcc, epsVirt, fockOv } = input
  return ((nOcc - nVirt) * fockOv * fockOv) / (epsOcc - epsVirt)
}

/**
 * Exact energy lowering when the 2×2 Fock matrix [[ε₁, v], [v, ε₂]] is
 * diagonalised by an orbital rotation, starting from occupations (n₁, n₂):
 *   δE_exact = ½ (n₁ − n₂) [Δ − √(Δ² + 4v²)],  Δ = ε₂ − ε₁ > 0.
 * Expanding for small v gives ½(n₁−n₂)[Δ − Δ(1 + 2v²/Δ²)] = −(n₁−n₂)v²/Δ,
 * which equals the Eq. (S6) expression above.
 */
export function teachScfDeltaEExact2Level(input: TwoLevelInput): number {
  const { nOcc, nVirt, epsOcc, epsVirt, fockOv } = input
  const delta = epsVirt - epsOcc
  return 0.5 * (nOcc - nVirt) * (delta - Math.sqrt(delta * delta + 4 * fockOv * fockOv))
}

/** Optimal rotation angle θ* = ½ atan2(2v, Δ) (radians, sign follows v). */
export function teachOptimalRotationAngle(input: TwoLevelInput): number {
  const delta = input.epsVirt - input.epsOcc
  return 0.5 * Math.atan2(2 * input.fockOv, delta)
}

/**
 * Energy change (Hartree) after rotating the two supplied orbitals by θ:
 *   δE(θ) = (n₁ − n₂)[Δ sin²θ − v sin 2θ].
 * At θ = θ* this equals teachScfDeltaEExact2Level.
 */
export function teachRotationEnergy(theta: number, input: TwoLevelInput): number {
  const delta = input.epsVirt - input.epsOcc
  return (input.nOcc - input.nVirt) * (delta * Math.sin(theta) ** 2 - input.fockOv * Math.sin(2 * theta))
}

/* ------------------------------------------------------------------ */
/* Constraint-ablation lookup (SI S4.1)                               */
/* ------------------------------------------------------------------ */

export type AblationId = 'DM21' | 'DM21m' | 'DM21mc' | 'DM21mu'

/**
 * SI S4.1 matrix: DM21 = FC + FS; DM21m = neither; DM21mc = FC only;
 * DM21mu = UEG only. Any other combination was not trained in the paper.
 */
export function reportedAblationVariant(fc: boolean, fs: boolean, ueg: boolean): AblationId | null {
  if (fc && fs && !ueg) return 'DM21'
  if (!fc && !fs && !ueg) return 'DM21m'
  if (fc && !fs && !ueg) return 'DM21mc'
  if (!fc && !fs && ueg) return 'DM21mu'
  return null
}

/* ------------------------------------------------------------------ */
/* Teaching bond-stretching curves (Fig. 2C/D shapes)                 */
/* ------------------------------------------------------------------ */

export interface StretchModelParams {
  kind: 'H2plus' | 'H2'
  /** Morse well depth De (kcal/mol). */
  De: number
  /** Equilibrium distance Re (Å). */
  Re: number
  /** Morse width parameter a (Å⁻¹). */
  a: number
  /**
   * Error magnitude (kcal/mol, ≥ 0):
   *  - H2plus: spurious FC binding, asymptote sits at −errorKcal;
   *  - H2: FS static-correlation error, asymptote sits at +errorKcal.
   */
  errorKcal: number
  /** Hump height at intermediate distance (kcal/mol) for integer-occupation H2. */
  humpKcal: number
  humpCenter: number
  humpWidth: number
  /** Width over which the asymptote error switches on (Å). */
  errorWidth: number
  /** When true, fractional occupation of HOMO/LUMO removes the hump (SI S3.2). */
  fractionalOcc: boolean
}

export const STRETCH_PRESETS: Record<string, StretchModelParams> = {
  h2plusExact: {
    kind: 'H2plus', De: 64.4, Re: 1.06, a: 1.45, errorKcal: 0,
    humpKcal: 0, humpCenter: 1.7, humpWidth: 0.5, errorWidth: 0.9, fractionalOcc: false,
  },
  h2plusConvex: {
    kind: 'H2plus', De: 64.4, Re: 1.06, a: 1.45, errorKcal: 32,
    humpKcal: 0, humpCenter: 1.7, humpWidth: 0.5, errorWidth: 0.9, fractionalOcc: false,
  },
  h2Exact: {
    kind: 'H2', De: 109.5, Re: 0.74, a: 1.94, errorKcal: 0,
    humpKcal: 0, humpCenter: 1.55, humpWidth: 0.55, errorWidth: 0.9, fractionalOcc: true,
  },
  h2Dm21Frac: {
    kind: 'H2', De: 109.5, Re: 0.74, a: 1.94, errorKcal: 0,
    humpKcal: 34, humpCenter: 1.55, humpWidth: 0.55, errorWidth: 0.9, fractionalOcc: true,
  },
  h2Dm21Int: {
    kind: 'H2', De: 109.5, Re: 0.74, a: 1.94, errorKcal: 0,
    humpKcal: 34, humpCenter: 1.55, humpWidth: 0.55, errorWidth: 0.9, fractionalOcc: false,
  },
  h2Concave: {
    kind: 'H2', De: 109.5, Re: 0.74, a: 1.94, errorKcal: 95,
    humpKcal: 0, humpCenter: 1.55, humpWidth: 0.55, errorWidth: 0.9, fractionalOcc: false,
  },
}

/** Morse potential: −De at R = Re, → 0 as R → ∞. */
export function teachMorse(R: number, De: number, Re: number, a: number): number {
  const x = Math.exp(-a * (R - Re))
  return De * (x * x - 2 * x)
}

/** Smooth switch 0 → 1 that turns the asymptote error on beyond Re. */
export function teachAsymptoteSwitch(R: number, Re: number, width: number): number {
  if (R <= Re) return 0
  return 1 - Math.exp(-(R - Re) / width)
}

/**
 * Schematic stretching curve (kcal/mol):
 *   E(R) = Morse(R) ± error·switch(R) + hump(R)   (hump only for H2, integer occ.)
 * For H2plus the FC error is negative (spurious binding at long range);
 * for H2 the FS error is positive (stretched closed shell lies too high).
 */
export function teachStretchEnergy(R: number, p: StretchModelParams): number {
  const morse = teachMorse(R, p.De, p.Re, p.a)
  const sw = teachAsymptoteSwitch(R, p.Re, p.errorWidth)
  const err = p.kind === 'H2plus' ? -p.errorKcal * sw : p.errorKcal * sw
  const hump =
    p.kind === 'H2' && !p.fractionalOcc
      ? p.humpKcal * Math.exp(-(((R - p.humpCenter) / p.humpWidth) ** 2))
      : 0
  return morse + err + hump
}

/** Energy of the separated limit R → ∞ for the schematic model (kcal/mol). */
export function teachStretchAsymptote(p: StretchModelParams): number {
  return p.kind === 'H2plus' ? -p.errorKcal : p.errorKcal
}

/** Height of the hump above the Morse baseline at humpCenter (0 when removed). */
export function teachHumpHeight(p: StretchModelParams): number {
  return p.kind === 'H2' && !p.fractionalOcc ? p.humpKcal : 0
}
