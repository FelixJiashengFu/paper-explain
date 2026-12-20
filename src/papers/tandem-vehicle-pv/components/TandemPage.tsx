import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { Plot, sample } from '../../_shared/Plot'
import { meta, sections, fullText, bibtex, supplement } from '../data/study'
import { devices, peakWatts, consumption, equivalentRange, type Source, type Vehicle } from '../engine/solar'

function RangeLab({ zh }: { zh: boolean }) {
  const [source, setSource] = useState<Source>('mean')
  const [vehicle, setVehicle] = useState<Vehicle>('SUV')
  const [temperature, setTemperature] = useState(19)
  const r = equivalentRange(source, vehicle, temperature, 0.02)
  const strong = equivalentRange(source, vehicle, temperature, 0.04)
  const top = Math.ceil(r.nominal * 4) / 4
  return (
    <>
      <div className={labGrid + ' [&_figure_svg[role=img]_text[y="250"]]:translate-y-[5px]'}>
        <div className={panel}>
          <Options
            label={zh ? '日发电量来源' : 'Daily energy source'}
            choices={[
              ['mean', zh ? '单组件 · 日均' : 'One module · mean'],
              ['peak', zh ? '单组件 · 最佳日' : 'One module · best day'],
              ['whole', zh ? 'SUV 整车 · 模拟上界' : 'Whole SUV · modeled upper bound'],
            ]}
            value={source}
            onChange={setSource}
          />
          <Options
            label={zh ? '仅切换能耗 / kWh km⁻¹' : 'Change consumption only / kWh km⁻¹'}
            choices={(Object.keys(consumption) as Vehicle[]).map(
              (k) => [k, k + ' · ' + consumption[k].toFixed(2)] as const,
            )}
            value={vehicle}
            onChange={setVehicle}
          />
          <Slider
            label={zh ? '全天假设气温 / °C' : 'Constant ambient temperature / °C'}
            value={temperature}
            min={-10}
            max={45}
            onChange={setTemperature}
          />
        </div>
        <Plot
          title={zh ? '等效里程 / km d⁻¹ · 固定发电量' : 'Equivalent range / km d⁻¹ · fixed yield'}
          xLabel={zh ? '环境温度 / °C' : 'Ambient temperature / °C'}
          xTicks={[-10, 0, 10, 19, 30, 40, 45]}
          yTicks={[0, top / 2, top]}
          cursor={temperature}
          curves={[0, 0.02, 0.04].map((beta, i) => ({
            name: ['β = 0', 'β = 2% / °C', 'β = 4% / °C'][i],
            dash: ['3 4', undefined, '8 4'][i],
            points: sample(-10, 45, 55, (t) => equivalentRange(source, vehicle, t, beta).distance),
          }))}
        />
      </div>
      <Readings
        items={[
          [zh ? '日发电量 / kWh' : 'Daily energy / kWh', r.energy.toFixed(3)],
          [zh ? '无空调损耗 / km' : 'No AC penalty / km', r.nominal.toFixed(2)],
          ['β = 2% / °C · km', r.distance.toFixed(2)],
          ['β = 4% / °C · km', strong.distance.toFixed(2)],
        ]}
      />
      <p>
        {source === 'whole'
          ? zh
            ? '整车电量取 SUV 模拟上界 978.1 kWh 除以 273 天。切换车型只改变能耗，车身面积和产电量仍取这辆 SUV 的情景。'
            : 'The upper-bound SUV scenario yields 978.1 kWh over 273 days. Switching vehicle classes only changes consumption. Surface area and generation stay fixed at the SUV scenario.'
          : zh
            ? '单块组件在车上实测 51 天，日均 0.564 kWh，最佳日 0.735 kWh。选择 SUV 时，日均电量相当于 2.82 公里，除以组件面积得到原文的 5.93 公里/平方米。'
            : 'One module delivered a mean of 0.564 kWh and a maximum of 0.735 kWh per day over 51 days. At SUV consumption the mean corresponds to 2.82 km, or the reported 5.93 km per square meter.'}
      </p>
      <p className="text-sm">
        {zh
          ? 'PC、SUV、LCV 和 HDV 分别采用乘用车、运动型多用途车、轻型商用车和重型车的能耗。极端气温下的零值来自公式下限。曲线只模拟空调对每千瓦时行驶里程的影响，保持发电量不变。'
          : 'PC, SUV, LCV and HDV use the consumption of a passenger car, sport utility vehicle, light commercial vehicle and heavy-duty vehicle. A zero at extreme temperatures is the formula floor. Curves vary only the effect of air conditioning on distance per kWh at fixed generation.'}
      </p>
    </>
  )
}

