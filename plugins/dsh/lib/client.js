/**
 * Client half of dsh-paper-explain.
 *
 * Surfaces:
 * - Left sidebar panel (`sidebar.panellist` + `main`) for full-width reading.
 * - Right sidebar tab (`betterSidebar.registerTab` when available, native
 *   `sidebarRightTabs` + `sidebar.right.pane.tab` otherwise) for side-by-side
 *   paper lookup during conversation.
 *
 * Embeds the built Paper Explainer SPA via an isolated iframe so its React 19,
 * Tailwind v4, and WebGL2 Liquid Glass runtime never collides with DSH's
 * React 18 host UI or global theme styles.
 */
window.__ModuleLoader__.load({
  id: 'dsh-paper-explain',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useRef, useCallback } = React

    const PANEL_ID = 'paper-explain'
    const TAB_ID = 'paper-explain:main'
    const DEFAULT_REMOTE_URL = 'https://felixjiashengfu.github.io/paper-explain/'
    const SOURCE_PREF_KEY = 'dsh_pe_source_pref'

    const STR = {
      zh: {
        panel: '论文精讲',
        title: 'Paper Explainer',
        tabDesc: '双语交互式科学论文精讲馆（本地离线 dist/ 与 GitHub Pages）',
        local: '本地',
        online: '在线',
        home: '首页',
        collections: '合集',
        reload: '刷新',
        copy: '复制链接',
        copied: '已复制',
        openExternal: '浏览器打开',
        checking: '正在检测本地离线构建…',
        localBadge: '离线 dist/',
        remoteBadge: 'GitHub Pages',
        statusWarn: '宿主状态接口未就绪，已回退到在线 GitHub Pages',
        localMissing: '未检测到本地 dist/，已使用在线 GitHub Pages（可在 ~/paper-explain 运行 npm run build 启用离线模式）。',
      },
      en: {
        panel: 'Papers',
        title: 'Paper Explainer',
        tabDesc: 'Bilingual interactive paper walkthroughs (local offline dist/ & GitHub Pages)',
        local: 'Local',
        online: 'Online',
        home: 'Hub',
        collections: 'Collections',
        reload: 'Reload',
        copy: 'Copy URL',
        copied: 'Copied',
        openExternal: 'Open',
        checking: 'Checking local offline build…',
        localBadge: 'Local dist/',
        remoteBadge: 'GitHub Pages',
        statusWarn: 'Host status route unavailable; falling back to GitHub Pages',
        localMissing: 'No local dist/ found; using GitHub Pages (run npm run build in ~/paper-explain to enable offline mode).',
      },
    }

    const STYLES = `
.dsh-pe-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Noto Sans SC", sans-serif;
  background: #f3f5f8;
  color: #0f172a;
}
.dsh-pe-root[data-theme="dark"] {
  background: #080a0f;
  color: #f1f5f9;
}
.dsh-pe-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 38px;
  padding: 4px 10px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(10px);
  flex-shrink: 0;
  flex-wrap: wrap;
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-bar {
  border-bottom-color: rgba(148, 163, 184, 0.18);
  background: rgba(15, 23, 42, 0.86);
}
.dsh-pe-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.dsh-pe-brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.dsh-pe-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 500;
  color: #0f766e;
  background: rgba(15, 118, 110, 0.1);
  border: 1px solid rgba(15, 118, 110, 0.22);
  white-space: nowrap;
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-badge {
  color: #5eead4;
  background: rgba(20, 184, 166, 0.14);
  border-color: rgba(94, 234, 212, 0.26);
}
.dsh-pe-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.06);
  border: 1px solid rgba(15, 23, 42, 0.08);
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-seg {
  background: rgba(148, 163, 184, 0.12);
  border-color: rgba(148, 163, 184, 0.16);
}
.dsh-pe-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}
.dsh-pe-btn:hover {
  background: rgba(15, 23, 42, 0.07);
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-btn:hover {
  background: rgba(148, 163, 184, 0.16);
}
.dsh-pe-btn[data-active="true"] {
  background: #ffffff;
  color: #0369a1;
  border-color: rgba(2, 132, 199, 0.25);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-btn[data-active="true"] {
  background: rgba(30, 41, 59, 0.95);
  color: #7dd3fc;
  border-color: rgba(125, 211, 252, 0.28);
}
.dsh-pe-btn-outline {
  border-color: rgba(15, 23, 42, 0.12);
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-btn-outline {
  border-color: rgba(148, 163, 184, 0.22);
}
.dsh-pe-note {
  padding: 4px 10px;
  font-size: 11px;
  color: #475569;
  background: rgba(2, 132, 199, 0.08);
  border-bottom: 1px solid rgba(2, 132, 199, 0.16);
  flex-shrink: 0;
}
.dsh-pe-root[data-theme="dark"] .dsh-pe-note {
  color: #cbd5e1;
  background: rgba(56, 189, 248, 0.1);
  border-bottom-color: rgba(125, 211, 252, 0.18);
}
.dsh-pe-frame-wrap {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
}
.dsh-pe-iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: inherit;
}
.dsh-pe-compact .dsh-pe-badge {
  display: none;
}
.dsh-pe-compact .dsh-pe-bar {
  padding: 4px 6px;
  gap: 4px;
}
.dsh-pe-compact .dsh-pe-btn {
  padding: 4px 6px;
}
`

    let CTX = null

    function lang() {
      try {
        const active = CTX?.locale?.getSnapshot?.().active
        if (typeof active === 'string' && active.toLowerCase().startsWith('en')) return 'en'
      } catch {
        // Fall through to zh
      }
      return 'zh'
    }

    const t = (key) => STR[lang()][key] ?? STR.zh[key] ?? key

    function safeGet(serviceName) {
      try {
        return CTX?.get?.(serviceName) ?? null
      } catch {
        return null
      }
    }

    function safeHttpUrl(raw) {
      try {
        const parsed = new URL(String(raw || DEFAULT_REMOTE_URL))
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return DEFAULT_REMOTE_URL
        parsed.hash = ''
        parsed.search = ''
        if (!parsed.pathname.endsWith('/')) parsed.pathname += '/'
        return parsed.href
      } catch {
        return DEFAULT_REMOTE_URL
      }
    }

    function routeUrl(relPath) {
      const clean = String(relPath || '').replace(/^\/+/, '')
      try {
        if (typeof window !== 'undefined' && window.location?.protocol === 'dsh-app:') {
          return new URL(`/${clean}`, window.location.origin).href
        }
        const base = new URL(document.baseURI || 'http://dsh.internal/')
        base.search = ''
        base.hash = ''
        if (!base.pathname.endsWith('/')) base.pathname += '/'
        return new URL(clean, base.href).href
      } catch {
        return `/${clean}`
      }
    }

    function detectTheme() {
      try {
        const el = document.documentElement
        if (el?.dataset?.theme === 'dark' || el?.classList?.contains('dark')) return 'dark'
        if (el?.dataset?.theme === 'light') return 'light'
        if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          return 'dark'
        }
      } catch {
        // Default light
      }
      return 'light'
    }

    function readPref() {
      try {
        const v = window.localStorage?.getItem(SOURCE_PREF_KEY)
        return v === 'local' || v === 'remote' ? v : null
      } catch {
        return null
      }
    }

    function writePref(value) {
      try {
        window.localStorage?.setItem(SOURCE_PREF_KEY, value)
      } catch {
        // Ignore storage failures in restricted contexts
      }
    }

    function PanelIcon({ size = 20 }) {
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: size,
          height: size,
          'aria-hidden': true,
          focusable: false,
        },
        h('path', {
          d: 'M6 3.5h8.2L18.5 7.8V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M14 3.5V8h4.5',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M8 11.5h8M8 15h5.2',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
        }),
        h('circle', {
          cx: 15.6,
          cy: 15.4,
          r: 1.6,
          fill: 'currentColor',
        }),
      )
    }

    function PaperExplainSurface({ compact = false }) {
      const [theme, setTheme] = useState(detectTheme)
      const [status, setStatus] = useState(null)
      const [statusError, setStatusError] = useState(false)
      const [pref, setPref] = useState(readPref)
      const [routeHash, setRouteHash] = useState('#/')
      const [reloadKey, setReloadKey] = useState(0)
      const [copied, setCopied] = useState(false)
      const iframeRef = useRef(null)
      const copyTimerRef = useRef(null)

      useEffect(() => {
        const el = document.documentElement
        if (!el || typeof MutationObserver !== 'function') return undefined
        const sync = () => setTheme(detectTheme())
        sync()
        const observer = new MutationObserver(sync)
        observer.observe(el, { attributes: true, attributeFilter: ['class', 'data-theme'] })
        return () => observer.disconnect()
      }, [])

      useEffect(() => {
        let cancelled = false
        setStatusError(false)
        if (typeof fetch !== 'function') {
          setStatusError(true)
          return undefined
        }

        fetch(routeUrl('paper-explain/api/status'), { cache: 'no-store' })
          .then(async (resp) => {
            if (cancelled) return
            if (!resp.ok) {
              setStatusError(true)
              return
            }
            const data = await resp.json().catch(() => null)
            if (cancelled) return
            if (!data || data.ok !== true) {
              setStatusError(true)
              return
            }
            setStatus(data)
          })
          .catch(() => {
            if (!cancelled) setStatusError(true)
          })

        return () => {
          cancelled = true
        }
      }, [reloadKey])

      useEffect(() => () => {
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      }, [])

      const remoteBase = safeHttpUrl(status?.remoteUrl)
      const localAvailable = Boolean(status?.localAvailable)
      const resolvedDefault = status?.defaultSource === 'local' && localAvailable ? 'local' : 'remote'
      const activeMode = localAvailable
        ? (pref === 'local' || pref === 'remote' ? pref : resolvedDefault)
        : 'remote'

      const baseSrc = activeMode === 'local' ? routeUrl('paper-explain/') : remoteBase
      const iframeSrc = `${baseSrc}${routeHash}`

      const currentShareUrl = useCallback(() => {
        let activeHash = routeHash
        try {
          const winHash = iframeRef.current?.contentWindow?.location?.hash
          if (typeof winHash === 'string' && winHash.startsWith('#/')) {
            activeHash = winHash
          }
        } catch {
          // Cross-origin remote frame: fall back to last known routeHash
        }
        return `${remoteBase}${activeHash === '#/' ? '' : activeHash}`
      }, [remoteBase, routeHash])

      const onSwitchMode = (next) => {
        setPref(next)
        writePref(next)
        setReloadKey((k) => k + 1)
      }

      const onJump = (nextHash) => {
        setRouteHash(nextHash)
        setReloadKey((k) => k + 1)
      }

      const onCopy = async () => {
        const url = currentShareUrl()
        try {
          await navigator.clipboard.writeText(url)
          setCopied(true)
          if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
          copyTimerRef.current = setTimeout(() => setCopied(false), 1600)
        } catch {
          // Clipboard permission may be unavailable in restricted frames
        }
      }

      const onOpenExternal = () => {
        const url = currentShareUrl()
        try {
          window.open(url, '_blank', 'noopener,noreferrer')
        } catch {
          // Ignore blocked popups
        }
      }

      const showChecking = !status && !statusError
      const showLocalMissingHint = Boolean(status) && !localAvailable && status.configuredSource === 'local'

      return h(
        'div',
        {
          className: compact ? 'dsh-pe-root dsh-pe-compact' : 'dsh-pe-root',
          'data-theme': theme,
        },
        h(
          'div',
          { className: 'dsh-pe-bar' },
          h(
            'div',
            { className: 'dsh-pe-group' },
            h(
              'span',
              { className: 'dsh-pe-brand' },
              h(PanelIcon, { size: 15 }),
              h('span', null, t('title')),
            ),
            h('span', { className: 'dsh-pe-badge' }, activeMode === 'local' ? t('localBadge') : t('remoteBadge')),
            localAvailable
              ? h(
                  'div',
                  { className: 'dsh-pe-seg', role: 'group', 'aria-label': 'Source' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-pe-btn',
                      'data-active': String(activeMode === 'local'),
                      onClick: () => onSwitchMode('local'),
                    },
                    t('local'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-pe-btn',
                      'data-active': String(activeMode === 'remote'),
                      onClick: () => onSwitchMode('remote'),
                    },
                    t('online'),
                  ),
                )
              : null,
          ),
          h(
            'div',
            { className: 'dsh-pe-group' },
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-pe-btn dsh-pe-btn-outline',
                onClick: () => onJump('#/'),
              },
              t('home'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-pe-btn dsh-pe-btn-outline',
                onClick: () => onJump('#/collections'),
              },
              t('collections'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-pe-btn dsh-pe-btn-outline',
                onClick: () => setReloadKey((k) => k + 1),
              },
              t('reload'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-pe-btn dsh-pe-btn-outline',
                onClick: onCopy,
              },
              copied ? t('copied') : t('copy'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-pe-btn dsh-pe-btn-outline',
                onClick: onOpenExternal,
              },
              t('openExternal'),
            ),
          ),
        ),
        statusError ? h('div', { className: 'dsh-pe-note' }, t('statusWarn')) : null,
        showLocalMissingHint ? h('div', { className: 'dsh-pe-note' }, t('localMissing')) : null,
        h(
          'div',
          { className: 'dsh-pe-frame-wrap' },
          showChecking
            ? h('div', { className: 'dsh-pe-note' }, t('checking'))
            : h('iframe', {
                key: `${activeMode}:${routeHash}:${reloadKey}`,
                ref: iframeRef,
                src: iframeSrc,
                title: t('title'),
                className: 'dsh-pe-iframe',
                allow: 'clipboard-write',
                referrerPolicy: 'no-referrer',
              }),
        ),
      )
    }

    function MainPanel() {
      return h(PaperExplainSurface, { compact: false })
    }

    function SidebarPanel() {
      return h(PaperExplainSurface, { compact: true })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        CTX = ctx

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 46,
              label: () => t('panel'),
            },
            PanelIcon,
          ),
        )

        ctx.slots.inject('main', () =>
          ctx.slots.register(
            {
              name: 'main',
              key: PANEL_ID,
            },
            MainPanel,
          ),
        )

        ctx.effect(() => {
          const el = document.createElement('style')
          el.dataset.plugin = 'dsh-paper-explain'
          el.textContent = STYLES
          document.head.appendChild(el)
          return () => el.remove()
        }, 'dsh-paper-explain styles')

        let disposeBetter = null
        let disposeNative = null
        let nativeTimer = null

        const mountBetter = () => {
          const svc = safeGet('betterSidebar')
          if (!svc || disposeBetter) return
          if (disposeNative) {
            try { disposeNative() } catch { /* ignore */ }
            disposeNative = null
          }
          if (nativeTimer) {
            clearTimeout(nativeTimer)
            nativeTimer = null
          }
          disposeBetter = svc.registerTab({
            id: TAB_ID,
            title: () => t('panel'),
            description: () => t('tabDesc'),
            icon: PanelIcon,
            order: 68,
            single: true,
            component: SidebarPanel,
          })
        }

        const mountNative = () => {
          if (disposeBetter || disposeNative) return
          const sidebar = safeGet('sidebarRight')
          const tabs = safeGet('sidebarRightTabs')
          if (!sidebar || !tabs) return
          try {
            const disposeType = tabs.register({
              id: TAB_ID,
              kind: TAB_ID,
              keepMounted: false,
              priority: 'extension',
              title: () => t('panel'),
              guide: [{ id: PANEL_ID, order: 68, title: () => t('panel'), icon: PanelIcon }],
            })
            const disposeBody = ctx.slots.register(
              {
                name: 'sidebar.right.pane.tab',
                key: TAB_ID,
                inject: () => ({ ctx }),
              },
              SidebarPanel,
            )
            disposeNative = () => {
              try { disposeBody() } catch { /* ignore */ }
              try { disposeType() } catch { /* ignore */ }
            }
          } catch {
            // Native right sidebar registration unavailable
          }
        }

        ctx.effect(() => {
          mountBetter()
          let off = null
          try {
            off = ctx.on('internal/service', (name) => {
              if (name === 'betterSidebar') mountBetter()
            })
          } catch {
            off = null
          }
          nativeTimer = setTimeout(mountNative, 2500)
          return () => {
            if (off) off()
            if (nativeTimer) clearTimeout(nativeTimer)
            if (disposeBetter) {
              try { disposeBetter() } catch { /* ignore */ }
              disposeBetter = null
            }
            if (disposeNative) {
              try { disposeNative() } catch { /* ignore */ }
              disposeNative = null
            }
          }
        }, 'dsh-paper-explain right sidebar registration')
      },
    }
  },
})
