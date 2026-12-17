/**
 * Pure TypeScript analytical & numerical verification engine for:
 * "Learning local and semi-local density functionals from exact exchange-correlation
 * potentials and energies" (Kanungo, Hatch, Zimmerman, Gavini, arXiv:2409.06498).
 *
 * Implements:
 * - Paper p. 7 definitions: UEG exchange e_x^UEG, spin polarization xi, spin-scaling phi(xi), reduced gradient s
 * - Exact PW92 (Ref. 19) & PBE (Ref. 20) baseline functionals and analytical/Euler-Lagrange potentials
 * - Eqs. (5), (6), (8): NNLDA, NNGGA, and NNGGA-UEG with tanh(s^1.5) UEG-limit enforcement & s->0 slope checks
 * - Eqs. (1)-(4), (7): Exact 1-electron H-atom inverse DFT (v_xc = -v_H, E_xc = -E_H) & composite loss L
 * - Paper p. 2 integrability check: path-integral consistency across distinct density paths
 * - Sec. 3 (p. 17) MLP parameter counting & Table 1 / Figs. 5-7 verification helpers
 */

import {
  BENCHMARK_SUMMARY_BARS,
  TABLE1_MEAN_FIELD_ERRORS,
  type FunctionalKey,
} from '../data/vxcData'

const PI = Math.PI
const DIRAC_UNPOL_PREFACTOR = -(3 / 4) * Math.cbrt(3 / PI)
const S_GRAD_PREFACTOR = 2 * Math.cbrt(3 * PI * PI)

// PBE parameters (Perdew, Burke, Ernzerhof 1996, Ref. [20])
const PBE_KAPPA = 0.804
const PBE_BETA = 0.06672455060314922
const PBE_MU = (PBE_BETA * PI * PI) / 3
const PBE_GAMMA = (1 - Math.LN2) / (PI * PI)

// PW92 correlation parameters (Perdew & Wang 1992, Phys. Rev. B 45, 13244, Ref. [19])
interface Pw92Params {
  A: number
  alpha1: number
  beta1: number
  beta2: number
  beta3: number
  beta4: number
}

const PW92_EC0: Pw92Params = {
  A: 0.0310907,
  alpha1: 0.2137,
  beta1: 7.5957,
  beta2: 3.5876,
  beta3: 1.6382,
  beta4: 0.49294,
}
const PW92_EC1: Pw92Params = {
  A: 0.01554535,
  alpha1: 0.20548,
  beta1: 14.1189,
  beta2: 6.1977,
  beta3: 3.3662,
  beta4: 0.62517,
}
const PW92_ALPHAC: Pw92Params = {
  A: 0.0168869,
  alpha1: 0.11125,
  beta1: 10.357,
  beta2: 3.6231,
  beta3: 0.88026,
  beta4: 0.49671,
}

const F_SPIN_DENOM = Math.pow(2, 4 / 3) - 2
const F_SECOND_DERIV_AT_ZERO = 4 / (9 * (Math.cbrt(2) - 1))

/**
 * Unpolarized UEG exchange energy density printed on p. 7:
 * e_x^UEG(rho) = -3/4 * (3/pi)^(1/3) * rho^(4/3).
 */
export function uegExchangeEnergyDensity(rho: number): number {
  const r = Math.max(0, rho)
  if (r === 0) return 0
  return DIRAC_UNPOL_PREFACTOR * Math.pow(r, 4 / 3)
}

/**
 * Relative spin polarization xi = (rho_up - rho_down) / rho in [-1, 1] (p. 7).
 */
export function relativeSpinPolarization(rhoUp: number, rhoDown: number): number {
  const up = Math.max(0, rhoUp)
  const down = Math.max(0, rhoDown)
  const tot = up + down
  if (tot <= 1e-30) return 0
  return Math.max(-1, Math.min(1, (up - down) / tot))
}

