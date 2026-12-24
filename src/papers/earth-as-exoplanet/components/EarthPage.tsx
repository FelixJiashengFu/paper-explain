import { useId, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Plot, sample } from '../../_shared/Plot'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { bibtex, fullText, meta, sections } from '../data/study'
import { glint, henyeyGreenstein, lambert, spot } from '../engine/reflect'

function Phase({ zh }: { zh: boolean }) {
  const [phase, setPhase] = useState(115)
  const [g, setG] = useState(-0.3)
  const [view, setView] = useState<'all' | 'crescent'>('all')
  const crescent = view === 'crescent'
  const [from, to] = crescent ? [90, 150] : [0, 180]
  const hg = henyeyGreenstein(phase, g)
  const diffuse = lambert(phase)
  return (
    <>
      <p>
        {zh
          ? '相位角是太阳、地球和观测者之间的夹角。0° 时看到满月般的地球，90° 时看到半个，超过 90° 就成了月牙。估算系外行星亮度时，常把行星当作理想的漫反射球，即 Lambert 球。它在月牙阶段暗得太快。'
          : 'The phase angle is the angle between the Sun, Earth and the observer. At 0° Earth is full, at 90° it is half lit, and beyond that it is a crescent. Estimates of exoplanet brightness often assume an ideal diffuse, or Lambertian, sphere, which fades too fast in the crescent phase.'}
      </p>
      <p>
        {zh
          ? '图 2a 的数据更接近 Henyey–Greenstein（H–G）函数。此前模型的最佳拟合为 g = −0.33，加入 OVIRS 数据后变为 −0.30。'
          : 'The data in Fig. 2a follow a Henyey–Greenstein (H–G) function more closely. An earlier model gave g = −0.33, and including the OVIRS data changes it to −0.30.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\begin{aligned}\Phi_{\text{L}}(\alpha)&=\frac{\sin\alpha+(\pi-\alpha)\cos\alpha}{\pi}\\[4pt]\Phi_{\text{HG}}(\alpha)&=\left[\frac{(1+g)^2}{1+g^2+2g\cos\alpha}\right]^{3/2}\end{aligned}`}
      />
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '相位角范围' : 'Phase range'}
            value={view}
            onChange={(v) => {
              setView(v)
              if (v === 'crescent') setPhase((p) => Math.min(150, Math.max(90, p)))
            }}
            choices={[
              ['all', '0–180°'],
              ['crescent', zh ? '90–150° · 月牙' : '90–150° · crescent'],
            ]}
          />
          <Slider label={zh ? '相位角 α (°)' : 'Phase angle α (°)'} value={phase} min={from} max={to} onChange={setPhase} />
          <Slider label={zh ? '不对称参数 g' : 'Asymmetry g'} value={g} min={-0.6} max={0} step={0.01} digits={2} onChange={setG} />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                ['H–G', hg.toFixed(3)],
                ['Lambert', diffuse.toFixed(3)],
                ['H–G ÷ Lambert', diffuse > 0.001 ? (hg / diffuse).toFixed(2) + ' ×' : '—'],
                [zh ? '受光面积' : 'Lit fraction', (50 * (1 + Math.cos((phase * Math.PI) / 180))).toFixed(0) + '%'],
              ]}
            />
          </div>
        </div>
        <Plot
          title={zh ? '亮度 ÷ 满相亮度' : 'Brightness ÷ full-phase brightness'}
          xLabel={zh ? '相位角 α (°)' : 'Phase angle α (°)'}
          xTicks={crescent ? [90, 100, 110, 120, 130, 140, 150] : [0, 30, 60, 90, 120, 150, 180]}
          yTicks={crescent ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 0.2, 0.4, 0.6, 0.8, 1]}
          cursor={phase}
          curves={[
            { name: 'H–G', points: sample(from, to, to - from, (a) => henyeyGreenstein(a, g)) },
            { name: 'Lambert', points: sample(from, to, to - from, lambert), dash: '9 5' },
          ]}
        />
      </div>
      <p>
        {zh
          ? '在 115° 处，g = −0.30 的曲线约为 Lambert 球的 1.6 倍。如果用 Lambert 球估计望远镜需要的曝光时间，就会低估月牙阶段的亮度。不过 H–G 在 180° 处并不归零，那时已经没有受光面，所以它只适合描述有数据的范围。'
          : 'At 115° the curve with g = −0.30 is about 1.6 times the Lambertian value. A telescope plan based on the Lambertian sphere would underestimate the brightness of a crescent planet. H–G does not reach zero at 180°, where no lit surface remains, so it describes only the range with data.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '两条曲线都在 0° 处归一。原文没有印出 H–G 公式，这里选用的符号约定使负的 g 对应亮度随相位角下降，与图 2a 一致。论文还用几何反照率把曲线缩放到高相位角数据，本页没有做这一步。'
          : 'Both curves equal 1 at 0°. The paper does not print its H–G formula. The sign convention here makes a negative g fade with phase, as in Fig. 2a. The paper also scales the curve to the high-phase data with a geometric albedo, a step not repeated here.'}
      </p>
    </>
  )
}