export default function TandemPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['polarizable-multipoles', zh ? '钙钛矿的电响应' : 'Electrical response in perovskites'],
        ['band-gap-localization', zh ? '能隙与局域化' : 'Band gaps and localization'],
      ]}
      content={{
        interface: (
          <>
            <p>
              {zh
                ? '叠层电池让宽带隙钙钛矿上层吸收高能光子，透过的光再由硅下层利用。车顶面积有限，效率很重要。但上层在光照下可能发生卤素偏析，局部带隙随之改变。作者关注一种添加剂能否贯穿成膜和工作两个阶段。'
                : 'A wide-bandgap perovskite top cell absorbs high-energy photons, leaving transmitted light for the silicon cell below. Efficiency matters on a small roof, but light-induced halide segregation can alter the top layer’s local bandgap. Can one additive help both during growth and in operation?'}
            </p>
            <DataTable
              caption={zh ? '图 1、3 · 将证据和机制解释分开' : 'Figs. 1 and 3 · evidence and interpretation'}
              head={[zh ? '阶段' : 'Stage', zh ? '观察' : 'Observation', zh ? '作者解释' : 'Interpretation']}
              rows={
                zh
                  ? [
                      [
                        '成膜中',
                        '原位 GIWAXS 在 2θ ≈ 13° 出现衍射信号。',
                        '添加剂 DCPI 参与短暂的层状中间相，改变晶体生长方向。',
                      ],
                      [
                        '退火后',
                        'XPS 和 TOF-SIMS 显示氯信号集中于上下两端。',
                        '含氯的 DCPI 在两个界面富集，体相含量低。',
                      ],
                      [
                        '光照后',
                        '目标膜发光峰从 739 移至 743 nm，对照移至 751 nm。',
                        '较小的红移与卤素偏析受到抑制相符。',
                      ],
                    ]
                  : [
                      [
                        'Growth',
                        'In situ GIWAXS detects a feature at 2θ ≈ 13°.',
                        'A transient layered intermediate involving DCPI guides crystal growth.',
                      ],
                      [
                        'Annealed',
                        'XPS and TOF-SIMS locate chlorine near both contacts.',
                        'Chlorinated DCPI accumulates at both interfaces with little left in the bulk.',
                      ],
                      [
                        'Illuminated',
                        'Emission shifts from 739 to 743 nm in the target film. The control reaches 751 nm.',
                        'The smaller redshift is consistent with suppressed halide segregation.',
                      ],
                    ]
              }
            />
          </>
        ),
        power: (
          <>
            <p>
              {zh
                ? '认证效率 η 是最大电功率与入射光功率的比值。把面积统一换成平方米，再按 1,000 W/m² 辐照度反算，能直接检查数量级。'
                : 'Certified efficiency η is maximum electrical power divided by incident power. Convert areas to square meters and use 1,000 W/m² to check the scale.'}
            </p>
            <MathFormula display tex={String.raw`P_{\max}=G A\eta,\qquad G=1000\ \mathrm{W\,m^{-2}}`} />
            <DataTable
              caption={
                zh
                  ? '图 4、补充图 27–32 · 末列由标示效率反算'
                  : 'Fig. 4 and Supplementary Figs. 27–32 · final column calculated from displayed PCE'
              }
              head={[
                zh ? '器件' : 'Device',
                zh ? '报告面积' : 'Reported area',
                zh ? '效率' : 'PCE',
                zh ? '反算 / W' : 'Calculated / W',
              ]}
              rows={devices.map((d, i) => [
                (zh ? ['小电池', '大电池', '组件'] : ['Small cell', 'Large cell', 'Module'])[i],
                ['98.20 mm²', '19,625.74 mm²', '4,758.32 cm²'][i],
                d.efficiency.toFixed(2) + '%',
                peakWatts(d).toFixed(3),
              ])}
            />
            <p>
              {zh
                ? '组件证书给出反扫最大功率 133.26 W。用四舍五入后的 28.01% 反算约 133.28 W，两者差约 0.02 W。把 133.26 W 代回，效率确实舍入到 28.01%。'
                : 'The reverse-scan certificate gives 133.26 W. Using the rounded 28.01% yields about 133.28 W. The difference is about 0.02 W, and the certified power gives 28.01% after rounding.'}
            </p>
          </>
        ),
        range: (
          <>
            <p>
              {zh
                ? '将日发电量 E 除以每公里能耗 c，得到等效里程。补充说明 S4 对每小时的里程额外乘以温度系数。下图假设全天同温，就能直接对日总量套用同一系数。整车模拟已计入系统效率 0.9，不重复扣除。'
                : 'Dividing delivered energy E by energy per kilometer c gives equivalent distance. Supplementary Note S4 adds an hourly temperature factor. With one temperature all day the factor applies to the daily sum. The whole-vehicle simulation already includes a 0.9 system efficiency.'}
            </p>
            <MathFormula display tex={String.raw`R=\frac{E}{c}\max\{0,1-\beta|T-19|\}`} />
            <RangeLab zh={zh} />
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '图 5 的两条寿命记录来自不同器件。小组件在车上经历 202 天后，反扫效率保持率为 90.2%。大组件跟踪 51 天，在 800 W/m² 下功率由 90.5 降至 82.8 W，保持率为 91.5%。二者都不足以确定多年寿命。'
                : 'Figure 5 tracks two devices. A micro-module retained 90.2% of its reverse-scan efficiency after 202 days. The larger module went from 90.5 to 82.8 W at 800 W/m² in 51 days, or 91.5% retention. Neither test determines a multi-year lifetime.'}
            </p>
            <p>
              {zh
                ? '图 6 中的 SUV 用上车顶、引擎盖和车门。273 天当地数据驱动的模拟上界约为每天 17.9 公里。论文的全球日均 20.2 公里来自另一组地理外推。车上直接测量的是组件电量，本文未重新运行逐时气象模拟。'
                : 'Figure 6 covers the SUV roof, hood and doors. A simulation driven by 273 days of local data gives an upper estimate of 17.9 km per day. The paper’s global mean of 20.2 km per day comes from a separate geographic projection. Field measurements recorded module energy. This page does not rerun the hourly weather model.'}
            </p>
            <p className="text-sm">
              {zh
                ? '选读依据为车载实测与整车外推的对照。2026 年 12 月 19 日，期刊页显示约 2.8 万次访问。访问数会变化，不能衡量结论的可靠性。'
                : 'Selected for its comparison of field measurements and vehicle projections. The journal page displayed about 28,000 accesses on 19 December 2026. Access counts change and do not validate the findings.'}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a className={linkStyle} href={supplement}>
                {zh ? '补充说明 S4 与表 S2' : 'Supplementary Note S4 and Table S2'}
              </a>
              <a className={linkStyle} href="https://www.nature.com/articles/s41586-026-11296-8/metrics">
                {zh ? '期刊关注数据' : 'Journal metrics'}
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}