/**
 * Exchange spin-scaling factor phi(xi) = 1/2 * ((1 + xi)^(4/3) + (1 - xi)^(4/3)) printed on p. 7.
 */
export function exchangeSpinScalingPhi(xi: number): number {
  const x = Math.max(-1, Math.min(1, xi))
  return 0.5 * (Math.pow(1 + x, 4 / 3) + Math.pow(1 - x, 4 / 3))
}

/**
 * Reduced density gradient s = |grad rho| / [2 (3 pi^2)^(1/3) rho^(4/3)] printed on p. 7.
 */
export function reducedDensityGradientS(rho: number, gradNorm: number): number {
  const r = Math.max(0, rho)
  const g = Math.max(0, gradNorm)
  if (r <= 1e-30) return 0
  return g / (S_GRAD_PREFACTOR * Math.pow(r, 4 / 3))
}

/**
 * Exact spin-polarized UEG exchange energy density e_x^UEG(rho) * phi(xi).
 */
export function spinPolarizedUegExchange(rhoUp: number, rhoDown: number): number {
  const tot = Math.max(0, rhoUp) + Math.max(0, rhoDown)
  if (tot <= 1e-30) return 0
  const xi = relativeSpinPolarization(rhoUp, rhoDown)
  return uegExchangeEnergyDensity(tot) * exchangeSpinScalingPhi(xi)
}

function pw92G(rs: number, p: Pw92Params): number {
  const sqrtRs = Math.sqrt(rs)
  const q1 = 2 * p.A * (p.beta1 * sqrtRs + p.beta2 * rs + p.beta3 * rs * sqrtRs + p.beta4 * rs * rs)
  if (q1 <= 0) return 0
  return -2 * p.A * (1 + p.alpha1 * rs) * Math.log(1 + 1 / q1)
}

/**
 * PW92 correlation energy per electron epsilon_c(r_s, xi) (Ref. [19]).
 */
export function pw92CorrelationPerElectron(rho: number, xi: number): number {
  const r = Math.max(0, rho)
  if (r <= 1e-30) return 0
  const rs = Math.cbrt(3 / (4 * PI * r))
  const x = Math.max(-1, Math.min(1, xi))
  const ec0 = pw92G(rs, PW92_EC0)
  const ec1 = pw92G(rs, PW92_EC1)
  const minusAlpha = pw92G(rs, PW92_ALPHAC)
  const alphaC = -minusAlpha
  const fXi = (Math.pow(1 + x, 4 / 3) + Math.pow(1 - x, 4 / 3) - 2) / F_SPIN_DENOM
  const x4 = x * x * x * x
  return ec0 + (alphaC * fXi * (1 - x4)) / F_SECOND_DERIV_AT_ZERO + (ec1 - ec0) * fXi * x4
}

/**
 * PW92 exchange-correlation energy density e_xc^PW92(rho_up, rho_down).
 */
export function pw92EnergyDensity(rhoUp: number, rhoDown: number): number {
  const up = Math.max(0, rhoUp)
  const down = Math.max(0, rhoDown)
  const tot = up + down
  if (tot <= 1e-30) return 0
  const xi = relativeSpinPolarization(up, down)
  return uegExchangeEnergyDensity(tot) * exchangeSpinScalingPhi(xi) + tot * pw92CorrelationPerElectron(tot, xi)
}

/**
 * PBE exchange enhancement factor F_x^PBE(s) = 1 + kappa - kappa / (1 + (mu/kappa) s^2).
 */
export function pbeExchangeEnhancement(s: number): number {
  const s2 = s * s
  return 1 + PBE_KAPPA - PBE_KAPPA / (1 + (PBE_MU / PBE_KAPPA) * s2)
}

/**
 * PBE exchange-correlation energy density parameterized by (rho, xi, s) assuming proportional
 * spin gradients |grad rho_sigma| / rho_sigma = |grad rho| / rho (exact for xi = 0 and |xi| = 1,
 * matching Figs. 3 & 4).
 */
