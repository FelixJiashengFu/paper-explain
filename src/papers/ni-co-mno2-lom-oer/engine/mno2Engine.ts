/**
 * Pure-TS numerical core for the Ni/Co-doped γ/N-NN MnO₂ OER walkthrough.
 *
 * Every function reproduces a formula, a reported statistic, or a clearly
 * labelled first-principles derivation from Sadiq, Jha & Pala, "Ni and Co
 * incorporation in Isomaterially Heterostructured MnO2 Promotes activity via
 * lattice oxygen mechanism and Brønsted acidity by breaking linear scaling
 * for alkaline water splitting without compromising stability"
 * (ChemRxiv 10.26434/chemrxiv.15013532/v2, CC-BY-NC-ND 4.0).
 * Tables 1–4 and the DFT overpotentials are transcribed verbatim in
 * mno2Data.ts; nothing here is fitted to the paper's figures.
 */

/** Ideal OER step energy at U = 0 on the RHE scale: 4 × 1.23 eV = 4.92 eV. */
export const IDEAL_STEP_EV = 1.23
export const TOTAL_OER_EV = 4.92

/**
 * Eq. (2): surface Mn average oxidation state from the Mn 3s multiplet
 * splitting, AOS = 8.95 − 1.13·ΔE₃ₛ (paper §3.4, Table 4).
 * The authors state the absolute AOS values are semi-quantitative and only
 * the trend should be interpreted.
 */
export function manganeseAOS(deltaE3s: number): number {
  return 8.95 - 1.13 * deltaE3s
}

/** Inverse of Eq. (2): ΔE₃ₛ = (8.95 − AOS) / 1.13. */
export function deltaEFromAOS(aos: number): number {
  return (8.95 - aos) / 1.13
}

/**
 * Computational hydrogen electrode (CHE) step analysis for a 4-step AEM
 * ladder (paper §3.1.1, SI §6.4): the theoretical overpotential is set by
 * the largest free-energy step, η = maxᵢ ΔGᵢ / e − 1.23 V.
 * Steps are in eV; returns η in mV and the index of the potential-
 * determining step (PDS).
 */
export function overpotentialFromSteps(stepsEv: readonly number[]): {
  etaMv: number
  pdsIndex: number
  maxStepEv: number
  sumEv: number
} {
  let maxStepEv = -Infinity
  let pdsIndex = 0
  let sumEv = 0
  stepsEv.forEach((s, i) => {
    sumEv += s
    if (s > maxStepEv) {
      maxStepEv = s
      pdsIndex = i
    }
  })
  return { etaMv: (maxStepEv - IDEAL_STEP_EV) * 1000, pdsIndex, maxStepEv, sumEv }
}

/**
 * Largest step implied by a reported DFT overpotential:
 * ΔGmax = 1.23 eV + η. This reproduces the arrow labels in the paper's
 * Fig. 2 (e.g. AEM N-MnO₂ η = 833 mV → 2.06 eV; LOM N-MnO₂ η = 992 mV →
 * 2.22 eV) to within the figure's rounding.
 */
export function maxStepFromOverpotential(etaMv: number): number {
  return IDEAL_STEP_EV + etaMv / 1000
}

/**
 * Teaching reconstruction of a step ladder from a reported overpotential:
 * the potential-determining step is fixed at ΔGmax = 1.23 + η (eV) and the
 * remaining steps share the residual (4.92 − ΔGmax) equally. The paper does
 * not tabulate the individual ΔGᵢ in the main text, so only the maximum
 * step is paper-derived; the equal split is an explicit classroom device,
 * NOT the paper's PES values.
 */
export function illustrativeSteps(etaMv: number, nSteps: number, pdsIndex: number): number[] {
  const maxStep = maxStepFromOverpotential(etaMv)
  const rest = (TOTAL_OER_EV - maxStep) / Math.max(1, nSteps - 1)
  return Array.from({ length: nSteps }, (_, i) => (i === pdsIndex ? maxStep : rest))
}

/**
 * Eq. (1): percentage unit-cell volume contraction,
 * %V contraction = 100 × (V_host − V_substituted) / V_host.
 * The paper reports only the range across compositions (−0.1 to +2.5%,
 * essentially zero at 15 % substitution; per-catalyst volumes are in
 * SI Table S3, which was not supplied with the manuscript PDF).
 */
export function volumeContractionPercent(vHost: number, vSubstituted: number): number {
  if (vHost === 0) return 0
  return (100 * (vHost - vSubstituted)) / vHost
}

