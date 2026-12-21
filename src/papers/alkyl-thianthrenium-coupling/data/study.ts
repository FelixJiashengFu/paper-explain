import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41557-026-02323-2'
const originalTitle = 'Access to alkylthianthrenium salts for challenging O-, N- and C-alkylation'

export const meta: PaperCatalogItem = {
  slug: 'alkyl-thianthrenium-coupling',
  category: 'organic-synthesis',
  categoryLabel: { zh: '有机合成', en: 'Organic synthesis' },
  categoryShortLabel: { zh: '有机合成', en: 'Synthesis' },
  badge: 'TT⁺',
  date: '2026-12-16',
  addedAt: '2026-12-21T00:25:19Z',
  venue: 'Nature Chemistry',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '烷基噻蒽鎓盐如何把拥挤的小环接到氧、氮和碳上？',
    en: 'How alkylthianthrenium salts connect crowded rings to O, N and C',
  },
  originalTitle,
  authors: 'Yuanhao Xie, Yazhinimuthu C M & Tobias Ritter',
  affiliation: {
    zh: '马克斯·普朗克煤炭研究所、亚琛工业大学有机化学研究所',
    en: 'Max-Planck-Institut für Kohlenforschung and Institute of Organic Chemistry, RWTH Aachen University',
  },
  summary: {
    zh: '把环丙基上的甲基换成氟，同一条高价碘路线的制盐产率从 11% 跳到 97%。作者利用自由基极性互补的两条路线，把羧酸转成可分离的烷基噻蒽鎓盐，再用光催化把小环接到复杂分子上。',
    en: 'Replacing methyl with fluorine on a cyclopropyl radical raised the NMR yield of salt formation from 11% to 97% along one hypervalent iodine route. Two routes tailored to radical polarity turn carboxylic acids into isolable salts for photocatalytic coupling to complex molecules.',
  },
  highlights: {
    zh: ['对照图 2c 六组制盐实验', '调节亲电性分界，检查路线选择', '追踪图 3 的季碳和立方烷醚'],
    en: ['Compare six pairs of yields in Fig. 2c', 'Test a polarity threshold against both routes', 'Trace a quaternary carbon and a cubyl ether in Fig. 3'],
  },
  metrics: [
    ['≈ 1.1 eV', '自由基亲电性分界', 'Radical polarity crossover'],
    ['12.4', 'Barton 路线量子产率 Φ', 'Barton quantum yield Φ'],
    ['69%', '叔–仲碳偶联 · rac-36a', '3°–2° coupling · rac-36a'],
    ['32%', '立方烷醚 · 43', 'Cubyl ether · 43'],
  ].map(([value, zh, en]) => ({ label: { zh, en }, value: { zh: value, en: value } })),
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'mechanism', label: { zh: '为何先制盐再断键？', en: 'Why make a salt?' } },
  { id: 'polarity', label: { zh: '用自由基极性选路线', en: 'Choosing a route' } },
  { id: 'scope', label: { zh: '从小环到立方烷醚', en: 'From rings to ethers' } },
  { id: 'limits', label: { zh: '适用范围与证据', en: 'Scope and evidence' } },
]

export const bibtex = `@article{Xie2026thianthrenium,
  author = {Xie, Yuanhao and {C M}, Yazhinimuthu and Ritter, Tobias},
  title = {Access to alkylthianthrenium salts for challenging {O}-, {N}- and {C}-alkylation},
  journal = {Nature Chemistry},
  year = {2026},
  doi = {${doi}},
  url = {https://doi.org/${doi}}
}`

// Fig. 2c. Numbers link radicals to the salt structures in Table 1.
// The entry '<5' is a reporting limit, never a substituted measurement.
export const radicals = [
  { id: '16', zh: '1-甲基环丙基', en: '1-Methylcyclopropyl', omega: 0.93, pida: 11, barton: 80 },
  { id: '29', zh: '甲酯取代立方烷基', en: 'Cubyl bearing CO₂Me', omega: 1.09, pida: 15, barton: 75 },
  { id: '15', zh: '1-氟环丙基', en: '1-Fluorocyclopropyl', omega: 1.20, pida: 97, barton: '<5' },
  { id: '23', zh: '1-氰基环丁基', en: '1-Cyanocyclobutyl', omega: 1.54, pida: 93, barton: '<5' },
  { id: '21', zh: '1-甲氧羰基环丙基', en: '1-(Methoxycarbonyl)cyclopropyl', omega: 1.64, pida: 54, barton: '<5' },
  { id: '20', zh: '1-氰基环丙基', en: '1-Cyanocyclopropyl', omega: 1.74, pida: 65, barton: '<5' },
] as const

export const couplings = [
  { bond: 'C–C', id: '33', yield: 41, zh: 'DPP-IV 抑制剂衍生物接入 1-氰基环丙基', en: 'A DPP-IV inhibitor derivative gains a 1-cyanocyclopropyl group' },
  { bond: 'C–C', id: '34', yield: 33, zh: '氟马西尼衍生物接入 1-氟环丙基', en: 'A flumazenil derivative gains a 1-fluorocyclopropyl group' },
  { bond: 'C–C', id: '35', yield: 62, zh: '塞来昔布衍生物与双环片段偶联，使用镍', en: 'Nickel couples a celecoxib derivative to a bicyclic fragment' },
  { bond: 'C–C', id: 'rac-36', yield: 55, zh: '吡咯烷与 1-氰基环丙基相连', en: 'Pyrrolidine couples to 1-cyanocyclopropyl' },
  { bond: 'C–C', id: 'rac-36a', yield: 69, zh: '吡咯烷与 1-三氟甲基环丙基相连', en: 'Pyrrolidine couples to 1-(trifluoromethyl)cyclopropyl' },
  { bond: 'C–N', id: '37', yield: 70, zh: '噁唑烷酮的氮接入 1-甲基环丙基', en: 'An oxazolidinone nitrogen gains a 1-methylcyclopropyl group' },
  { bond: 'C–N', id: '38', yield: 42, zh: '西洛他唑的内酰胺氮接入 1-氟环丙基', en: 'Cilostazol gains a 1-fluorocyclopropyl group at its lactam nitrogen' },
  { bond: 'C–N', id: '39', yield: 54, zh: '磺酰胺的氮与氧杂双环的桥头碳相连', en: 'A sulfonamide nitrogen bonds to an oxabicyclic bridgehead' },
  { bond: 'C–N', id: '40', yield: 90, zh: '克唑替尼衍生物的氮与氧杂双环的桥头碳相连', en: 'An amino group on a crizotinib derivative bonds to an oxabicyclic bridgehead' },
  { bond: 'C–O', id: '41', yield: 56, zh: '奋乃静的醇羟基接入含氯双环戊基', en: 'Perphenazine forms a chlorinated bicyclopentyl ether' },
  { bond: 'C–O', id: '42', yield: 41, zh: '受保护的半乳糖接入含氟双环戊基', en: 'Protected galactose forms a fluorinated bicyclopentyl ether' },
  { bond: 'C–O', id: '43', yield: 32, zh: '依折麦布衍生物的仲醇形成拥挤的立方烷醚', en: 'The secondary alcohol of an ezetimibe derivative forms a congested cubyl ether' },
  { bond: 'C–O', id: '44', yield: 62, zh: '香草醇的酚羟基成醚，苄醇保留', en: 'Vanillyl alcohol reacts at its phenol and retains the benzylic alcohol' },
] as const