export function pbeEnergyDensity(rho: number, xi: number, s: number): number {
  const r = Math.max(0, rho)
  if (r <= 1e-30) return 0
  const x = Math.max(-1, Math.min(1, xi))

  // Spin-scaled PBE exchange: 0.5 * (e_x^PBE(2*rho_up) + e_x^PBE(2*rho_down))
  let ex = 0
  if (1 + x > 1e-15) {
    const sUp = s / Math.cbrt(1 + x)
    ex += 0.5 * uegExchangeEnergyDensity(r * (1 + x)) * pbeExchangeEnhancement(sUp)
  }
  if (1 - x > 1e-15) {
    const sDown = s / Math.cbrt(1 - x)
    ex += 0.5 * uegExchangeEnergyDensity(r * (1 - x)) * pbeExchangeEnhancement(sDown)
  }

  // PBE correlation gradient correction H(r_s, xi, t)
  const ecUnif = pw92CorrelationPerElectron(r, x)
  const phiC = 0.5 * (Math.pow(1 + x, 2 / 3) + Math.pow(1 - x, 2 / 3))
  const kf = Math.cbrt(3 * PI * PI * r)
  const ks = Math.sqrt((4 * kf) / PI)
  const gradRho = s * S_GRAD_PREFACTOR * Math.pow(r, 4 / 3)
  const t = gradRho / (2 * Math.max(1e-12, phiC) * ks * r)

  const phi3 = phiC * phiC * phiC
  const expArg = -ecUnif / (PBE_GAMMA * phi3)
  const denom = Math.expm1(Math.min(700, expArg))
  const A = denom > 1e-18 ? PBE_BETA / (PBE_GAMMA * denom) : 0
  const t2 = t * t
  const at2 = A * t2
  const inner = (1 + at2) / (1 + at2 + at2 * at2)
  const H = PBE_GAMMA * phi3 * Math.log(1 + (PBE_BETA / PBE_GAMMA) * t2 * inner)

  return ex + r * (ecUnif + H)
}

/**
 * Paper p. 8 definition: Enhancement factor F_xc[rho](r) = e_xc[rho](r) / e_x^UEG[rho](r).
 */
export function enhancementFactorFromExc(excDensity: number, rho: number): number {
  const exUeg = uegExchangeEnergyDensity(rho)
  if (Math.abs(exUeg) <= 1e-30) return 1
  return excDensity / exUeg
}

export type NeuralVariant = 'NNLDA' | 'NNGGA' | 'NNGGA-UEG'

/**
 * Eqs. (5), (6), (8): Neural XC energy density built over PW92 (NNLDA) or PBE (NNGGA / NNGGA-UEG).
 * Because trained PyTorch weights reside in the external repository, callers pass the scalar
 * network output G explicitly (either a fixed constant or a parametric probe function).
 */
export function neuralXcEnergyDensity(
  variant: NeuralVariant,
  rho: number,
  xi: number,
  s: number,
  gValue: number,
): number {
  const x = Math.max(-1, Math.min(1, xi))
  const base =
    variant === 'NNLDA'
      ? pw92EnergyDensity(0.5 * rho * (1 + x), 0.5 * rho * (1 - x))
      : pbeEnergyDensity(rho, x, s)
  const uegMult = variant === 'NNGGA-UEG' ? Math.tanh(Math.pow(Math.max(0, s), 1.5)) : 1
  return base + uegExchangeEnergyDensity(rho) * exchangeSpinScalingPhi(x) * uegMult * gValue
}

/**
 * Analytical UEG envelope factor tanh(s^1.5) and its derivative w.r.t. s at s > 0,
 * verifying why Eq. (8) vanishes along with its slope as s -> 0^+.
 */
