import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const id = '2612.21769v2'
export const meta: PaperCatalogItem = {
  slug: 'pull-push-vq',
  category: 'computer-vision',
  categoryLabel: { zh: '计算机视觉与几何', en: 'Computer Vision & Geometry' },
  categoryShortLabel: { zh: '视觉', en: 'Vision' },
  badge: 'PPVQ',
  date: '2026-12-15',
  addedAt: '2026-12-24T05:01:00Z',
  venue: 'arXiv · cs.AI · v2',
  license: 'CC BY 4.0',
  doi: '10.48550/arXiv.2612.21769',
  doiUrl: 'https://arxiv.org/abs/' + id,
  title: {
    zh: '去掉两项辅助损失后，怎样让码本里的每个码都学到东西？',
    en: 'How can every code learn once the auxiliary losses are gone?',
  },
  originalTitle: 'Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses',
  authors: 'Joowon Kim, Jung Hyun Lee, Joonsuk Park, Eunho Yang & Jeonghoon Kim',
  affiliation: {
    zh: 'NAVER Cloud · 韩国科学技术院（KAIST）· 里士满大学 · AITRICS',
    en: 'NAVER Cloud · KAIST · University of Richmond · AITRICS',
  },
  summary: {
    zh: '图像分词器把每个编码特征换成码本中最近的一个码。选码不可导，所以过去要靠两项辅助损失训练码本。PPVQ 只改反向传播，让重建损失的梯度传到所有码：有利于重建的码被拉近，不利的被推远。这一页用五个一维的码重算式 (11) 和 (12)，再核对论文报告的降幅。',
    en: 'An image tokenizer replaces each encoder feature with the nearest code in a codebook. That choice has no gradient, so two auxiliary losses usually train the codebook. PPVQ changes only the backward pass and sends the reconstruction gradient to every code. Codes that would help are pulled closer and the others are pushed away. This page evaluates Eqs. (11) and (12) for five one-dimensional codes and checks the reported gains.',
  },
  highlights: {
    zh: ['拖动特征与目标，看每个码被拉近还是推远', '调高 τ，看远处的码怎样失去梯度', '对照有无引导时的 gFID 降幅'],
    en: ['Move the feature and target to pull or push each code', 'Raise τ until distant codes lose their gradient', 'Compare gFID gains with and without guidance'],
  },
  metrics: [
    ['19.8% → 100%', '无辅助损失时码本使用率', 'Codebook use, no auxiliary loss'],
    ['18–30%', '联合训练 gFID 降幅 · 无引导', 'Joint gFID reduction, no guidance'],
    ['1.306 → 1.269', 'rFID · FVQ 16K 码本', 'rFID, FVQ with 16K codes'],
    ['87%', 'τ = 16 时闲置的码', 'Unused codes at τ = 16'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://arxiv.org/pdf/' + id

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'gradient', label: { zh: '辅助损失和重建目标一致吗？', en: 'Do the auxiliary losses help?' } },
  { id: 'lab', label: { zh: '拉近，还是推远？', en: 'Pull closer or push away?' } },
  { id: 'results', label: { zh: '提升有多大', en: 'How large is the gain?' } },
  { id: 'limits', label: { zh: '适用范围', en: 'Limits' } },
]

export const bibtex = `@article{Kim2026PullPush,
  author = {Kim, Joowon and Lee, Jung Hyun and Park, Joonsuk and Yang, Eunho and Kim, Jeonghoon},
  title = {Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses},
  journal = {arXiv preprint arXiv:2612.21769},
  year = {2026},
  doi = {10.48550/arXiv.2612.21769},
  url = {https://arxiv.org/abs/2612.21769v2}
}`
