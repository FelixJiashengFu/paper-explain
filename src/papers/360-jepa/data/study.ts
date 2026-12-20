import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: '360-jepa',
  category: 'computer-vision',
  categoryLabel: {
    zh: '计算机视觉与几何',
    en: 'Computer Vision & Geometry',
  },
  categoryShortLabel: {
    zh: '视觉',
    en: 'Vision',
  },
  badge: 'arXiv',
  date: '2026-12-14',
  addedAt: '2026-12-20T01:17:03.859Z',
  venue: 'arXiv:2612.22573v2 [cs.CV] · Preprint',
  license: 'arXiv non-exclusive',
  doi: '10.48550/arXiv.2612.22573',
  doiUrl: 'https://arxiv.org/abs/2612.22573v2',
  title: {
    zh: '360°-JEPA 如何让旋转后的全景图认出同一条光线？',
    en: '360°-JEPA: Latent Prediction Is All You Need',
  },
  originalTitle: '360°-JEPA: Latent Prediction Is All You Need',
  authors:
    'Yao Zhang, Shijie Lian, Bin Yu, Haishan Liu, Changti Wu, Hang Phung, Zheng Hu, Ruoqi Yang, Tao Luo, Kai Hu, Yichao Du, Zhirui Zhang, Zhaoyang Zeng, Yu Wu, Kai Chen',
  affiliation: {
    zh: '武汉大学、中关村学院、DeepCybo 等',
    en: 'Wuhan University, Zhongguancun Academy, DeepCybo and collaborators',
  },
  summary: {
    zh: '全景相机原地旋转时，同一把椅子可能从图像中央移向极区，在平面上被拉长。360°-JEPA 用三维射线找到对应位置，让学生网络学习教师网络看到的特征。DINOv3-L 采用概率目标后，旋转分割 mIoU 从 46.08% 提高到 51.54%。',
    en: 'A chair stretches as a panorama rotates it from the equator toward a pole. 360°-JEPA matches the same physical ray across views and asks a student network to predict teacher features. With probabilistic targets, rotated segmentation mIoU rises from 46.08% to 51.54% on DINOv3-L.',
  },
  highlights: {
    zh: [
      'Hugging Face 日榜第 1 名',
      '转动球面上的纬线，观察展开图接缝、极区与面积变化',
      '拆分目标形式和坐标对齐对语义分割、深度估计的影响',
    ],
    en: [
      'Hugging Face · #1 Paper of the day',
      'Tilt a latitude circle and inspect seams, poles and area distortion',
      'Separate target type from frame alignment for segmentation and depth',
    ],
  },
  metrics: [
    {
      value: {
        zh: '85k',
        en: '85k',
      },
      label: {
        zh: '全景图数量（约）',
        en: 'Panoramas (approx.)',
      },
    },
    {
      value: {
        zh: '2,656',
        en: '2,656',
      },
      label: {
        zh: '更新步数',
        en: 'Updates',
      },
    },
    {
      value: {
        zh: '51.54%',
        en: '51.54%',
      },
      label: {
        zh: 'P-Cross 旋转 mIoU',
        en: 'P-Cross rotated mIoU',
      },
    },
    {
      value: {
        zh: '78.19%',
        en: '78.19%',
      },
      label: {
        zh: 'C-Cross 深度 δ₁',
        en: 'C-Cross depth δ₁',
      },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  {
    id: 'overview',
    label: {
      zh: '概览',
      en: 'Overview',
    },
  },
  {
    id: 'rays',
    label: {
      zh: '同一条光线有两组坐标',
      en: 'One ray, two coordinate systems',
    },
  },
  {
    id: 'projection',
    label: {
      zh: '把一条纬线转向极区',
      en: 'Tilt a latitude toward the pole',
    },
  },
  {
    id: 'contrast',
    label: {
      zh: '坐标和目标各自贡献多少？',
      en: 'Separate alignment from target type',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '从一张图到真实相机',
      en: 'From a panorama to a real camera',
    },
  },
]

export const fullText = 'https://arxiv.org/pdf/2612.22573v2'
export const community = 'https://huggingface.co/papers/2612.22573'
export const bibtex = `@misc{zhang2026panorama,
  title = {{360{$^\\circ$}-JEPA: Latent Prediction Is All You Need}},
  author = {Zhang, Yao and Lian, Shijie and Yu, Bin and Liu, Haishan and Wu, Changti and Phung, Hang and Hu, Zheng and Yang, Ruoqi and Luo, Tao and Hu, Kai and Du, Yichao and Zhang, Zhirui and Zeng, Zhaoyang and Wu, Yu and Chen, Kai},
  year = {2026},
  eprint = {2612.22573v2},
  archivePrefix = {arXiv},
  primaryClass = {cs.CV},
  doi = {10.48550/arXiv.2612.22573},
  url = {https://arxiv.org/abs/2612.22573v2}
}`
