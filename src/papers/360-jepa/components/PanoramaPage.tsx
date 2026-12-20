import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { DataTable, Options, Readings, Slider, Study, labGrid, linkStyle, panel } from '../../_shared/Study'
import { meta, sections, fullText, bibtex, community } from '../data/study'
import { transport, projectCircle, alignmentGain, variants } from '../engine/rays'

function RayLab({ zh }: { zh: boolean }) {
  const [lon, setLon] = useState(0)
  const [lat, setLat] = useState(0)
  const [tilt, setTilt] = useState(60)
  const ray = transport(lon, lat, tilt)
  const title = zh ? '等距柱状投影中的同一圈光线' : 'One circle of rays in equirectangular coordinates'
  return (
    <>
      <div className={labGrid}>
        <div className={panel}>
          <Slider
            label={zh ? '学生经度 (°)' : 'Student longitude (°)'}
            value={lon}
            min={-180}
            max={179}
            onChange={setLon}
          />
          <Slider
            label={zh ? '学生纬度 (°)' : 'Student latitude (°)'}
            value={lat}
            min={-85}
            max={85}
            onChange={setLat}
          />
          <Slider label={zh ? '倾角 (°)' : 'Tilt (°)'} value={tilt} min={0} max={90} onChange={setTilt} />
          <button
            type="button"
            className="rounded-xl bg-blue-700 px-4 py-2 text-sm text-white hover:bg-blue-800"
            onClick={() => {
              setLon(0)
              setLat(0)
              setTilt(60)
            }}
          >
            {zh ? '回到赤道示例' : 'Reset equator example'}
          </button>
        </div>
        <figure className={panel}>
          <figcaption className="text-sm font-semibold">{title}</figcaption>
          <svg viewBox="-48 -14 556 302" className="w-full" role="img" aria-label={title}>
            {[-180, -90, 0, 90, 180].map((v) => (
              <g key={v} transform={'translate(' + ((v + 180) * 4) / 3 + ' 0)'}>
                <path d="M0 0V240" stroke="currentColor" opacity=".25" />
                <text y="274" textAnchor="middle" fontSize="16" fill="currentColor">
                  {v}°
                </text>
              </g>
            ))}
            {[-90, -45, 0, 45, 90].map((v) => (
              <g key={v} transform={'translate(0 ' + ((90 - v) * 4) / 3 + ')'}>
                <path d="M0 0H480" stroke="currentColor" opacity=".25" />
                <text y="5" x="-6" textAnchor="end" fontSize="16" fill="currentColor">
                  {v}°
                </text>
              </g>
            ))}
            <g className="text-slate-600 dark:text-slate-300" stroke="currentColor">
              <line
                x1="0"
                x2="480"
                y1={((90 - lat) * 4) / 3}
                y2={((90 - lat) * 4) / 3}
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
              <circle
                cx={((lon + 180) * 4) / 3}
                cy={((90 - lat) * 4) / 3}
                r="9"
                fill="none"
                strokeWidth="3"
              />
            </g>
            <path
              d={projectCircle(lat, tilt)}
              className="text-blue-700 dark:text-blue-300"
              stroke="currentColor"
              fill="none"
              strokeWidth="3"
            />
            {ray.u === null ? (
              <line
                x1="0"
                x2="480"
                y1={ray.v * 240}
                y2={ray.v * 240}
                className="text-amber-600 dark:text-amber-300"
                stroke="currentColor"
                strokeWidth="4"
              />
            ) : (
              <circle
                cx={ray.u * 480}
                cy={ray.v * 240}
                r="6"
                fill="currentColor"
                className="text-amber-600 dark:text-amber-300"
              />
            )}
          </svg>
          <p className="text-xs leading-5">
            {zh
              ? '灰虚线和空心圈标出学生视角的纬线与选中点。蓝线和金色标记显示它们在教师视角的位置，左右边缘相接。'
              : 'The dashed parallel and open circle are in the student frame. The blue curve and gold marker show the same rays in the teacher frame. Left and right edges meet.'}
          </p>
        </figure>
      </div>
      <Readings
        items={[
          [zh ? '教师经度' : 'Teacher longitude', ray.lon === null ? '—' : ray.lon.toFixed(1) + '°'],
          [zh ? '教师纬度' : 'Teacher latitude', ray.lat.toFixed(1) + '°'],
          [zh ? '学生相对权重' : 'Student weight', ray.weight.toFixed(3)],
          [zh ? '局部面积比' : 'Local area ratio', ray.area === null ? '—' : ray.area.toFixed(2) + '×'],
        ]}
      />
      <p aria-live="polite">
        {ray.lon === null
          ? zh
            ? '选中点恰在极点，所有经度对应同一个方向。图中整条金色边线表示这个点，局部面积比在这里无定义。'
            : 'At the pole all longitudes refer to one direction. The gold edge represents that single point. The local area ratio is undefined.'
          : zh
            ? '本例绕 y 轴转动，z 轴指北。默认设置把赤道中央的点送到北纬 60°，它附近的投影面积变为两倍。回到默认设置后，把倾角推到 90°，观察极点处的变化。'
            : 'Here z points north and the rotation is about y. The default moves the center of the equator to 60° north, doubling the nearby projected area. Reset the example and push the tilt to 90° to see the singularity.'}
      </p>
      <MathFormula
        display
        tex="d\Omega=\cos\phi\,d\lambda\,d\phi,\qquad \left|\det D\Phi_R\right|=\frac{\cos\phi_S}{\cos\phi_T}"
      />
      <p>
        {zh
          ? '同一小块立体角在旋转前后保持不变。两边各写一次上式中的面积元并相除，就得到归一化图上的局部面积比。学生图中越靠近两极，每格覆盖的球面越小，所以损失用学生纬度的余弦加权。'
          : 'The solid angle of a tiny patch is conserved. Equate the area elements before and after rotation, then divide to get the local area ratio in normalized map coordinates. A student grid cell covers less sphere near a pole, so its loss receives a cosine-latitude weight.'}
      </p>
    </>
  )
}