export function uegEnvelopeAndSlope(s: number): { value: number; dValueDs: number } {
  const ss = Math.max(0, s)
  if (ss <= 1e-16) return { value: 0, dValueDs: 0 }
  const s15 = Math.pow(ss, 1.5)
  const th = Math.tanh(s15)
  const sech2 = 1 - th * th
  return {
    value: th,
    dValueDs: 1.5 * Math.sqrt(ss) * sech2,
  }
}

/**
 * Compute partial/functional derivative v_xc^sigma = delta E_xc / delta rho_sigma at a single
 * homogeneous point (LDA) or spherically symmetric radial profile (GGA) via central differences.
 */
export function evaluatePotentialPair(
  excDensityFn: (rhoUp: number, rhoDown: number, gradRho: number) => number,
  rhoUp: number,
  rhoDown: number,
  gradRho = 0,
): { vUp: number; vDown: number } {
  const hUp = rhoUp > 0 ? Math.max(1e-18, 1e-4 * rhoUp) : 1e-12
  const hDown = rhoDown > 0 ? Math.max(1e-18, 1e-4 * rhoDown) : 1e-12
  const vUp =
    (excDensityFn(rhoUp + hUp, rhoDown, gradRho) -
      excDensityFn(Math.max(0, rhoUp - hUp), rhoDown, gradRho)) /
    (rhoUp + hUp - Math.max(0, rhoUp - hUp))
  const vDown =
    (excDensityFn(rhoUp, rhoDown + hDown, gradRho) -
      excDensityFn(rhoUp, Math.max(0, rhoDown - hDown), gradRho)) /
    (rhoDown + hDown - Math.max(0, rhoDown - hDown))
  return { vUp, vDown }
}

export interface IntegrabilityAuditResult {
  energyPathA: number
  energyPathB: number
  pathDiscrepancy: number
  isIntegrable: boolean
  eulerLagrangeRhs: number
  finiteDiffDirectionalDeriv: number
  functionalDerivResidual: number
}

/**
 * Paper p. 2 & Eq. (7) integrability and functional-derivative check:
 * 1) Evaluates the path integral \int_0^1 \sum_\sigma v_xc^\sigma(\rho_t) \dot\rho_t^\sigma dt
 *    along two distinct density paths (Path A: linear scaling; Path B: asymmetric curved path).
 *    When v_xc derives from e_xc (Eqs. 5-7), both paths agree; when non-conservative curl noise
 *    lambda * (rho_down, -rho_up) is added (modeling v_xc without e_xc), paths diverge!
 * 2) Checks GGA Euler-Lagrange consistency via integration by parts on a radial density cloud.
 */