function CrescentEarth({ zh, phase }: { zh: boolean; phase: number }) {
  const gradientId = useId()
  const R = 92
  const angle = (phase * Math.PI) / 180
  // The Sun is on the right. The terminator crosses the equator at -R cos(phase).
  const semi = Math.abs(R * Math.cos(angle))
  const lit = `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${semi} ${R} 0 0 ${phase > 90 ? 0 : 1} 0 ${-R}Z`
  const x = R * Math.sin(angle / 2)
  return (
    <figure className="min-w-0 rounded-2xl bg-slate-950 p-3 text-slate-100">
      <svg
        viewBox="-150 -112 300 224"
        role="img"
        className="mx-auto block w-full max-w-md text-[13px]"
        fill="currentColor"
        aria-label={
          zh ? '从探测器方向看到的地球，太阳在右侧，亮点为镜面反光的位置' : 'Earth seen from the spacecraft with the Sun to the right. The bright spot marks the specular point'
        }
      >
        <defs>
          <radialGradient id={gradientId}>
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="#fde68a" stopOpacity=".85" />
            <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r={R} fill="#14223d" stroke="#475569" />
        <path d={lit} fill="#3b82c4" />
        <circle cx={x} r="20" fill={`url(#${gradientId})`} />
        <text x="104" y="-88" fill="#fcd34d">
          {zh ? '太阳 →' : 'Sun →'}
        </text>
        <text x="-146" y="104" fill="#cbd5e1">
          α = {phase}°
        </text>
      </svg>
      <figcaption className="text-center text-xs text-slate-300">
        {zh ? '反光点位于日下点与星下点的正中间' : 'The glint lies midway between the sub-solar and sub-spacecraft points'}
      </figcaption>
    </figure>
  )
}

function Glint({ zh }: { zh: boolean }) {
  const [phase, setPhase] = useState(115)
  const [um, setUm] = useState(1.6)
  const here = glint(phase, um)
  const green = glint(phase, 0.5)
  return (
    <>
      <p>
        {zh
          ? '平静的水面像镜子。入射角等于反射角，所以反光点上的入射角正好是相位角的一半。相位角越大，光线越倾斜，水面的反射率就越高，反光点也越靠近地球边缘。图 4a 在 115° 相位角拍到的正是边缘附近的一团亮光。'
          : 'Calm water acts as a mirror. The angles of incidence and reflection are equal, so at the glint the incidence angle is half the phase angle. A larger phase means more grazing light, a more reflective surface and a glint closer to the limb. Figure 4a shows such a glow near the limb at 115°.'}
      </p>
      <p>
        {zh
          ? '倾斜的光线也要穿过更厚的空气。空气分子对短波散射得更强，光学厚度大致随波长的四次方下降，所以可见光的反光被削弱，近红外几乎不受影响。'
          : 'Slanted light also crosses more air. Molecules scatter short wavelengths far more strongly, with an optical depth that falls roughly as the fourth power of wavelength. Visible glint is dimmed, while near-infrared glint passes almost untouched.'}
      </p>
      <MathFormula
        display
        tex={String.raw`\text{glint}(\alpha,\lambda)\propto \underbrace{R_{\text F}(\alpha/2)}_{\text{Fresnel}}\;\underbrace{\exp\!\left[-\frac{2\,\tau_{\text R}(\lambda)}{\cos(\alpha/2)}\right]}_{\text{two passes through air}}`}
      />
      <div className={labGrid}>
        <div className="min-w-0 space-y-4">
          <CrescentEarth zh={zh} phase={phase} />
          <div className={panel}>
            <Slider label={zh ? '相位角 α (°)' : 'Phase angle α (°)'} value={phase} min={60} max={150} onChange={setPhase} />
            <Slider label={zh ? '波长 (µm)' : 'Wavelength (µm)'} value={um} min={0.4} max={2.4} step={0.02} digits={2} onChange={setUm} />
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          <Plot
            title={zh ? '反光穿过晴空的比例' : 'Share of the glint that crosses clear air'}
            xLabel={zh ? '波长 (µm)' : 'Wavelength (µm)'}
            xTicks={[0.4, 0.8, 1.2, 1.6, 2, 2.4]}
            yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
            cursor={um}
            curves={[
              { name: `α = ${phase}°`, points: sample(0.4, 2.4, 100, (l) => glint(phase, l).transmission) },
              { name: zh ? '参考 α = 60°' : 'Reference α = 60°', points: sample(0.4, 2.4, 100, (l) => glint(60, l).transmission), dash: '9 5' },
            ]}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '水面入射角' : 'Incidence on water', here.incidence.toFixed(1) + '°'],
                [zh ? '水面反射率' : 'Water reflectance', (100 * here.mirror).toFixed(1) + '%'],
                [zh ? '穿过大气的比例' : 'Passed by the air', (100 * here.transmission).toFixed(1) + '%'],
                [zh ? '相对 0.5 µm 的反光' : 'Glint relative to 0.5 µm', (here.signal / green.signal).toFixed(2) + ' ×'],
              ]}
            />
          </div>
        </div>
      </div>
      <p>
        {zh
          ? '在 115° 处，1.6 µm 的反光约为 0.5 µm 的 1.7 倍。这只比较了反光本身。论文引用的模型预测，120° 时整个地球在 1,600 nm 处增亮约 30%，两个数字的含义不同，因为大部分反射光来自云和陆地。'
          : 'At 115° the glint at 1.6 µm is about 1.7 times that at 0.5 µm. This compares the glint alone. The models cited in the paper predict a brightening of about 30% for the whole disk at 1,600 nm and 120°. The two numbers differ in meaning, since most reflected light comes from clouds and land.'}
      </p>
      <p>
        {zh
          ? '实测中，反射率在 1,500 nm 以上持平或随相位角上升，但在 1,350–1,400 和 1,800–1,900 nm 的水汽吸收带内没有这种趋势。云也会贡献一部分：从 700 到 850 nm，低纬度云的反射率高 8%，反光区高 12%。'
          : 'In the data, reflectance above 1,500 nm levels off or rises with phase, but not inside the water-vapour bands at 1,350–1,400 and 1,800–1,900 nm. Clouds contribute too. From 700 to 850 nm, low-latitude clouds gain 8% in reflectance and the glint 12%.'}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {zh
          ? '教学模型只含平静水面的菲涅耳反射（折射率 1.33）和平行平面大气的瑞利散射，没有云、气溶胶、水汽吸收和海浪。瑞利光学厚度取自 Hansen 与 Travis（1974）的公式。'
          : 'This teaching model has only Fresnel reflection from calm water (index 1.33) and Rayleigh scattering in a plane-parallel atmosphere. It leaves out clouds, aerosols, water-vapour absorption and waves. The Rayleigh depth uses the formula of Hansen and Travis (1974).'}
      </p>
    </>
  )
}

