// arXiv:2612.21769v2. Lower is better for rFID and gFID.
/** Table 1, ImageNet 256 × 256 reconstruction. */
export const reconstruction = [
  { backbone: 'IBQ', codes: 16384, before: 1.374, after: 1.341 },
  { backbone: 'FVQ', codes: 16384, before: 1.306, after: 1.269 },
  { backbone: 'FVQ', codes: 262144, before: 1.013, after: 0.983 },
] as const

/** Table 4, joint training with GEAR. free: without classifier-free guidance. */
export const joint = [
  { model: 'GEAR-B · 111M', stage: 1, free: [26.5, 21.8], guided: [9.9, 8.76] },
  { model: 'GEAR-L · 343M', stage: 1, free: [18.6, 13.1], guided: [4.91, 4.03] },
  { model: 'GEAR-XL · 775M', stage: 1, free: [15.9, 11.5], guided: [4.02, 3.43] },
  { model: 'GEAR-L · 343M', stage: 2, free: [13.7, 9.51], guided: [3.66, 3.45] },
] as const

/** Table 5, PPVQ-FVQ with 16K codes. */
export const temperatures = [
  { tau: 0.5, rfid: 1.263 },
  { tau: 1, rfid: 1.269 },
  { tau: 4, rfid: 1.328 },
  { tau: 16, rfid: 1.917 },
] as const

/** Table 6. Mean cosine with the reconstruction gradient, then the share of images made worse. */
export const alignment = [
  { model: 'VQ', codebook: 0.14, commit: -0.25, worseCodebook: 64.8, worseEncoder: 84.0 },
  { model: 'FVQ', codebook: 0.16, commit: -0.21, worseCodebook: 94.9, worseEncoder: 71.1 },
  { model: 'IBQ', codebook: 0.08, commit: -0.19, worseCodebook: 93.2, worseEncoder: 78.3 },
] as const
