import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Slider, Readings, linkStyle, labGrid, panel } from '../../_shared/Study'
import { meta, bibtex, fullText, sections } from '../data/paper'
import { contrast, all, inventory, full } from '../engine/model'
import { features } from '../data/features'
import { Plot, sample } from '../../_shared/Plot'

export default function Page({ lang, isDark }: PaperPageProps) {
  const t = (z: string, e: string) => (lang === 'zh' ? z : e)
  const [c, setC] = useState(0.06)
  const [a, setA] = useState(0.02)
  const [active, setActive] = useState(all)
  const { columns, spaces } = inventory(active)
  const index = contrast(c, a)
  const ci = t('具体性指数', 'Concreteness index')
  return (
    <Study
      {...{ lang, isDark, meta, bibtex, fullText, sections }}
      related={[
        ['360-jepa', t('全景视觉', 'Panoramic vision')],
        ['trial-participation-gap', t('样本代表性', 'Representation')],
      ]}
      content={{
        model: (
          <>
            <p>
              {t(
                '在一座约 2 × 3 公里的虚拟城市里，参与者要凭记忆把乘客送到目的地。一次转弯同时改变视野、方向盘动作和剩余路程。仅仅看到一个区域活跃，很难判断它编码了哪一部分。',
                'Drivers navigated a roughly 2 × 3 km virtual city from memory. Turning changes the visual scene, steering and remaining distance together. Activity alone tells us little about which of these a region encodes.',
              )}
            </p>
            <MathFormula
              display
              tex="\min_{\{w_k\}}\left\|y-\sum_{k=1}^{38} X_k w_k\right\|_2^2+\sum_{k=1}^{38}\lambda_k\|w_k\|_2^2"
            />
            <p>
              {t(
                '这是分组岭回归的简写。对每个体素，模型同时用 38 组特征 X 预测血氧水平依赖信号 y，每组单独设置正则化强度 λ。用留出数据比较预测，再看各组分别贡献了多少解释方差。',
                'This compact form of banded ridge regression fits each voxel’s blood-oxygen-level-dependent signal y using all 38 groups at once. Each group has its own penalty. Held-out prediction is evaluated and explained variance is partitioned across groups.',
              )}
            </p>
            <p>
              {t(
                '作者反复抽样并聚类，统计每个皮层顶点有多常被分到最偏好导航特征的簇。最后识别出 5 个前额叶、3 个顶叶和 3 个视觉皮层区域。',
                'Repeated clustering estimated how often each cortical vertex joined the cluster most tuned to navigation. This identified five prefrontal, three parietal and three visual regions.',
              )}
            </p>
          </>
        ),
        lab: (
          <>
            <p>
              {t(
                '方法部分把可以从画面和动作直接计算的特征归为具体组 C，其余归为抽象组 A。这里输入的是两组分摊的 R² 之和。请尝试让两者相等，再把两者都降到零。',
                'The Methods group scene- and action-derived features as concrete (C) and the rest as abstract (A). Each input is the sum of split R² contributions in that group. Try equal inputs, then set both to zero.',
              )}
            </p>
            <MathFormula display tex="I=\frac{C-A}{C+A},\qquad C+A=R^2_{\rm total}" />
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={t('具体组 C', 'Concrete C')}
                  min={0}
                  max={0.2}
                  step={0.01}
                  value={c}
                  digits={2}
                  onChange={setC}
                />
                <Slider
                  label={t('抽象组 A', 'Abstract A')}
                  min={0}
                  max={0.2}
                  step={0.01}
                  value={a}
                  digits={2}
                  onChange={setA}
                />
                <p className="font-semibold" aria-live="polite">
                  {ci} · {index === null ? t('无定义', 'Undefined') : index.toFixed(2)}
                  <br />
                  R² = {(c + a).toFixed(2)}
                </p>
                <p className="text-sm">
                  {index === null
                    ? t(
                        '分母为零，没有可分配的解释方差。',
                        'Zero denominator. No explained variance to divide.',
                      )
                    : index === 0
                      ? t('两组贡献相等。', 'Equal contributions.')
                      : index > 0
                        ? t('具体特征贡献较多。', 'Concrete features contribute more.')
                        : t('抽象特征贡献较多。', 'Abstract features contribute more.')}
                </p>
              </div>
              <Plot
                title={t('固定 A，改变 C · 教学输入', 'Hold A fixed and vary C · example inputs')}
                xLabel={t('具体组的 R²', 'Concrete R²')}
                xTicks={[0, 0.05, 0.1, 0.15, 0.2]}
                yTicks={[-1, -0.5, 0, 0.5, 1]}
                cursor={c}
                curves={[{ name: ci, points: sample(0, 0.2, 100, (x) => contrast(x, a)) }]}
              />
            </div>
            <p>
              {t(
                '同一比例下把 C 和 A 都放大一倍，指数保持不变，总解释方差却翻倍。这里用非负示例值演示方法，没有把它们指派给具体脑区。',
                'Double both inputs and the index stays fixed while total explained variance doubles. These illustrative nonnegative values are not assigned to measured regions.',
              )}
            </p>
          </>
        ),
        results: (
          <>
            <p>
              {t(
                '勾选或取消补充表 1 中的类别，核对模型输入维度。两个运动能量特征空间就占了 16,836 维。维数多只说明编码更细，无法据此确定它解释了多少脑活动。',
                'Toggle categories from Supplementary Table 1 to audit the input dimensions. Two motion-energy spaces alone use 16,836 columns. Dimensionality does not measure explained brain activity.',
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              {features.map((f, i) => (
                <button
                  key={f.en}
                  aria-pressed={active.includes(i)}
                  className="cursor-pointer rounded-xl border border-slate-400/50 px-3 py-2 text-sm aria-pressed:bg-blue-700 aria-pressed:text-white"
                  onClick={() =>
                    setActive((prev) => (prev.includes(i) ? prev.filter((k) => k !== i) : [...prev, i]))
                  }
                >
                  {f[lang]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <button className={linkStyle} onClick={() => setActive(all)}>
                {t('全选', 'All')}
              </button>
              <button className={linkStyle} onClick={() => setActive([5, 6, 7, 8])}>
                {t('只看导航特征', 'Navigation only')}
              </button>
            </div>
            <Readings
              items={[
                [t('选中类别', 'Groups'), String(active.length)],
                [t('特征空间', 'Spaces'), String(spaces)],
                [t('输入维度', 'Dimensions'), columns.toLocaleString('en-US')],
                [t('占总维度', 'Share'), ((100 * columns) / full.columns).toFixed(1) + '%'],
              ]}
            />
            <DataTable
              caption={t(
                '按原表顺序列出各空间的维数 · 勾选只改变上方合计',
                'Dimensions in source order · selection only changes totals above',
              )}
              head={[t('类别', 'Category'), t('各空间维度', 'Dimensions per space'), t('合计', 'Total')]}
              rows={features.map((f, i) => [f[lang], f.dims.join(' + '), inventory([i]).columns])}
            />
          </>
        ),
        limits: (
          <>
            <p>
              {t(
                '图 4 显示，11 个区域中有 10 个的具体性指数沿皮层后方到前方显著变化，例外是前岛叶（aIns）。组内空间梯度与组间功能分工可以同时存在。',
                'Figure 4 reports a significant posterior–anterior gradient in 10 of 11 regions, with anterior insula (aIns) the exception. Variation within regions coexists with functional differences between regions.',
              )}
            </p>
            <p>
              {t(
                '参与者只有六名，且都熟悉模拟器。实际路径长度与 A* 参考路径之比为 1.06 ± 0.07（跨人均值 ± 标准差），说明他们熟悉路线。模型能预测信号，不能单凭这一点判断某个脑区是否必不可少。此页没有重拟合 fMRI 数据。',
                'The six drivers were practiced. Their actual-to-A* path ratio averaged 1.06 ± 0.07 (mean ± SD across people). Predictive performance cannot show that a region is necessary. The lab does not refit the fMRI data.',
              )}{' '}
              <a className={linkStyle} href="https://github.com/gallantlab/driving-network">
                {t('分析代码', 'Analysis code')}
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}
