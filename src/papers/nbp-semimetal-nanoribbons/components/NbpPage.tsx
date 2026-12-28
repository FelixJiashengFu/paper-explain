import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import {
  copperResistivityRatio,
  crossSectionAreaNm2,
  edgeConductionShare,
  nbpResistivityRatio,
  surfaceToVolume,
} from '../engine/nanoribbon'

// Illustrative parameters used throughout this page, not fitted values from the paper.
const CU_LAMBDA = 39
const CU_P = 0.5
const XI = 1.5
const R_DEFAULT = 8
const THICKNESS = 1.5

const copperCurve = sample(5, 200, 195, (w) => copperResistivityRatio(w, CU_LAMBDA, CU_P))
const nbpCurve = sample(5, 200, 195, (w) => nbpResistivityRatio(w, XI, R_DEFAULT))
const bulkLine: [number, number][] = [
  [5, 1],
  [200, 1],
]

const WIDTHS = ['6', '20', '100'] as const
type WidthChoice = (typeof WIDTHS)[number]
const WIDTH_CHOICES = [
  ['6', '6 nm'],
  ['20', '20 nm'],
  ['100', '100 nm'],
] as const

function Mechanism({ zh }: { zh: boolean }) {
  return (
    <>
      <p>
        {zh
          ? 'NbP 属于拓扑半金属（topological semimetal）。研究者把它加工成纳米带（nanoribbons），最窄只有 5–6 nm 宽、厚约 1.5 nm，却发现电阻率随纳米带变窄反而下降——这与铜（copper, Cu）在纳米尺度电阻率上升的行为正好相反。'
          : 'NbP is a topological semimetal. The researchers shaped it into nanoribbons as narrow as 5–6 nm and about 1.5 nm thick, and found that resistivity falls as the ribbon narrows — the opposite of copper (Cu), whose resistivity rises at the nanoscale.'}
      </p>
      <p>
        {zh
          ? '新闻稿给出的解释有两条：第一，表面和边缘传导所占的比例随宽度缩小而上升；第二，这里涉及自旋–动量锁定（spin-momentum locking）对背散射（backscattering）的抑制。报道还强调，这种表面/边缘传导对粗糙度和氧化不敏感，在室温（300 K）下就有效，并且可以用现有半导体工艺制造。'
          : 'The news release gives two ingredients: the share of surface and edge conduction rises as the ribbon narrows, and spin–momentum locking suppresses backscattering. It also stresses that this surface/edge conduction is insensitive to roughness and oxidation, works at room temperature (300 K), and can be made with existing semiconductor processes.'}
      </p>
      <p>
        {zh
          ? '为什么值得关心？一颗指甲盖大小的芯片里约含 100 km 铜互连，线宽比头发细 1000 倍以上；线宽进入纳米尺度后，铜的电阻率会上升。这正是研究者把 NbP 纳米带当作潜在互连候选材料的动机。'
          : 'Why care? A chip the size of a fingernail contains about 100 km of copper interconnects, with line widths more than 1000 times thinner than a human hair. Once lines reach the nanoscale, copper’s resistivity climbs. That is the motivation for studying NbP nanoribbons as a candidate interconnect material.'}
      </p>
      <DataTable
        caption={zh ? '新闻事实速览：哪些是报道，哪些是本页的模型' : 'What the report states versus what this page models'}
        head={zh ? ['项目', '已报道的事实', '本页的角色'] : ['Item', 'Reported fact', 'Role on this page']}
        rows={[
          ['NbP', zh ? '拓扑半金属；可制成纳米带' : 'Topological semimetal; made into nanoribbons', zh ? '背景' : 'Background'],
          [zh ? '最窄宽度' : 'Narrowest width', '5–6 nm', zh ? '滑块左端与默认值 6 nm' : 'Left end and default 6 nm'],
          [zh ? '厚度' : 'Thickness', zh ? '约 1.5 nm' : 'About 1.5 nm', zh ? '截面积与 S/V 计算' : 'Cross-section and S/V'],
          [zh ? '温度与工艺' : 'Temperature and process', zh ? '室温（300 K）有效；可用现有半导体工艺制造' : 'Works at 300 K; existing semiconductor processes', zh ? '未建模' : 'Not modelled'],
          [
            zh ? '机制' : 'Mechanism',
            zh ? '表面/边缘传导占比随宽度缩小而上升；自旋–动量锁定抑制背散射；对粗糙度和氧化不敏感' : 'Surface/edge share rises as width shrinks; spin–momentum locking suppresses backscattering; insensitive to roughness and oxidation',
            zh ? '双通道模型仅作说明' : 'Two-channel model is illustrative only',
          ],
        ]}
      />
      <p>
        {zh
          ? '先看几何。把纳米带近似成宽 w、厚 t 的长方体，截面积 A 与表面积体积比 S/V 分别是：'
          : 'Start with geometry. Treat the ribbon as a rectangular bar of width w and thickness t. Its cross-section A and surface-to-volume ratio S/V are'}
      </p>
      <MathFormula display tex={String.raw`A=w\,t,\qquad \frac{S}{V}=\frac{2(w+t)}{w\,t}=2\left(\frac{1}{w}+\frac{1}{t}\right)`} />
      <p>
        {zh
          ? `取已报道的 w = 6 nm、t = 1.5 nm：A = ${crossSectionAreaNm2(6, THICKNESS).toFixed(1)} nm²，S/V = ${surfaceToVolume(6, THICKNESS).toFixed(2)} nm⁻¹。这两个数只是由事实尺寸直接算出的几何量，不含任何拟合参数。`
          : `With the reported w = 6 nm and t = 1.5 nm, A = ${crossSectionAreaNm2(6, THICKNESS).toFixed(1)} nm² and S/V = ${surfaceToVolume(6, THICKNESS).toFixed(2)} nm⁻¹. Both follow directly from the quoted dimensions and contain no fit parameters.`}
      </p>
    </>
  )
}