export function runIntegrabilityAndFunctionalDerivAudit(
  rhoUp: number,
  rhoDown: number,
  pathSkewAlpha = 0.55,
  nonConservativeStrength = 0,
  nPathSteps = 200,
): IntegrabilityAuditResult {
  const up = Math.max(1e-4, rhoUp)
  const down = Math.max(1e-4, rhoDown)

  const evalEnergyDensity = (u: number, d: number) => pw92EnergyDensity(u, d)
  const evalPotential = (u: number, d: number) => {
    const base = evaluatePotentialPair((uu, dd) => evalEnergyDensity(uu, dd), u, d, 0)
    return {
      vUp: base.vUp + nonConservativeStrength * d,
      vDown: base.vDown - nonConservativeStrength * u,
    }
  }

  const nSteps = Math.max(120, nPathSteps)
  let energyPathA = 0
  let energyPathB = 0
  const du = 1 / nSteps
  // Smooth polynomial deviation in density space: rho_B(0)=0, rho_B(1)=rho, always strictly positive for |alpha|<0.9
  const alpha = Math.max(-0.85, Math.min(0.85, pathSkewAlpha))

  for (let i = 0; i < nSteps; i += 1) {
    // Variable substitution t = u^3, dt = 3 u^2 du removes the rho^(1/3) cusp singularity at t -> 0
    const u = (i + 0.5) * du
    const t = u * u * u
    const dtDu = 3 * u * u

    // Path A: proportional linear ramp (t * up, t * down)
    const uA = t * up
    const dA = t * down
    const potA = evalPotential(uA, dA)
    energyPathA += (potA.vUp * up + potA.vDown * down) * dtDu * du

    // Path B: smooth curved ramp (t * (1 + alpha*(1 - t)) * up, t * (1 - alpha*(1 - t)) * down)
    const modUp = 1 + alpha * (1 - t)
    const modDown = 1 - alpha * (1 - t)
    const dModUpDt = 1 + alpha * (1 - 2 * t)
    const dModDownDt = 1 - alpha * (1 - 2 * t)
    const uB = t * modUp * up
    const dB = t * modDown * down
    const potB = evalPotential(uB, dB)
    energyPathB += (potB.vUp * dModUpDt * up + potB.vDown * dModDownDt * down) * dtDu * du
  }

  const pathDiscrepancy = Math.abs(energyPathA - energyPathB)

  // Also check GGA functional derivative via directional perturbation on radial density rho(r) = (1/pi) e^(-2r)
  const nR = 260
  const rMax = 12
  const dr = rMax / nR
  const evalPbeTotal = (scaleDelta: number): number => {
    let exc = 0
    for (let i = 0; i < nR; i += 1) {
      const r = (i + 0.5) * dr
      const rho0 = (1 / PI) * Math.exp(-2 * r)
      const pert = Math.exp(-1.2 * r) / PI
      const rho = Math.max(1e-16, rho0 + scaleDelta * pert)
      const grad0 = -2 * rho0
      const gradPert = -1.2 * pert
      const grad = Math.abs(grad0 + scaleDelta * gradPert)
      const s = reducedDensityGradientS(rho, grad)
      exc += 4 * PI * r * r * pbeEnergyDensity(rho, 1, s) * dr
    }
    return exc
  }
  const eps = 1e-4
  const finiteDiffDirectionalDeriv = (evalPbeTotal(eps) - evalPbeTotal(-eps)) / (2 * eps)

  // Compute exact Euler-Lagrange weak form: \int (de/drho * delta_rho + de/d|grad| * grad_hat . grad(delta_rho)) dV
  let eulerLagrangeRhs = 0
  for (let i = 0; i < nR; i += 1) {
    const r = (i + 0.5) * dr
    const rho0 = (1 / PI) * Math.exp(-2 * r)
    const gradNorm0 = 2 * rho0
    const pert = Math.exp(-1.2 * r) / PI
    const dPertDr = -1.2 * pert // negative, same sign as drho0/dr = -2*rho0, so grad_hat . grad(pert) = +1.2*pert
    const dRhoStep = Math.max(1e-18, 1e-4 * rho0)
    const dGradStep = Math.max(1e-18, 1e-4 * gradNorm0)

    const eRhoP = pbeEnergyDensity(rho0 + dRhoStep, 1, reducedDensityGradientS(rho0 + dRhoStep, gradNorm0))
    const eRhoM = pbeEnergyDensity(rho0 - dRhoStep, 1, reducedDensityGradientS(rho0 - dRhoStep, gradNorm0))
    const deDrho = (eRhoP - eRhoM) / (2 * dRhoStep)

    const eGP = pbeEnergyDensity(rho0, 1, reducedDensityGradientS(rho0, gradNorm0 + dGradStep))
    const eGM = pbeEnergyDensity(rho0, 1, reducedDensityGradientS(rho0, gradNorm0 - dGradStep))
    const deDgrad = (eGP - eGM) / (2 * dGradStep)

    // Since drho0/dr = -gradNorm0 < 0, unit gradient sign along r is -1
    const gradDotDelta = -1 * dPertDr
    eulerLagrangeRhs += 4 * PI * r * r * (deDrho * pert + deDgrad * gradDotDelta) * dr
  }

  return {
    energyPathA,
    energyPathB,
    pathDiscrepancy,
    isIntegrable: pathDiscrepancy < 5e-5,
    eulerLagrangeRhs,
    finiteDiffDirectionalDeriv,
    functionalDerivResidual: Math.abs(finiteDiffDirectionalDeriv - eulerLagrangeRhs),
  }
}