export interface CatalystRatios {
  /** η gain versus pristine γ/N-NN MnO₂, positive = improvement (mV) */
  etaImprovementMv: number
  ecsaRatio: number
  specificActivityRatio: number
}

/**
 * Derived Table 1 ratios versus pristine γ/N-NN MnO₂ (η₁₀ = 400 mV,
 * ECSA = 1927 cm², specific activity = 3.34 µA/cm²_ECSA at 1.6 V vs RHE).
 * E.g. Co₀.₁₅Mn₀.₈₅O₂: Δ η = 80 mV, ECSA ×1.56, specific activity ×3.86 —
 * the paper rounds the last figure to "3.9×" (§3.1).
 */
export function catalystRatios(
  etaMv: number,
  ecsaCm2: number,
  specificActivity: number,
): CatalystRatios {
  return {
    etaImprovementMv: 400 - etaMv,
    ecsaRatio: ecsaCm2 / 1927,
    specificActivityRatio: specificActivity / 3.34,
  }
}

/**
 * Formation-enthalpy preference for the native (N) polymorph, per
 * stoichiometric unit (paper Table 3): Δ(ΔHf) = ΔHf(N) − ΔHf(NN).
 * Negative means the substituted composition favours N over NN
 * (pristine −0.15 eV, Co₀.₂ −0.16 eV, Ni₀.₂ −0.21 eV per formula unit).
 */
export function formationEnthalpyPreferenceN(
  dhfN: number,
  dhfNN: number,
): number {
  return dhfN - dhfNN
}

/**
 * Idealised defect-chemistry bookkeeping (our derivation from the paper's
 * stated compensation scheme, §3.4): a divalent Ni²⁺/Co²⁺ on a Mn⁴⁺ site
 * carries effective charge −2; one oxygen vacancy (removing O²⁻) carries
 * +2, so vacancy-only compensation needs one V_O per substituent.
 * Real charge compensation is shared with Mn⁴⁺ → Mn³⁺ reduction, so this
 * is an upper-bound illustration, not a measured vacancy concentration.
 */
export function effectiveChargeSubstituent(substituentOS: number, hostOS: number): number {
  return substituentOS - hostOS
}

export function vacanciesPerSubstituent(substituentOS: number, hostOS: number): number {
  return Math.abs(hostOS - substituentOS) / 2
}

/** Oxygen vacancies per formula unit at substituent fraction x (idealised). */
export function vacanciesPerFormulaUnit(x: number, substituentOS = 2, hostOS = 4): number {
  return x * vacanciesPerSubstituent(substituentOS, hostOS)
}

/**
 * The paper's own Tafel-slope readings (§3.1.1), returned as a text key:
 * ~120 mV/dec for pristine γ/N-NN MnO₂ means the pre-RDS M–OH formation
 * step dominates; 63–96 mV/dec for the substituted catalysts suggests
 * O–O bond formation (*OOH) may be the rate-determining step. Slopes
 * outside the reported range return 'outside' rather than an invented
 * microkinetic assignment.
 */
export type TafelReading = 'mid_oh_formation' | 'oo_formation' | 'outside'

export function tafelReading(slopeMvPerDec: number): TafelReading {
  if (slopeMvPerDec >= 110 && slopeMvPerDec <= 130) return 'mid_oh_formation'
  if (slopeMvPerDec >= 60 && slopeMvPerDec <= 100) return 'oo_formation'
  return 'outside'
}

/**
 * Linear-scaling slopes reported in the paper (SI §6.3, main text §3.1.1):
 * ΔE_OOH vs ΔE_OH has slope 1.13 (similar single-bond character) and
 * ΔE_OOH vs ΔE_O has slope 0.6, close to the 0.5 expected from single-
 * versus double-bond counting. Substitution breaks the scaling for
 * N-MnO₂ (Brønsted-acid route) and plain NN-MnO₂ breaks it too (dipole
 * route); substituted NN-MnO₂ does not.
 */
export const SCALING_SLOPES = {
  oohVsOh: 1.13,
  oohVsO: 0.6,
  idealOohVsO: 0.5,
} as const

/** Shannon ionic radii (Å) quoted in the paper (§1, §3.2, ref. 37). */
export const IONIC_RADII_A = {
  Mn4: 0.53,
  Mn3HighSpin: 0.645,
  Ni2: 0.69,
  Co2HighSpin: 0.745,
} as const