function ModelLab({ zh }: { zh: boolean }) {
  const [width, setWidth] = useState(6)
  const cu = copperResistivityRatio(width, CU_LAMBDA, CU_P)
  const nbp = nbpResistivityRatio(width, XI, R_DEFAULT)
  const edge = edgeConductionShare(width, XI, R_DEFAULT)
  return (
    <>
      <p>
        {zh
          ? '为了把“越窄越导电”与铜的相反趋势放到同一张图里，本页用了两个说明性模型。铜用 Fuchs–Sondheimer 厚线近似：表面散射使电阻率随线宽变窄按 λ/w 上升。'
          : 'To place “narrower conducts better” beside copper’s opposite trend, this page uses two illustrative models. Copper follows the Fuchs–Sondheimer thick-wire approximation, where surface scattering raises resistivity roughly as lambda / w.'}
      </p>
      <MathFormula display tex={String.raw`\frac{\rho_{\mathrm{Cu}}(w)}{\rho_{\mathrm{Cu,bulk}}}\approx 1+\frac{3}{4}(1-p)\frac{\lambda}{w}`} />
      <p>
        {zh
          ? 'NbP 用核–边双通道模型：中间体相（core）与两侧边缘（edge）并联导电，边缘通道的电导率是体相的 r 倍，每侧有效宽度为 ξ。'
          : 'NbP uses a core–edge two-channel model: a bulk-like core conducts in parallel with two edge channels, each of effective width xi and conductivity r times the core.'}
      </p>
      <MathFormula display tex={String.raw`\frac{\rho_{\mathrm{NbP}}(w)}{\rho_{\mathrm{bulk}}}=\frac{w}{w+2\xi r},\qquad f_{\mathrm{edge}}(w)=\frac{2\xi r}{w+2\xi r}=1-\frac{\rho_{\mathrm{NbP}}(w)}{\rho_{\mathrm{bulk}}}`} />
      <p>
        {zh
          ? '这里取铜的电子平均自由程 λ = 39 nm、镜面反射系数 p = 0.5，以及 NbP 的 ξ = 1.5 nm、r = 8。这些数字和双通道图像都是本页的说明性假设（illustrative assumptions used here），不是原论文给出的拟合参数。'
          : 'We set the copper mean free path lambda = 39 nm and specularity p = 0.5, and for NbP xi = 1.5 nm and r = 8. These numbers and the two-channel picture are illustrative assumptions used here, not fit parameters reported in the paper.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '纳米带宽度 w (nm)' : 'Nanoribbon width w (nm)'}
            value={width}
            min={5}
            max={200}
            step={1}
            onChange={setWidth}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '铜：ρ/ρ_bulk' : 'Cu: ρ/ρ_bulk', cu.toFixed(3) + ' ×'],
                [zh ? 'NbP：ρ/ρ_bulk' : 'NbP: ρ/ρ_bulk', nbp.toFixed(3) + ' ×'],
                [zh ? '边缘导电占比' : 'Edge-conduction share', (edge * 100).toFixed(1) + '%'],
                [zh ? '相对电阻率 NbP ÷ Cu' : 'Relative resistivity NbP ÷ Cu', (nbp / cu).toFixed(3) + ' ×'],
              ]}
            />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {zh
              ? `两条曲线都是各自材料相对体相的电阻率（ρ/ρ_bulk）。w = ${width} nm 时，NbP 的相对体相电阻率为 ${(nbp * 100).toFixed(1)}%，边缘导电占 ${(edge * 100).toFixed(1)}%。`
              : `Both curves show resistivity relative to each material’s own bulk value (rho / rho_bulk). At w = ${width} nm, NbP sits at ${(nbp * 100).toFixed(1)}% of bulk resistivity, with an edge share of ${(edge * 100).toFixed(1)}%.`}
          </p>
        </div>
        <Plot
          title={zh ? '电阻率 / 体相电阻率随带宽 w 的变化' : 'Resistivity ÷ bulk resistivity versus ribbon width w'}
          xLabel={zh ? '带宽 w (nm)' : 'Width w (nm)'}
          xTicks={[5, 50, 100, 150, 200]}
          yTicks={[0, 1, 2, 3, 4]}
          cursor={width}
          curves={[
            { name: zh ? '铜（Fuchs–Sondheimer）' : 'Cu (Fuchs–Sondheimer)', points: copperCurve },
            { name: zh ? 'NbP（核–边双通道）' : 'NbP (core–edge)', points: nbpCurve, dash: '7 4' },
            { name: zh ? '体相 = 1' : 'Bulk = 1', points: bulkLine, dash: '2 5' },
          ]}
        />
      </div>
      <p>
        {zh
          ? '把滑块拖到 w = 6 nm：铜的相对体相电阻率约为 3.44，NbP 约为 0.20；铜随线宽变窄一路上升，NbP 则一路下降。注意这是两个各自归一到体相的说明性模型，不能直接当作两种材料绝对电阻率的实测对比。'
          : 'Set the slider to w = 6 nm: copper reaches about 3.44 times its bulk resistivity while NbP sits near 0.20. Copper rises as the line narrows; NbP falls. Both are illustrative models normalised to each material’s own bulk, so the curves are not a measured comparison of absolute resistivities.'}
      </p>
    </>
  )
}