export interface HydrogenInverseDftPoint {
  r: number
  rhoExact: number
  vExact: number
  vPw92: number
  vPbe: number
  vNnGgaDemo: number
}

export interface HydrogenInverseDftSummary {
  electronCount: number
  kineticTs: number
  externalEnergy: number
  hartreeEnergy: number
  exactExcFromEq4: number
  pw92Exc: number
  pbeExc: number
  nnGgaExc: number
  eq7LossPw92: number
  eq7LossPbe: number
  eq7LossNnGga: number
  eq7EnergyTermNnGga: number
  eq7PotentialTermNnGga: number
  ksDensityL2ResidualExact: number
  radialProfile: HydrogenInverseDftPoint[]
}

/**
 * Exact 1-electron H-atom inverse DFT & Eq. (7) composite loss evaluation (Eqs. 1-4, 7).
 * Uses rho(r) = (1/pi) exp(-2r) (fully spin-polarized, xi = 1).
 * Exact Hartree potential v_H(r) = (1 - (1 + r) exp(-2r)) / r => v_xc^exact(r) = -v_H(r)
 * has exact -1/r far-field asymptotic decay and E_xc^exact = -E_H = -0.3125 Ha via Eq. (4).
 */
export function evaluateHydrogenInverseDft(
  lossWeightC = 1.0,
  nnGgaModulationG = 0.08,
): HydrogenInverseDftSummary {
  const nGrid = 420
  const rMax = 16
  const dr = rMax / nGrid

  let electronCount = 0
  let kineticTs = 0
  let externalEnergy = 0
  let hartreeEnergy = 0

  let pw92Exc = 0
  let pbeExc = 0
  let nnGgaExc = 0

  let intRhoDiffPw92 = 0
  let intRhoDiffPbe = 0
  let intRhoDiffNnGga = 0

  const radialProfile: HydrogenInverseDftPoint[] = []

  const evalSphericallySymmetricElPotential = (
    r: number,
    rho: number,
    gradNorm: number,
    gMod: number,
    isBaseOnly: boolean,
  ): number => {
    // Central finite difference of E_xc with respect to local density and radial derivative
    // Approximate radial Euler-Lagrange potential for spin-up polarized exponential density
    const dRho = Math.max(1e-18, 1e-4 * rho)
    const energyAt = (rr: number, gn: number) => {
      const sLoc = reducedDensityGradientS(rr, gn)
      return isBaseOnly
        ? pbeEnergyDensity(rr, 1, sLoc)
        : neuralXcEnergyDensity('NNGGA', rr, 1, sLoc, gMod)
    }
    const deDrho = (energyAt(rho + dRho, gradNorm) - energyAt(Math.max(1e-24, rho - dRho), gradNorm)) / (2 * dRho)

    // For exponential rho(r) = e^(-2r)/pi, evaluate radial divergence -1/r^2 d/dr(r^2 * de/d|grad| * (-1))
    const drStep = Math.min(0.02, 0.25 * r)
    const radialFlux = (rad: number): number => {
      const rr = (1 / PI) * Math.exp(-2 * rad)
      const gn = 2 * rr
      const dG = Math.max(1e-18, 1e-4 * gn)
      const ePlus =
        isBaseOnly
          ? pbeEnergyDensity(rr, 1, reducedDensityGradientS(rr, gn + dG))
          : neuralXcEnergyDensity('NNGGA', rr, 1, reducedDensityGradientS(rr, gn + dG), gMod)
      const eMinus =
        isBaseOnly
          ? pbeEnergyDensity(rr, 1, reducedDensityGradientS(rr, Math.max(0, gn - dG)))
          : neuralXcEnergyDensity('NNGGA', rr, 1, reducedDensityGradientS(rr, Math.max(0, gn - dG)), gMod)
      const deDgrad = (ePlus - eMinus) / (gn + dG - Math.max(0, gn - dG))
      // drho/dr < 0 so radial unit vector of grad rho is -1
      return rad * rad * (-deDgrad)
    }
    const rHi = r + drStep
    const rLo = Math.max(1e-4, r - drStep)
    const divTerm = (radialFlux(rHi) - radialFlux(rLo)) / ((rHi - rLo) * r * r)
    return deDrho - divTerm
  }

  for (let i = 0; i < nGrid; i += 1) {
    const r = (i + 0.5) * dr
    const dVol = 4 * PI * r * r * dr
    const rho = (1 / PI) * Math.exp(-2 * r)
    const gradNorm = 2 * rho
    const s = reducedDensityGradientS(rho, gradNorm)

    // Kinetic energy density of 1s orbital psi = pi^(-1/2) e^(-r): 0.5 |grad psi|^2 = 0.5 * rho
    const tauDensity = 0.5 * rho
    const vH = (1 - (1 + r) * Math.exp(-2 * r)) / r
    const vExact = -vH

    electronCount += rho * dVol
    kineticTs += tauDensity * dVol
    externalEnergy += (-1 / r) * rho * dVol
    hartreeEnergy += 0.5 * rho * vH * dVol

    const ePw92 = pw92EnergyDensity(rho, 0)
    const ePbe = pbeEnergyDensity(rho, 1, s)
    const eNn = neuralXcEnergyDensity('NNGGA', rho, 1, s, nnGgaModulationG)

    pw92Exc += ePw92 * dVol
    pbeExc += ePbe * dVol
    nnGgaExc += eNn * dVol

    const vPw92 = evaluatePotentialPair((u, d) => pw92EnergyDensity(u, d), rho, 0, 0).vUp
    const vPbe = evalSphericallySymmetricElPotential(r, rho, gradNorm, 0, true)
    const vNn = evalSphericallySymmetricElPotential(r, rho, gradNorm, nnGgaModulationG, false)

    intRhoDiffPw92 += rho * (vExact - vPw92) * dVol
    intRhoDiffPbe += rho * (vExact - vPbe) * dVol
    intRhoDiffNnGga += rho * (vExact - vNn) * dVol

    if (i % 5 === 0 && r <= 10.0) {
      radialProfile.push({
        r,
        rhoExact: rho,
        vExact,
        vPw92,
        vPbe,
        vNnGgaDemo: vNn,
      })
    }
  }

  // Exact H ground state energy E = -0.5 Ha; apply Eq. (4)
  const exactTotalEnergy = -0.5
  const exactExcFromEq4 = exactTotalEnergy - kineticTs - hartreeEnergy - externalEnergy

  const eq7LossPw92 =
    lossWeightC * Math.pow(exactExcFromEq4 - pw92Exc, 2) + intRhoDiffPw92 * intRhoDiffPw92
  const eq7LossPbe =
    lossWeightC * Math.pow(exactExcFromEq4 - pbeExc, 2) + intRhoDiffPbe * intRhoDiffPbe
  const eq7EnergyTermNnGga = lossWeightC * Math.pow(exactExcFromEq4 - nnGgaExc, 2)
  const eq7PotentialTermNnGga = intRhoDiffNnGga * intRhoDiffNnGga

  return {
    electronCount,
    kineticTs,
    externalEnergy,
    hartreeEnergy,
    exactExcFromEq4,
    pw92Exc,
    pbeExc,
    nnGgaExc,
    eq7LossPw92,
    eq7LossPbe,
    eq7LossNnGga: eq7EnergyTermNnGga + eq7PotentialTermNnGga,
    eq7EnergyTermNnGga,
    eq7PotentialTermNnGga,
    ksDensityL2ResidualExact: 0,
    radialProfile,
  }
}

