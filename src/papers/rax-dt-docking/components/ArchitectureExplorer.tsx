import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/papers'
import { DOCKER_CONTAINERS, type ContainerNodeMeta } from '../data/validationData'

type AssistantAuditMode = 'zero-trust' | 'naive-hallucination'

export function ArchitectureExplorer({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [selectedId, setSelectedId] = useState<ContainerNodeMeta['id']>('worker')
  const [apiKeyProvided, setApiKeyProvided] = useState(false)
  const [auditMode, setAuditMode] = useState<AssistantAuditMode>('zero-trust')

  const selected =
    DOCKER_CONTAINERS.find((c) => c.id === selectedId) ?? DOCKER_CONTAINERS[2]

  const nodeColor = (id: ContainerNodeMeta['id']) => {
    const isSel = id === selectedId
    if (id === 'assistant') {
      return apiKeyProvided
        ? isSel
          ? '#1d4ed8'
          : isDark
            ? '#1e3a8a'
            : '#dbeafe'
        : isSel
          ? '#475569'
          : isDark
            ? '#1e293b'
            : '#e2e8f0'
    }
    if (isSel) return isDark ? '#2563eb' : '#0f172a'
    return isDark ? '#1e293b' : '#f8fafc'
  }

  const nodeText = (id: ContainerNodeMeta['id']) => {
    if (id === selectedId) return '#ffffff'
    return isDark ? '#e2e8f0' : '#0f172a'
  }

  return (
    <section id="rax-arch" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 02 · 五容器架构与零信任助手 (Fig. 1 & Sec. 2.8)' : 'Module 02 · 5-Container Stack & Zero-Trust Assistant (Fig. 1)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '单命令 Docker Compose 本地部署，如何避免对话助手“幻觉造假任务”？'
                  : 'Five Local Containers, Zero Nested Docker, and Database-Verified Assistant Replies'}
              </h2>
            </div>

            <Switch
              size="md"
              theme={isDark ? 'dark' : 'light'}
              color="#1d4ed8"
              checked={apiKeyProvided}
              onChange={setApiKeyProvided}
              label={lang === 'zh' ? '配置可选 OpenAI API Key' : 'Optional OpenAI Key'}
              description={
                apiKeyProvided
                  ? lang === 'zh'
                    ? '仅对话助手走外部 HTTPS'
                    : 'Only assistant calls external HTTPS'
                  : lang === 'zh'
                    ? '100% 离线本地运行'
                    : '100% local execution'
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Interactive Fig. 1 Container Topology */}
            <div className="rounded-2xl border border-black/8 bg-white/60 p-4 lg:col-span-7 dark:border-white/10 dark:bg-slate-950/40">
              <svg
                viewBox="0 0 720 330"
                className="w-full select-none"
                role="img"
                aria-label="RaX-DT 5-container Docker Compose architecture diagram"
              >
                {/* Docker Compose boundary */}
                <rect
                  x="16"
                  y="14"
                  width="500"
                  height="302"
                  rx="16"
                  fill="none"
                  stroke={isDark ? '#475569' : '#64748b'}
                  strokeDasharray="6 4"
                  strokeWidth="1.4"
                />
                <text x="32" y="34" className="fill-slate-600 font-mono-tech text-[11px] font-semibold dark:fill-slate-400">
                  Docker Compose (5 Local Containers · Single-User)
                </text>

                {/* Connectors */}
                <g stroke={isDark ? '#64748b' : '#475569'} strokeWidth="1.5" fill="none">
                  {/* Frontend <-> Backend */}
                  <line x1="256" y1="96" x2="256" y2="128" />
                  {/* Backend <-> Redis */}
                  <line x1="256" y1="186" x2="256" y2="232" />
                  {/* Backend <-> Postgres */}
                  <line x1="340" y1="158" x2="545" y2="255" />
                  {/* Celery <-> Redis */}
                  <line x1="176" y1="262" x2="205" y2="262" />
                  {/* Backend <-> Assistant */}
                  <line x1="345" y1="155" x2="540" y2="155" />
                  {/* Assistant -> OpenAI external */}
                  <line
                    x1="620"
                    y1="126"
                    x2="620"
                    y2="88"
                    strokeDasharray="4 4"
                    stroke={apiKeyProvided ? '#1d4ed8' : '#94a3b8'}
                  />
                </g>

                {/* External OpenAI Cloud Box */}
                <rect
                  x="536"
                  y="24"
                  width="168"
                  height="62"
                  rx="12"
                  fill={apiKeyProvided ? (isDark ? '#172554' : '#eff6ff') : 'transparent'}
                  stroke={apiKeyProvided ? '#1d4ed8' : '#94a3b8'}
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                />
                <text x="620" y="50" textAnchor="middle" className="fill-slate-700 font-mono-tech text-[11px] font-semibold dark:fill-slate-200">
                  OpenAI API (HTTPS)
                </text>
                <text x="620" y="68" textAnchor="middle" className="fill-slate-500 font-mono-tech text-[10px] dark:fill-slate-400">
                  {apiKeyProvided ? 'Enabled by API Key' : 'Disabled (Fixed Fallback)'}
                </text>

                {/* Container 1: Frontend */}
                <g className="cursor-pointer" onClick={() => setSelectedId('frontend')}>
                  <rect
                    x="156"
                    y="46"
                    width="200"
                    height="50"
                    rx="10"
                    fill={nodeColor('frontend')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="256" y="68" textAnchor="middle" fill={nodeText('frontend')} className="font-mono-tech text-[11px] font-semibold">
                    1. Frontend (React + Nginx)
                  </text>
                  <text x="256" y="84" textAnchor="middle" fill={nodeText('frontend')} fillOpacity="0.8" className="font-mono-tech text-[10px]">
                    REST + WebSocket + NGL 3D
                  </text>
                </g>

                {/* Container 2: Backend */}
                <g className="cursor-pointer" onClick={() => setSelectedId('backend')}>
                  <rect
                    x="156"
                    y="128"
                    width="190"
                    height="58"
                    rx="10"
                    fill={nodeColor('backend')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="251" y="153" textAnchor="middle" fill={nodeText('backend')} className="font-mono-tech text-[11px] font-semibold">
                    2. Backend (FastAPI)
                  </text>
                  <text x="251" y="170" textAnchor="middle" fill={nodeText('backend')} fillOpacity="0.8" className="font-mono-tech text-[10px]">
                    Uvicorn · DB Verification
                  </text>
                </g>

                {/* Container 3: Celery Worker */}
                <g className="cursor-pointer" onClick={() => setSelectedId('worker')}>
                  <rect
                    x="32"
                    y="224"
                    width="154"
                    height="74"
                    rx="10"
                    fill={nodeColor('worker')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="109" y="248" textAnchor="middle" fill={nodeText('worker')} className="font-mono-tech text-[11px] font-semibold">
                    3. Celery Worker
                  </text>
                  <text x="109" y="266" textAnchor="middle" fill={nodeText('worker')} fillOpacity="0.85" className="font-mono-tech text-[9.5px]">
                    GNINA v1.3 + OpenBabel
                  </text>
                  <text x="109" y="281" textAnchor="middle" fill={nodeText('worker')} fillOpacity="0.85" className="font-mono-tech text-[9.5px]">
                    RDKit + P2Rank + Fpocket
                  </text>
                </g>

                {/* Container 4: Redis */}
                <g className="cursor-pointer" onClick={() => setSelectedId('redis')}>
                  <rect
                    x="205"
                    y="232"
                    width="115"
                    height="60"
                    rx="10"
                    fill={nodeColor('redis')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="262" y="258" textAnchor="middle" fill={nodeText('redis')} className="font-mono-tech text-[11px] font-semibold">
                    4. Redis
                  </text>
                  <text x="262" y="274" textAnchor="middle" fill={nodeText('redis')} fillOpacity="0.8" className="font-mono-tech text-[9.5px]">
                    Queue & PDB Cache
                  </text>
                </g>

                {/* Container 5: PostgreSQL */}
                <g className="cursor-pointer" onClick={() => setSelectedId('postgres')}>
                  <rect
                    x="342"
                    y="232"
                    width="156"
                    height="60"
                    rx="10"
                    fill={nodeColor('postgres')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="420" y="258" textAnchor="middle" fill={nodeText('postgres')} className="font-mono-tech text-[11px] font-semibold">
                    5. PostgreSQL
                  </text>
                  <text x="420" y="274" textAnchor="middle" fill={nodeText('postgres')} fillOpacity="0.8" className="font-mono-tech text-[9.5px]">
                    Ground-Truth Job State
                  </text>
                </g>

                {/* Optional Assistant Module */}
                <g className="cursor-pointer" onClick={() => setSelectedId('assistant')}>
                  <rect
                    x="536"
                    y="126"
                    width="168"
                    height="64"
                    rx="10"
                    fill={nodeColor('assistant')}
                    stroke={isDark ? '#475569' : '#94a3b8'}
                  />
                  <text x="620" y="153" textAnchor="middle" fill={nodeText('assistant')} className="font-mono-tech text-[11px] font-semibold">
                    LLM Assistant
                  </text>
                  <text x="620" y="171" textAnchor="middle" fill={nodeText('assistant')} fillOpacity="0.85" className="font-mono-tech text-[9.5px]">
                    Content-Type + Confirm
                  </text>
                </g>
              </svg>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '点击任意容器节点查看架构细节 · API 与 Celery Worker 共享同镜像直调 GNINA，无嵌套容器损耗。'
                  : 'Click any container to inspect details · API & Celery Worker share one image calling GNINA directly (no Docker-in-Docker).'}
              </div>
            </div>

            {/* Right Panel: Selected Container + Zero-Trust Assistant Simulation */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold text-blue-700 uppercase dark:text-blue-400">
                    {selected.name}
                  </span>
                  <span className="rounded-full border border-slate-500/20 px-2 py-0.5 font-mono-tech text-[10px] text-slate-600 dark:text-slate-300">
                    {selected.stack}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {selected.role[lang]}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {selected.details[lang]}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'zh' ? '零信任助手防护对比 (Sec. 2.8)' : 'Assistant Verification Guardrail (Sec. 2.8)'}
                  </span>
                  <GlassTabs<AssistantAuditMode>
                    aria-label="Assistant hallucination guard comparison"
                    size="sm"
                    value={auditMode}
                    onValueChange={setAuditMode}
                    options={[
                      { value: 'zero-trust', label: lang === 'zh' ? 'RaX-DT 数据库反查' : 'RaX-DT DB Check' },
                      { value: 'naive-hallucination', label: lang === 'zh' ? '无校验幻觉复现' : 'Unverified Prompt' },
                    ]}
                  />
                </div>

                {auditMode === 'zero-trust' ? (
                  <div className="space-y-2 font-mono-tech text-[11px] leading-relaxed">
                    <div className="rounded-lg bg-slate-900/5 p-2.5 text-slate-800 dark:bg-white/5 dark:text-slate-200">
                      1. Content-Parse → Classify receptor / ligand / reference (ignore filename)
                    </div>
                    <div className="rounded-lg bg-slate-900/5 p-2.5 text-slate-800 dark:bg-white/5 dark:text-slate-200">
                      2. Confirm → Restate receptor, ligand count & reference box centering before compute
                    </div>
                    <div className="rounded-lg border border-emerald-700/25 bg-emerald-700/8 p-2.5 text-emerald-900 dark:text-emerald-300">
                      3. DB Readback → Verify job_id exists in PostgreSQL for current session; else reject &amp; correct assistant claim.
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 font-mono-tech text-[11px] leading-relaxed">
                    <div className="rounded-lg border border-rose-700/25 bg-rose-700/8 p-2.5 text-rose-900 dark:text-rose-300">
                      [Observed Failure Mode] Assistant copied phrasing of a previous successful run and told the user: “Docking job #408 started!” — while PostgreSQL had ZERO records created. Prompt-only rules failed to prevent this.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