function CompareLab({ zh }: { zh: boolean }) {
  const [widthChoice, setWidthChoice] = useState<WidthChoice>('6')
  const [ratioR, setRatioR] = useState(R_DEFAULT)
  const width = Number(widthChoice)
  const selectedIndex = WIDTHS.indexOf(widthChoice)
  const activeNbp = nbpResistivityRatio(width, XI, ratioR)
  const activeEdge = edgeConductionShare(width, XI, ratioR)
  const rows: string[][] = WIDTHS.map((id) => {
    const w = Number(id)
    return [
      id + ' nm',
      copperResistivityRatio(w, CU_LAMBDA, CU_P).toFixed(3) + ' ×',
      nbpResistivityRatio(w, XI, ratioR).toFixed(3) + ' ×',
      (edgeConductionShare(w, XI, ratioR) * 100).toFixed(1) + '%',
    ]
  })
  return (
    <>
      <p>
        {zh
          ? `双通道模型里真正和“边缘”有关的参数是边缘电导比 r = σ_edge / σ_core 与有效边缘宽度 ξ。下面固定 ξ = 1.5 nm，用按钮切换 6 / 20 / 100 nm 三个宽度，再用滑块改变 r（1–20）。这些宽度档位与 r、ξ 的取值都是本页的说明性假设（illustrative assumptions used here）。`
          : `The parameters that control the edge in the two-channel model are the edge conductivity ratio r = sigma_edge / sigma_core and the effective edge width xi. Below, xi is fixed at 1.5 nm; the buttons switch among widths of 6, 20 and 100 nm while the slider changes r from 1 to 20. The width presets and the values of r and xi are illustrative assumptions used here.`}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '固定宽度档位' : 'Fixed width'}
            value={widthChoice}
            onChange={setWidthChoice}
            choices={WIDTH_CHOICES}
          />
          <Slider
            label={zh ? '边缘电导比 r = σ_edge / σ_core' : 'Edge conductivity ratio r = σ_edge / σ_core'}
            value={ratioR}
            min={1}
            max={20}
            step={1}
            onChange={setRatioR}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? `NbP ρ/ρ_bulk @ ${width} nm` : `NbP ρ/ρ_bulk @ ${width} nm`, activeNbp.toFixed(3) + ' ×'],
                [zh ? '边缘导电占比' : 'Edge-conduction share', (activeEdge * 100).toFixed(1) + '%'],
                [zh ? '截面积 A（t = 1.5 nm）' : 'Cross-section A (t = 1.5 nm)', crossSectionAreaNm2(width, THICKNESS).toFixed(1) + ' nm²'],
                [zh ? '表面积体积比 S/V' : 'Surface-to-volume S/V', surfaceToVolume(width, THICKNESS).toFixed(2) + ' nm⁻¹'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '边缘导电占比随 r 的变化（6 / 20 / 100 nm）' : 'Edge-conduction share versus r (6, 20, 100 nm)'}
          xLabel={zh ? '边缘电导比 r' : 'Edge conductivity ratio r'}
          xTicks={[1, 5, 10, 15, 20]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          cursor={ratioR}
          curves={WIDTHS.map((id) => ({
            name: id + ' nm',
            points: sample(1, 20, 19, (rr) => edgeConductionShare(Number(id), XI, rr)),
            dash: id === widthChoice ? undefined : '5 4',
          }))}
        />
      </div>
      <DataTable
        caption={zh ? `r = ${ratioR}、ξ = 1.5 nm 时三种宽度的对照（说明性模型）` : `Three widths at r = ${ratioR}, xi = 1.5 nm (illustrative model)`}
        head={zh ? ['宽度 w', '铜 ρ/ρ_bulk', 'NbP ρ/ρ_bulk', '边缘导电占比'] : ['Width w', 'Cu ρ/ρ_bulk', 'NbP ρ/ρ_bulk', 'Edge share']}
        rows={rows}
        active={selectedIndex}
      />
      <p>
        {zh
          ? `r = ${R_DEFAULT}、ξ = 1.5 nm 时，本页模型给出 6 nm 的边缘导电占比 ${(edgeConductionShare(6, XI, R_DEFAULT) * 100).toFixed(1)}%、20 nm 为 ${(edgeConductionShare(20, XI, R_DEFAULT) * 100).toFixed(1)}%、100 nm 为 ${(edgeConductionShare(100, XI, R_DEFAULT) * 100).toFixed(1)}%。同一条 r 曲线向上移动，6 nm 的占比从 r = 1 时的 ${(edgeConductionShare(6, XI, 1) * 100).toFixed(1)}% 升到 r = 20 时的 ${(edgeConductionShare(6, XI, 20) * 100).toFixed(1)}%。`
          : `With r = ${R_DEFAULT} and xi = 1.5 nm, the model gives an edge share of ${(edgeConductionShare(6, XI, R_DEFAULT) * 100).toFixed(1)}% at 6 nm, ${(edgeConductionShare(20, XI, R_DEFAULT) * 100).toFixed(1)}% at 20 nm and ${(edgeConductionShare(100, XI, R_DEFAULT) * 100).toFixed(1)}% at 100 nm. Along the 6 nm curve the share rises from ${(edgeConductionShare(6, XI, 1) * 100).toFixed(1)}% at r = 1 to ${(edgeConductionShare(6, XI, 20) * 100).toFixed(1)}% at r = 20.`}
      </p>
      <p>
        {zh
          ? `几何量也值得对照：厚度固定为 1.5 nm 时，S/V 从 6 nm 的 ${surfaceToVolume(6, THICKNESS).toFixed(2)} nm⁻¹ 只变到 100 nm 的 ${surfaceToVolume(100, THICKNESS).toFixed(2)} nm⁻¹，变化并不剧烈；边缘占比之所以能从 ${(edgeConductionShare(100, XI, R_DEFAULT) * 100).toFixed(1)}% 升到 ${(edgeConductionShare(6, XI, R_DEFAULT) * 100).toFixed(1)}%，关键在于模型假定边缘通道的电导率是体相的 r 倍。这提醒我们：仅凭“表面积变大”并不能直接解释电阻率下降，真正的证据要回到论文对表面/边缘输运的测量。`
          : `Geometry is worth comparing too: with thickness fixed at 1.5 nm, S/V changes only from ${surfaceToVolume(6, THICKNESS).toFixed(2)} nm⁻¹ at 6 nm to ${surfaceToVolume(100, THICKNESS).toFixed(2)} nm⁻¹ at 100 nm. The edge share jumps from ${(edgeConductionShare(100, XI, R_DEFAULT) * 100).toFixed(1)}% to ${(edgeConductionShare(6, XI, R_DEFAULT) * 100).toFixed(1)}% mainly because the model assumes edge channels conduct r times better than the core. Surface area alone does not explain the drop; the real evidence has to come from the paper’s transport measurements.`}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '主张、新闻稿依据与仍待核对的问题' : 'Claims, what the release says, and what remains to check'}
        head={zh ? ['主张', '新闻稿给出的依据', '仍待追问'] : ['Claim', 'What the release says', 'Still to check']}
        rows={[
          [
            zh ? '带宽变窄，电阻率反而下降' : 'Resistivity falls as the ribbon narrows',
            zh ? '5–6 nm 宽、约 1.5 nm 厚的纳米带；室温（300 K）即有效' : '5–6 nm wide, about 1.5 nm thick; works at 300 K',
            zh ? '绝对电阻率、误差范围、样品统计与长度依赖' : 'Absolute values, error bars, sample statistics, length dependence',
          ],
          [
            zh ? '表面/边缘传导主导' : 'Surface and edge conduction dominate',
            zh ? '占比随宽度缩小而上升；自旋–动量锁定抑制背散射；对粗糙度和氧化不敏感' : 'Share rises as width shrinks; spin–momentum locking suppresses backscattering; insensitive to roughness and oxidation',
            zh ? '如何分离体相与表面贡献；本页 r、ξ 只是说明性假设' : 'How bulk and surface contributions were separated; r and xi here are illustrative only',
          ],
          [
            zh ? '可用现有半导体工艺制造' : 'Compatible with existing semiconductor processes',
            zh ? '新闻稿明确提到这一点' : 'Stated in the release',
            zh ? '通孔、阻挡层、良率与长期可靠性' : 'Vias, barriers, yield and long-term reliability',
          ],
          [
            zh ? '有望替代铜互连' : 'A potential copper replacement',
            zh ? '芯片约 100 km 铜互连；铜在纳米尺度电阻率上升' : 'About 100 km of copper per chip; copper resistivity rises at the nanoscale',
            zh ? '作者 Eric Pop 表示尚未立刻造出“更好的铜”，只是找到了候选材料' : 'Eric Pop says this is not yet a “better copper”, but a candidate material',
          ],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '这项工作的两个卖点都很“工程”：室温下有效，而且可用现有半导体工艺制造。对芯片互连来说，这两点与“更细还更导电”同样重要。'
            : 'Two selling points are explicitly engineering-friendly: it works at room temperature and fits existing semiconductor processes. For chip interconnects these matter as much as “narrower yet more conductive”.'}
        </li>
        <li>
          {zh
            ? '新闻事实只给出了最窄宽度 5–6 nm、厚度约 1.5 nm 和定性趋势；绝对电阻率、不同宽度下的完整数据、统计误差、与通孔和阻挡层的集成以及可靠性，都没有出现在新闻稿里，需要回到论文全文核对。'
            : 'The news facts give only the 5–6 nm minimum width, the roughly 1.5 nm thickness and the qualitative trend. Absolute resistivities, full width-dependent data, error bars, integration with vias and barriers, and reliability do not appear in the release and must be checked against the full paper.'}
        </li>
        <li>
          {zh
            ? '机制上，“表面/边缘传导占比上升、自旋–动量锁定抑制背散射、对粗糙度和氧化不敏感”是定性表述。本页的双通道模型只是把这种趋势变成可拖动的演示，不能反过来当作论文的证据。'
            : 'Mechanistically, the rising surface/edge share, spin–momentum-locked suppression of backscattering, and insensitivity to roughness and oxidation are qualitative statements. The two-channel model here only turns that trend into an interactive demonstration; it is not evidence for the paper’s claims.'}
        </li>
        <li>
          {zh
            ? '本页没有重做输运测量或第一性原理计算，所有曲线与表格都来自说明性模型。论文见 '
            : 'This page repeats neither transport measurements nor first-principles calculations; every curve and table comes from the illustrative models. The paper is at '}
          <a className={linkStyle} href={fullText} target="_blank" rel="noreferrer">
            nature.com
          </a>
          {zh ? '，开放新闻稿见 ' : ' and the open news release at '}
          <a
            className={linkStyle}
            href="https://news.stanford.edu/stories/2026/11/energy-efficient-semimetals-copper-wires-computer-chips"
            target="_blank"
            rel="noreferrer"
          >
            Stanford News
          </a>
          {zh ? '。' : '.'}
        </li>
      </ul>
    </>
  )
}

export default function NbpPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['molybdenum-pop-in-recrystallization', zh ? '室温 pop-in 让钼再结晶' : 'Room-temperature recrystallization of Mo by pop-ins'],
        ['graphene-magnetophotoelectric', zh ? '石墨烯磁光电效应' : 'Magnetophotoelectric effect in graphene'],
      ]}
      content={{
        mechanism: <Mechanism zh={zh} />,
        model: <ModelLab zh={zh} />,
        compare: <CompareLab zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}
