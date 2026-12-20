// Supplementary Table 1. Calendar years BP, younger and older endpoints (2σ), mean coverage.
export const specimens = [
  ['CuzoulVers', 22440, 22970, 0.91],
  ['StGermain', 18730, 19530, 0.61],
  ['Lafaye', 18270, 18830, 0.54],
  ['Chancelade', 18200, 18640, 0.5],
  ['Lalinde', 15170, 15550, 0.56],
  ['RocCave', 12840, 13320, 7.01],
] as const

// Supplementary Table 9 uses its own date BP field, not the midpoints in Table 1.
export const sites = [
  { name: 'Chancelade', pulse: 3, bp: 18490, g: 24.384, sd: 8.787, published: 19197.14 },
  { name: 'Lafaye', pulse: 3, bp: 18540, g: 17.782, sd: 10.912, published: 19055.68 },
  { name: 'ElMiron', pulse: 3, bp: 18780, g: 6.966, sd: 2.762, published: 18982.01 },
  { name: 'StGermain', pulse: 3, bp: 19090, g: 12.976, sd: 4.411, published: 19466.3 },
  { name: 'RocCave', pulse: 4, bp: 13120, g: 40.624, sd: 14.055, published: 14298.1 },
  { name: 'Oberkassel', pulse: 4, bp: 13410, g: 17.216, sd: 3.66423, published: 13909.3 },
  { name: 'Bichon', pulse: 4, bp: 13696, g: 19.443, sd: 7.064, published: 14259.8 },
  { name: 'BalmaGuilanya', pulse: 4, bp: 12450, g: 65.928, sd: 28.376, published: 14361.9 },
]