function FieldOfView({ zh, range }: { zh: boolean; range: number }) {
  const { diameter } = spot(range)
  // 1 mrad is 44 units.
  const unit = 44
  return (
    <figure className="min-w-0 rounded-2xl bg-slate-950 p-3 text-slate-100">
      <svg
        viewBox="-150 -112 300 224"
        role="img"
        className="mx-auto block w-full max-w-md text-[13px]"
        fill="currentColor"
        aria-label={zh ? '4 毫弧度的光谱仪视场与地球视直径的比较' : 'The 4 mrad spectrometer field compared with the apparent size of Earth'}
      >
        <circle r={(diameter / 2) * unit} fill="#3b82c4" fillOpacity=".85" />
        <circle r={2 * unit} fill="none" stroke="#fcd34d" strokeWidth="2" strokeDasharray="6 5" />
        <path d={`M-22 100H22M-22 95v10M22 95v10`} stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="30" y="104" fill="#cbd5e1">
          1 mrad
        </text>
        <text x="-146" y="-96" fill="#fcd34d">
          {zh ? '视场 4 mrad' : 'Field 4 mrad'}
        </text>
      </svg>
      <figcaption className="text-center text-xs text-slate-300">
        {zh ? '蓝色为整个地球圆面，未画出明暗界线' : 'Blue is the full disk of Earth, without the terminator'}
      </figcaption>
    </figure>
  )
}

