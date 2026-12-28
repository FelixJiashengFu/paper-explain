// Bond energetics, PFAS mass balance and first-order kinetics for the PFAS membrane page.
// Bond energies in kJ/mol, photon energies in eV, wavelengths in nm.
export const ATOMIC_MASS = {
  C: 12.011,
  H: 1.008,
  O: 15.999,
  F: 18.998,
  S: 32.06,
} as const

export type Element = keyof typeof ATOMIC_MASS
export type AtomCounts = Partial<Record<Element, number>>

export const KJ_PER_MOL_PER_EV = 96.485
export const HC_EV_NM = 1239.84
export const H2_MOLAR_MASS = 2.016

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/** Sum of atomic weights for a formula such as { C: 8, H: 1, F: 15, O: 2 }, in g/mol. */
export function molarMass(atoms: AtomCounts) {
  const entries = Object.entries(atoms)
  if (entries.length === 0) throw new RangeError('Expected at least one element')
  let total = 0
  for (const [element, count] of entries) {
    if (!Object.prototype.hasOwnProperty.call(ATOMIC_MASS, element)) {
      throw new RangeError('Unknown element: ' + element)
    }
    if (typeof count !== 'number' || !Number.isFinite(count) || count < 0) {
      throw new RangeError('Expected non-negative atom counts')
    }
    total += ATOMIC_MASS[element as Element] * count
  }
  if (total <= 0) throw new RangeError('Expected a positive molar mass')
  return total
}

/** Mass fraction of fluorine in a formula: n_F M_F / M. */
export function fluorineMassFraction(atoms: AtomCounts) {
  const mass = molarMass(atoms)
  const f = atoms.F ?? 0
  if (!Number.isFinite(f) || f < 0) throw new RangeError('Expected a non-negative fluorine count')
  return (f * ATOMIC_MASS.F) / mass
}

/** Photon energy needed to break a bond of E_bond kJ/mol: E[eV] = E_bond / 96.485. */
export function photonEnergyEv(kjPerMol: number) {
  positive(kjPerMol)
  return kjPerMol / KJ_PER_MOL_PER_EV
}

/** Photon wavelength needed to break a bond: λ[nm] = 1239.84 / E[eV]. */
export function bondBreakWavelengthNm(kjPerMol: number) {
  return HC_EV_NM / photonEnergyEv(kjPerMol)
}

/** First-order rate constant that removes a fraction f in t days: k = -ln(1 - f) / t. */
export function firstOrderRateForRemoval(fraction = 0.9, days = 58) {
  if (!Number.isFinite(fraction) || fraction <= 0 || fraction >= 1) {
    throw new RangeError('Expected a removal fraction strictly between 0 and 1')
  }
  positive(days)
  return -Math.log(1 - fraction) / days
}

/** Half-life t½ = ln 2 / k, in days when k is in d⁻¹. */
export function halfLifeDays(k: number) {
  positive(k)
  return Math.LN2 / k
}

/** Remaining fraction C(t)/C0 = exp(-k t). */
export function remainingFraction(k: number, days: number) {
  positive(k)
  if (!Number.isFinite(days) || days < 0) throw new RangeError('Expected a non-negative time')
  return Math.exp(-k * days)
}

export interface HfStoichiometry {
  releasedFAtoms: number
  releasedFMassFraction: number
  h2MolPerMolPfas: number
  h2MassFraction: number
}

/**
 * Idealised hydrodefluorination of R-F + H2 -> R-H + HF:
 * one H2 supplies one H to the molecule and one H to HF, so H2 = released F / 2.
 */
export function hfStoichiometry(
  fAtomsPerMolecule = 15,
  releasedFraction = 0.83,
  molarMassPfas = 414.06,
): HfStoichiometry {
  positive(fAtomsPerMolecule, molarMassPfas)
  if (!Number.isFinite(releasedFraction) || releasedFraction < 0 || releasedFraction > 1) {
    throw new RangeError('Expected a released fraction from 0 to 1')
  }
  const releasedFAtoms = fAtomsPerMolecule * releasedFraction
  const releasedFMassFraction = (releasedFAtoms * ATOMIC_MASS.F) / molarMassPfas
  const h2MolPerMolPfas = releasedFAtoms / 2
  const h2MassFraction = (h2MolPerMolPfas * H2_MOLAR_MASS) / molarMassPfas
  return { releasedFAtoms, releasedFMassFraction, h2MolPerMolPfas, h2MassFraction }
}

/** Palladium cost of a membrane: loading [g/m²] / 1000 × price [$/kg], in $/m². */
export function palladiumCostUsdPerM2(loadingGPerM2: number, pricePerKg = 50000) {
  if (!Number.isFinite(loadingGPerM2) || loadingGPerM2 < 0) {
    throw new RangeError('Expected a non-negative palladium loading')
  }
  positive(pricePerKg)
  return (loadingGPerM2 / 1000) * pricePerKg
}
