// Supplementary Table 1, in order. One dimension count for each feature space.
export const features = [
  { zh: '注视', en: 'Gaze', dims: [1, 288] },
  { zh: '低级视觉', en: 'Low-level vision', dims: [8418, 8418] },
  { zh: '高级视觉', en: 'High-level vision', dims: [33, 33, 30, 637, 672, 160] },
  { zh: '运动控制', en: 'Motor', dims: [4] },
  { zh: '运动计划', en: 'Motor plans', dims: [160, 24, 24] },
  { zh: '路线进度', en: 'Route progression', dims: [12, 12, 8, 8, 43, 43] },
  { zh: '目的地', en: 'Goal', dims: [97, 97, 337] },
  { zh: '路径整合', en: 'Path integration', dims: [97, 97, 12, 12, 50, 10] },
  { zh: '认知地图', en: 'Cognitive map', dims: [6579, 336, 8, 2, 8, 2, 1042, 160, 160] },
]