function Spot({ zh }: { zh: boolean }) {
  const [range, setRange] = useState(17)
  const s = spot(range)
  return (
    <>
      <p>
        {zh
          ? 'OVIRS 不成像，它把 4 mrad 圆形视场内的光合成一条光谱。探测器从约 1,700 万公里外飞到约 300 万公里处，地球在视场中越来越大。地球没有填满视场时，作者用面积填充比例修正信号。'
          : 'OVIRS takes no picture. It merges all light in a circular 4 mrad field into one spectrum. As the range fell from about 17 to 3 million km, Earth grew within that field. While Earth underfilled it, the authors corrected the signal by the filled area.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '距离（百万公里）' : 'Range (million km)'}
            value={range}
            min={2.5}
            max={17}
            step={0.1}
            digits={1}
            onChange={setRange}
          />
          <div aria-live="polite" className="[&>dl]:grid-cols-2!">
            <Readings
              items={[
                [zh ? '地球视直径' : 'Apparent diameter', s.diameter.toFixed(2) + ' mrad'],
                [zh ? '视场填充' : 'Field filled', s.overfilled ? (zh ? '已溢出' : 'Overfilled') : (100 * s.fill).toFixed(1) + '%'],
                ['PolyCam', s.polyCamPixels.toFixed(0) + ' px'],
                ['MapCam', s.mapCamPixels.toFixed(0) + ' px'],
              ]}
            />
          </div>
        </div>
        <FieldOfView zh={zh} range={range} />
      </div>
      <p>
        {zh
          ? '最远时地球只占视场面积的 3.5%。到约 320 万公里处，地球开始超出视场。论文中 115° 的数据就处于这种情况，作者没有再作填充修正，视场指向还有约 1 mrad 的不确定度。反光点恰好在边缘附近，指向稍有偏差就会影响它是否落在视场内。'
          : 'At the largest range Earth fills 3.5% of the field. At about 3.2 million km it begins to spill over. The 115° data in the paper are in this regime. No fill correction was applied, and the pointing is uncertain by about 1 mrad. The glint sits near the limb, so a small pointing error can decide whether it falls inside.'}
      </p>
      <p>
        {zh
          ? '作者因此用相机图像佐证。PolyCam 在几乎同一时刻拍到边缘附近的弥散亮斑，与 NOAA-20 卫星的低相位角图像比对后，可以排除高云和海冰。'
          : 'The camera images therefore carry much of the argument. PolyCam recorded a diffuse bright spot near the limb at almost the same moment, and a comparison with low-phase images from the NOAA-20 satellite rules out high clouds or ice.'}
      </p>
    </>
  )
}

function Limits({ zh }: { zh: boolean }) {
  return (
    <>
      <DataTable
        caption={zh ? '这次飞越与未来的系外行星观测' : 'This fly-by and future exoplanet observations'}
        head={zh ? ['', 'APEX 看地球', '宜居世界天文台（计划）'] : ['', 'APEX at Earth', 'Habitable Worlds Observatory (planned)']}
        rows={[
          [zh ? '相位角' : 'Phase', zh ? '约 90–115°，另有 3° 定标' : 'About 90–115°, plus 3° calibration', '30–60° · 120–150°'],
          [zh ? '空间分辨' : 'Resolution', zh ? '相机可分辨云和反光' : 'Cameras resolve clouds and glint', zh ? '整颗行星只是一个点' : 'The whole planet is one point'],
          [zh ? '已知条件' : 'Known in advance', zh ? '有海洋、云量可查' : 'Ocean present, clouds on record', zh ? '云和表面都未知' : 'Clouds and surface unknown'],
        ]}
      />
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {zh
            ? '反光最强的 120–150° 尚未覆盖。作者计划在 2027 年春季和 2029 年冬季的飞越中补充更完整的相位角。'
            : 'The range of strongest glint, 120–150°, is not yet covered. Fly-bys in spring 2027 and winter 2029 are planned to fill in more phase angles.'}
        </li>
        <li>
          {zh
            ? '红外增亮只能部分归因于海面反光。作者的措辞是“高度提示”，并列出了云和视场偏移的影响。'
            : 'The infrared rise is only partly attributed to glint. The authors call it “highly suggestive” and list clouds and field offsets as other contributors.'}
        </li>
        <li>
          {zh
            ? '光谱的绝对定标有不确定度，辐射亮度约 5%，反射率约 7%。一次飞越也无法区分季节变化。'
            : 'Absolute calibration is uncertain by about 5% in radiance and 7% in reflectance. One fly-by cannot separate seasonal changes.'}
        </li>
      </ul>
      <p>
        {zh ? '本页没有处理原始光谱，也没有运行三维地球模型。观测数据见 ' : 'This page does not process the spectra or run a three-dimensional Earth model. The observations are at '}
        <a className={linkStyle} href="https://doi.org/10.5281/zenodo.20400716" target="_blank" rel="noreferrer">
          Zenodo 20400716
        </a>
        {zh ? '。' : '.'}
      </p>
    </>
  )
}

export default function EarthPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      related={[
        ['gwtc6-gravitational-waves', zh ? 'GWTC-6.0 引力波目录' : 'GWTC-6.0 gravitational waves'],
        ['global-carbon-budget-2026', zh ? '全球碳收支 2026' : 'Global Carbon Budget 2026'],
      ]}
      content={{
        phase: <Phase zh={zh} />,
        glint: <Glint zh={zh} />,
        spot: <Spot zh={zh} />,
        limits: <Limits zh={zh} />,
      }}
    />
  )
}
