// Celada et al., Advanced Functional Materials e79780 (2026).
// Stoichiometry of cellulose succinylation plus illustrative densification and scattering models.

/** Molar mass of one succinyl group C4H4O3 actually added per substituted OH, g/mol. */
export const SUCCINYL_GROUP = 100.07
/** Molar mass of one anhydroglucose unit C6H10O5, g/mol. */
export const ANHYDROGLUCOSE = 162.14
/** Illustrative density of fully dense cellulose, g/cm3. */
export const CELLULOSE_DENSITY = 1.5

function positive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be a positive finite number')
}

function nonNegative(value: number, name: string) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(name + ' must be a non-negative finite number')
}

/**
 * Ideal mass gain per substituted hydroxyl:
 * ds * M(C4H4O3) / M(C6H10O5), returned as a fraction (0.617 at ds = 1).
 */
export function succinylationMassGain(ds: number) {
  nonNegative(ds, 'ds')
  return (ds * SUCCINYL_GROUP) / ANHYDROGLUCOSE
}

/** Inverse of succinylationMassGain: degree of substitution from a mass gain in [0, inf). */
export function dsFromGain(gain: number) {
  nonNegative(gain, 'gain')
  return (gain * ANHYDROGLUCOSE) / SUCCINYL_GROUP
}

/** Porosity phi = 1 - rho / rho_cellulose; 0 is fully dense, 1 is empty. */
export function porosity(densityGcm3: number, celluloseDensity = CELLULOSE_DENSITY) {
  positive(densityGcm3, 'densityGcm3')
  positive(celluloseDensity, 'celluloseDensity')
  if (densityGcm3 > celluloseDensity) {
    throw new RangeError('densityGcm3 cannot exceed the cellulose skeleton density')
  }
  return 1 - densityGcm3 / celluloseDensity
}

/** Specific strength sigma / rho, in MPa/(g/cm3), numerically equal to kN m/kg. */
export function specificStrength(strengthMPa: number, densityGcm3: number) {
  positive(strengthMPa, 'strengthMPa')
  positive(densityGcm3, 'densityGcm3')
  return strengthMPa / densityGcm3
}

/**
 * Illustrative Beer-Lambert scattering model: T = exp(-mu * d).
 * mu in 1/um, thickness d in um. T = 1 when either argument is zero.
 */
export function transmittance(scatterPerUm: number, thicknessUm: number) {
  nonNegative(scatterPerUm, 'scatterPerUm')
  nonNegative(thicknessUm, 'thicknessUm')
  return Math.exp(-scatterPerUm * thicknessUm)
}
