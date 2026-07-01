import { useRef, useEffect, useCallback } from 'react'
import { useThemeStore } from '@/store/theme-store'
import { generateRootOverrides } from '@/lib/css-generator'
import { getScreensHTML } from './screens-html'

export function PreviewFrame() {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const values = useThemeStore((s) => s.values)

  const injectCSS = useCallback(() => {
    const doc = iframeRef.current?.contentDocument
    if (!doc) return

    const styleEl = doc.getElementById('overrides')
    if (styleEl) {
      const css = generateRootOverrides(values)
      if (styleEl.textContent !== css) {
        styleEl.textContent = css
      }
    }
  }, [values])

  const injectContent = useCallback(() => {
    const doc = iframeRef.current?.contentDocument
    if (!doc) return

    const root = doc.getElementById('preview-root')
    if (!root) return

    // createContextualFragment (unlike innerHTML) executes <script> tags
    root.replaceChildren(doc.createRange().createContextualFragment(getScreensHTML()))
  }, [])

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const handleLoad = () => {
      injectContent()
      injectCSS()
    }

    iframe.addEventListener('load', handleLoad)
    return () => iframe.removeEventListener('load', handleLoad)
  }, [injectContent, injectCSS])

  useEffect(() => {
    injectCSS()
  }, [injectCSS])

  useEffect(() => {
    injectContent()
  }, [injectContent])

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      padding: '24px',
      background: '#0c161c',
      backgroundImage: 'radial-gradient(circle, #1a2e3d 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    }}>
      <div style={{
        flex: 1,
        borderRadius: 4,
        border: '1px solid #1e3040',
        boxShadow: '0 8px 40px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
      }}>
        <iframe
          ref={iframeRef}
          src="/preview-shell.html"
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          title="Theme Preview"
        />
      </div>
    </div>
  )
}