function Factorial({ zh }: { zh: boolean }) {
  const [target, setTarget] = useState<'P' | 'C'>('P')
  const change = alignmentGain(target)
  return (
    <>
      <p>
        {zh
          ? 'P 让学生预测 8,192 个学习到的原型上的概率分布，C 直接预测连续特征。Same 让教师与学生共享画面朝向，Cross 把学生射线变换到直立教师的坐标系。先固定目标类型，再读两行之间的变化。'
          : 'P predicts a distribution over 8,192 learned prototypes. C predicts continuous features. Same shares the student orientation with the teacher. Cross maps student rays to an upright teacher. Hold the target type fixed to isolate the frame comparison.'}
      </p>
      <Options<'P' | 'C'>
        label={zh ? '固定预测目标' : 'Hold target fixed'}
        choices={[
          ['P', zh ? 'P 概率' : 'P · probabilistic'],
          ['C', zh ? 'C 连续' : 'C · continuous'],
        ]}
        value={target}
        onChange={setTarget}
      />
      <DataTable
        caption={
          zh
            ? '表 3 · DINOv3-L，适配结果为 3 个随机种子的均值，单位 %'
            : 'Table 3 · DINOv3-L, adapted rows averaged over three seeds (%)'
        }
        head={
          zh
            ? ['配置', '直立 mIoU', '旋转 mIoU', '深度 δ₁']
            : ['Variant', 'Upright mIoU', 'Rotated mIoU', 'Depth δ₁']
        }
        rows={variants.map((r) => [r.name, r.upright.toFixed(2), r.rotated.toFixed(2), r.depth.toFixed(2)])}
        active={change.index}
      />
      <p aria-live="polite">
        {target}-Cross − {target}-Same · {zh ? '旋转' : 'Rotated'} mIoU +{change.rotated.toFixed(2)} pp ·{' '}
        {zh ? '深度' : 'Depth'} δ₁ +{change.depth.toFixed(2)} pp
      </p>
      <p>
        {zh
          ? 'mIoU 衡量预测分割区域与真实区域的重合程度，δ₁ 衡量深度预测落在容许误差内的比例。两项指标都越高越好。P-Cross 在分割上领先，C-Cross 在深度上领先。另看表 5 的 V-JEPA 2.1-L，单独对齐可见区时旋转 mIoU 为 46.10%，单独对齐遮挡区为 42.03%。可见的像素仍能教会模型抵抗形变。'
          : 'mIoU measures overlap between predicted and true regions. Depth δ₁ counts predictions within an error tolerance. Higher is better for both. P-Cross leads on segmentation, C-Cross on depth. In a separate V-JEPA 2.1-L experiment in Table 5, crossing only visible targets gives 46.10% rotated mIoU versus 42.03% for crossing only masked targets. Even visible pixels can teach robustness to projection changes.'}
      </p>
    </>
  )
}