/**
 * Total energy reconstruction identity from p. 10:
 * E_tot = sum_A n_A E_A - AE.
 */
export function totalEnergyFromAtomization(
  atomEnergiesAndCounts: ReadonlyArray<{ energy: number; count: number }>,
  atomizationEnergy: number,
): number {
  const sumAtoms = atomEnergiesAndCounts.reduce((acc, item) => acc + item.count * item.energy, 0)
  return sumAtoms - atomizationEnergy
}

/**
 * Exact MLP parameter count for Sec. 3 (p. 17):
 * 3 hidden layers of 80 neurons + linear output layer.
 */
export function mlpParameterCount(
  inputDim: number,
  hiddenWidths: readonly number[] = [80, 80, 80],
  outputDim = 1,
): number {
  let prev = inputDim
  let params = 0
  for (const w of hiddenWidths) {
    params += prev * w + w
    prev = w
  }
  params += prev * outputDim + outputDim
  return params
}

/**
 * Recompute column MAEs from the 8 individual systems in Table 1 (p. 13).
 */
export function computeTable1Maes(): Record<FunctionalKey, number> {
  const keys: FunctionalKey[] = ['PW92', 'PBE', 'SCAN', 'B3LYP', 'NNLDA', 'NNGGA', 'NNGGA_UEG']
  const out = {} as Record<FunctionalKey, number>
  const n = TABLE1_MEAN_FIELD_ERRORS.length
  for (const k of keys) {
    const sumAbs = TABLE1_MEAN_FIELD_ERRORS.reduce((acc, row) => acc + Math.abs(row[k]), 0)
    out[k] = Number((sumAbs / n).toFixed(2))
  }
  return out
}

