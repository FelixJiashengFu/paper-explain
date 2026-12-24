// Values printed in the main text. Table 1 is not transcribed here.
export const isomers = [
  { name: 'PO₂EtTMR', role: 'parent', epsilon: 71100, phi: 0.207 },
  { name: 'PO₂EtoO6R', role: 'ortho', epsilon: 146000, phi: 0.369 },
  { name: 'PO₂EtpO6R', role: 'para', epsilon: 40900, phi: 0.014 },
] as const

/** Brightness booster factors, oO6R over TMR, in the order of the bridging group's electron demand. */
export const boosters = [
  { bridge: 'O', factor: 0.016 },
  { bridge: 'S', factor: 0.024 },
  { bridge: 'P(=O)', factor: 2.6 },
  { bridge: 'P(=S)', factor: 3.7 },
  { bridge: 'P(=O)OEt', factor: 3.7 },
  { bridge: 'S=O', factor: 4.7 },
  { bridge: 'C=O', factor: 242 },
] as const

/** Sulfone dye: prediction made before synthesis, then the measurement. */
export const sulfone = {
  parent: { epsilon: 95000, phi: 0.073, emission: 742 },
  predicted: { brightness: 30000, brightnessError: 20000, phi: 0.2, phiError: 0.1, emission: 720, emissionError: 10 },
  measured: { brightness: 35400, phi: 0.246, emission: 716 },
} as const
