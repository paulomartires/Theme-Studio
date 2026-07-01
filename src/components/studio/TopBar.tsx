import { useThemeStore } from '@/store/theme-store'
import { ExportPanel } from './ExportPanel'

export function TopBar() {
  const resetAll = useThemeStore((s) => s.resetAll)

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 20px',
      borderBottom: '1px solid #1e3040',
      flexShrink: 0,
      flexWrap: 'wrap',
      gap: 8,
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#e87d3e', flexShrink: 0 }} />
        <span style={{
          fontSize: 13,
          fontWeight: 500,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          color: '#6b92b5',
        }}>
          Theme Studio
        </span>
        <span style={{ fontSize: 11, color: '#2a3e4d', userSelect: 'none' }}>
          for OutSystems ODC
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <TopBarBtn onClick={resetAll}>Reset</TopBarBtn>
        <ExportPanel />
      </div>
    </div>
  )
}

function TopBarBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'transparent',
        border: '1px solid #2a3e4d',
        color: '#8aa4b8',
        padding: '5px 12px',
        borderRadius: 3,
        fontSize: 11,
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'border-color 0.15s, color 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#4a6d8c'
        e.currentTarget.style.color = '#c8d8e4'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#2a3e4d'
        e.currentTarget.style.color = '#8aa4b8'
      }}
    >
      {children}
    </button>
  )
}
