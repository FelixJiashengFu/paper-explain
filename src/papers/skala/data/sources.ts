import type { CollectionChapter } from '@/data/collections'
import type { Lang } from '@/data/paperTypes'

export interface Source extends CollectionChapter {
  affiliation: Record<Lang, string>
  date: string
  pages: number
  cite: string
}

// Source order doubles as the reading order. Each date is for the supplied PDF version.
export const sources: readonly Source[] = [
  {
    "id": "acceleration",
    "label": {
      "zh": "Accelerated DFT · 计算加速",
      "en": "Accelerated DFT · Computing"
    },
    "title": {
      "zh": "加速而不打断工作流：DFT 软件即服务",
      "en": "Acceleration without Disruption: DFT Software as a Service"
    },
    "reference": "arXiv:2406.11185v1",
    "authors": "Fusong Ju; Xinran Wei; Lin Huang; Andrew J. Jenkins; Leo Xia; Jia Zhang; Jianwei Zhu; Han Yang; Bin Shao; Peggy Dai; Ashwin Mayya; Zahra Hooshmand; Alexandra Efimovskaya; Nathan A. Baker; Matthias Troyer; Hongbin Liu",
    "affiliation": {
      "zh": "微软科学智能研究院、Microsoft Azure Quantum",
      "en": "Microsoft Research AI for Science · Microsoft Azure Quantum"
    },
    "date": "2024-06-17",
    "pages": 49,
    "cite": "Ju2024Accelerated"
  },
  {
    "id": "tae25",
    "label": {
      "zh": "TAE25 · 参照数据",
      "en": "TAE25 · Reference data"
    },
    "title": {
      "zh": "高精度化学数据集：覆盖广阔化学空间的耦合簇原子化能",
      "en": "Accurate Chemistry Collection: Coupled cluster atomization energies for broad chemical space"
    },
    "reference": "arXiv:2506.14492v5",
    "authors": "Sebastian Ehlert; Jan Hermann; Thijs Vogels; Victor Garcia Satorras; Stephanie Lanius; Marwin Segler; Klaas J. H. Giesbertz; Derk P. Kooi; Kenji Takeda; Chin-Wei Huang; Giulia Luise; Rianne van den Berg; Paola Gori-Giorgi; Amir Karton",
    "affiliation": {
      "zh": "微软研究院、澳大利亚新英格兰大学",
      "en": "Microsoft Research · University of New England, Australia"
    },
    "date": "2026-02-16",
    "pages": 14,
    "cite": "Ehlert2025TAE25",
    "relatedSlug": "msr-acc-tae25"
  },
  {
    "id": "functional",
    "label": {
      "zh": "Skala · 非局域泛函",
      "en": "Skala · Nonlocal XC"
    },
    "title": {
      "zh": "用深度学习实现准确且可扩展的交换关联泛函",
      "en": "Accurate and scalable exchange-correlation with deep learning"
    },
    "reference": "arXiv:2506.14665v6",
    "authors": "Giulia Luise; Chin-Wei Huang; Thijs Vogels; Derk P. Kooi; Sebastian Ehlert; Stephanie Lanius; Klaas J. H. Giesbertz; Amir Karton; Deniz Gunceler; Stefano Battaglia; Gregor N. C. Simm; P. Bernát Szabó; Megan Stanley; Wessel P. Bruinsma; Lin Huang; Xinran Wei; José Garrido Torres; Abylay Katbashev; Rodrigo Chavez Zavaleta; Bálint Máté; Sékou-Oumar Kaba; Roberto Sordillo; Yingrong Chen; David B. Williams-Young; Christopher M. Bishop; Jan Hermann; Rianne van den Berg; Paola Gori-Giorgi",
    "affiliation": {
      "zh": "微软科学智能研究院、新英格兰大学、Microsoft Quantum",
      "en": "Microsoft Research AI for Science · University of New England · Microsoft Quantum"
    },
    "date": "2026-04-21",
    "pages": 55,
    "cite": "Luise2025Skala",
    "relatedSlug": "skala-deep-xc-functional"
  },
  {
    "id": "pyscf",
    "label": {
      "zh": "PySCF · 开源框架",
      "en": "PySCF · Open software"
    },
    "title": {
      "zh": "PySCF：开源量子化学项目的十年",
      "en": "The Python Simulations of Chemistry Framework: 10 years of an open-source quantum chemistry project"
    },
    "reference": "arXiv:2603.14155v2",
    "authors": "Qiming Sun; Matthew R. Hermes; Xiaojie Wu; Huanchen Zhai; Xing Zhang; Abdelrahman M. Ahmed; Juan José Aucar; Oliver J. Backhouse; Samragni Banerjee; Peng Bao; Nikolay A. Bogdanov; Kyle Bystrom; Frédéric Chapoton; Ning-Yuan Chen; Ivan Yu. Chernyshov; Helen S. Clifford; Sander Cohen-Janes; Zhi-Hao Cui; Yann D. Damour; Nike Dattani; Linus Bjarne Dittmer; Sebastian Ehlert; Janus Juul Eriksen; Francesco A. Evangelista; Simon A. Ewing; Ardavan Farahvash; Kevin Focke; Yang Gao; Kevin E. Gasperich; Nathan Gillispie; Jonas Greiner; Matthew R. Hennefarth; Jan Hermann; Christopher Hillenbrand; Joonatan Huhtasalo; Basil Ibrahim; Bhavnesh Jangid; Alireza Nejati Javaremi; Andrew J. Jenkins; Yu Jin; Daniel S. King; Derk Pieter Kooi; Jo S. Kurian; Henrik R. Larsson; Bryan Tak Gwong Lau; Seunghoon Lee; Susi Lehtola; Chenghan Li; Hao Li; Jiachen Li; Rui Li; Shuhang Li; Aleksandr O. Lykhin; Ankit Mahajan; Nastasia Mauger; Pablo del Mazo-Sevillano; Jonathan Moussa; Kousuke Nakano; Verena A. Neufeld; Linqing Peng; Hung Q. Pham; Peter Pinski; Pavel Pokhilko; Zhichen Pu; Yubing Qian; Stephen Jon Quiton; Wanja T. Schulze; Thais R. Scott; Aniruddha Seal; James D. Serna; James E. T. Smith; Kori E. Smyser; Terrence Stahl; Chong Sun; Kevin J. Sung; Egor Trushin; Shiv Upadhyay; Ethan A. Vo; Thijs Vogels; Shirong Wang; Tai Wang; Xiao Wang; Xubo Wang; Yuanheng Wang; Mark Williamson; Junjie Yang; Hong-Zhou Ye; Chia-Nan Yeh; Haiyang Yu; Jincheng Yu; Victor Wen-zhe Yu; Chaoqun Zhang; Dayou Zhang; Yichi Zhang; Zijun Zhao; Zehao Zhou; Andrew J. Zhu; Tianyu Zhu; Timothy C. Berkelbach; Laura Gagliardi; Sandeep Sharma; Alexander Yu. Sokolov; Garnet Kin-Lic Chan",
    "affiliation": {
      "zh": "Quantum Engine、芝加哥大学、加州理工学院等",
      "en": "Quantum Engine · University of Chicago · Caltech and collaborators"
    },
    "date": "2026-04-07",
    "pages": 48,
    "cite": "Sun2026PySCF"
  }
]