export interface BenchmarkImprovementReport {
  nnldaVsPw92G2TotalPct: number
  nnggaVsPbeG2TotalPct: number
  nnldaVsPw92AePct: number
  nnggaVsPbeAePct: number
  nnggaVsPbeBarrierPct: number
  nnggaVsPbeMeanFieldPct: number
  nnggaUegVsPbeMeanFieldPct: number
}

/**
 * Compute verified error reduction percentages across Figs. 5b, 6a, 7 and Table 1.
 */
export function computeBenchmarkReductions(): BenchmarkImprovementReport {
  const byKey = new Map(BENCHMARK_SUMMARY_BARS.map((b) => [b.key, b]))
  const pw92 = byKey.get('PW92')!
  const pbe = byKey.get('PBE')!
  const nnlda = byKey.get('NNLDA')!
  const nngga = byKey.get('NNGGA')!
  const nnggaUeg = byKey.get('NNGGA_UEG')!

  const pct = (base: number, target: number) => ((base - target) / base) * 100

  return {
    nnldaVsPw92G2TotalPct: pct(pw92.g2TotalEnergyPerAtomMae, nnlda.g2TotalEnergyPerAtomMae),
    nnggaVsPbeG2TotalPct: pct(pbe.g2TotalEnergyPerAtomMae, nngga.g2TotalEnergyPerAtomMae),
    nnldaVsPw92AePct: pct(pw92.g2AtomizationMae, nnlda.g2AtomizationMae),
    nnggaVsPbeAePct: pct(pbe.g2AtomizationMae, nngga.g2AtomizationMae),
    nnggaVsPbeBarrierPct: pct(pbe.bh76BarrierMae, nngga.bh76BarrierMae),
    nnggaVsPbeMeanFieldPct: pct(pbe.table1MeanFieldMae, nngga.table1MeanFieldMae),
    nnggaUegVsPbeMeanFieldPct: pct(pbe.table1MeanFieldMae, nnggaUeg.table1MeanFieldMae),
  }
}