export default function PanoramaPage(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      {...{ meta, sections, fullText, bibtex }}
      content={{
        rays: (
          <>
            <p>
              {zh
                ? '想象站在原地仰头看天花板。对全景相机而言，只要光心不动，旋转前后每个方向都能找到对应方向。训练时，学生只看到一部分被旋转的全景图，动量教师看到完整画面。要预测同一物体的特征，先要知道该去教师图的哪个位置取值。'
                : 'Imagine looking up at the ceiling without moving the camera center. A full panorama retains every viewing direction under rotation. The student sees a masked, rotated view while the moving-average teacher sees the entire panorama. To predict features of the same object, first find the teacher location that looks along the same ray.'}
            </p>
            <MathFormula display tex="R_Tu_T=R_Su_S\quad\Longrightarrow\quad u_T=R_T^{-1}R_Su_S" />
            <p>
              {zh
                ? '式 (1) 中，先用学生旋转矩阵把单位射线送入共同坐标系，再用教师旋转矩阵的逆转到教师视角。式 (2) 用经度 λ 和纬度 φ 将这条射线展开为图像坐标，横向每跨过一圈就回到原点。'
                : 'In Eq. 1 the student rotation sends a unit ray into the shared frame, then the inverse teacher rotation brings it into the target frame. Eq. 2 maps longitude λ and latitude φ to image coordinates with horizontal wraparound.'}
            </p>
            <MathFormula
              display
              tex="\pi(u)=\left(\left(\frac{\lambda}{2\pi}+\frac12\right)\bmod 1,\ \frac12-\frac{\phi}{\pi}\right)"
            />
            <p>
              {zh
                ? '连续坐标让 16 × 32 的学生特征网格可以查询 24 × 48 的教师网格。式 (3) 对相邻特征做跨接缝双线性插值。部署时仅保留学生编码器。'
                : 'Continuous coordinates let a 16 × 32 student grid query a 24 × 48 teacher grid. Eq. 3 interpolates neighboring features bilinearly across the seam. Only the student encoder remains at deployment.'}
            </p>
          </>
        ),
        projection: <RayLab zh={zh} />,
        contrast: <Factorial zh={zh} />,
        limits: (
          <>
            <p>
              {zh
                ? '固定光心是精确配准的前提。相机发生平移时，近处和远处的物体会有不同视差，遮挡也会改变。实验台只计算连续几何，离散插值和网络训练仍会引入误差。这里没有重训模型。'
                : 'Exact correspondence assumes a fixed camera center. Translation introduces depth-dependent parallax and changes occlusion. The lab computes continuous geometry alone. Sampling and learned features can still introduce error. No model was retrained here.'}
            </p>
            <p>
              {zh
                ? '预印本 v2，依据第 4、7 节和表 3、5。社区记录见 '
                : 'Preprint v2, based on §§4 and 7 and Tables 3 and 5. See '}
              <a href={community} target="_blank" rel="noreferrer" className={linkStyle}>
                Hugging Face · #1 Paper of the day ↗
              </a>
            </p>
          </>
        ),
      }}
      related={[
        ['recurloop-transformer', 'Recurloop Transformer'],
        ['egxc-equivariant-nonlocal-dft', zh ? 'EG-XC 的等变性' : 'Equivariance in EG-XC'],
      ]}
    />
  )
}
