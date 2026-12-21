import type { PaperPageProps } from '@/data/paperTypes'
import { Study, linkStyle } from '../../_shared/Study'
import { bibtex, meta, sections } from '../data/study'
import { Fringes } from './Fringes'
import { StateLab } from './StateLab'
import { Paths, Evidence } from './Experiments'

export default function Page({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  return (
    <Study
      lang={lang}
      isDark={isDark}
      meta={meta}
      sections={sections}
      bibtex={bibtex}
      fullText="https://www.nature.com/articles/s41567-026-03508-9"
      related={[
        [
          'electron-photon-ghost-imaging',
          zh ? '姊妹篇 · 位置与动量的纠缠' : 'Companion · Position and momentum entanglement',
        ],
        ['millimeter-qubit-readout', zh ? '超导量子比特的读出' : 'Superconducting qubit readout'],
      ]}
      content={{
        paths: <Paths zh={zh} />,
        fringes: <Fringes zh={zh} />,
        matrix: <StateLab zh={zh} />,
        posterior: (
          <div className="space-y-5 max-sm:[&_td]:px-1.5 max-sm:[&_th]:px-1.5 max-sm:[&_table]:text-[11px] max-sm:[&_table]:leading-5">
            <Evidence zh={zh} />
          </div>
        ),
        limits: (
          <>
            <p>
              <strong>{zh ? '哪些结论已经有实验支持？' : 'What did the experiment establish?'}</strong>{' '}
              {zh
                ? '在筛选出能量损失为 1.5–2.0 eV 的电子、按时间符合并校正背景后，团队验证了电子路径与光子偏振的纠缠。保真度 0.543 ± 0.008 对应实验重建态。若假设入射电子束完全相干，作者推算可达 0.61 ± 0.01。实验中两路强度不平衡，光子偏振也不完全正交。'
                : 'After selecting 1.5–2.0 eV electron energy losses, matching coincidences and correcting background, the team certified path–polarization entanglement. The reconstructed state has fidelity 0.543 ± 0.008. The authors estimate 0.61 ± 0.01 for a hypothetical fully coherent electron beam. The experimental paths had unequal weights and the photon polarizations overlapped.'}
            </p>
            <p>
              <strong>{zh ? '能否让两个电子纠缠？' : 'Could two electrons become entangled?'}</strong>{' '}
              {zh
                ? '图 5 提出让两对电子和光子中的两个光子发生干涉，通过特定光子探测结果把纠缠转移给电子。这一步仍是理论方案。本文没有进行 CHSH 贝尔不等式检验。姊妹篇用位置差和动量和判断纠缠，两篇的显著性反映各自测量离界限有多远，不能用来比较纠缠强弱。'
                : 'Fig. 5 proposes interfering photons from successive pairs and conditioning on specific detections to entangle the electrons. This remains a proposal. No CHSH Bell test was performed. The companion paper uses position differences and momentum sums. Statistical significances measure distances from different thresholds and cannot rank entanglement strength.'}
            </p>
            <p>
              {zh
                ? '原文依据 · 第 2–5 页图 1–5，第 8–9 页实验方法。本站依据原文另绘示意图。图 3、4 的数据取自 '
                : 'Sources · Figs. 1–5 on pp. 2–5 and Methods on pp. 8–9. The schematic was drawn for this guide. Data for Figs. 3 and 4 come from '}
              <a
                className={linkStyle}
                href="https://doi.org/10.5281/zenodo.22145272"
                target="_blank"
                rel="noreferrer"
              >
                Henke, Jeng, Sivis &amp; Ropers (2026) · Zenodo
              </a>
              {' · '}
              <a
                className={linkStyle}
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noreferrer"
              >
                CC BY 4.0
              </a>
              {zh
                ? '。网页对数据做了归一化、取整显示和重分组，并在浏览器内重算曲线特征和矩阵谱。未从原始探测事件重新执行贝叶斯层析。'
                : '. Data are normalized, rounded for display and re-binned. Fringe statistics and spectra are computed in the browser. The Bayesian reconstruction was not rerun from detector events.'}
            </p>
          </>
        ),
      }}
    />
  )
}
