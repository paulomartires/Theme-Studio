interface Props {
  name: string
  label: string
  isChanged: boolean
  onReset: () => void
}

export function TokenLabel({ name, label, isChanged, onReset }: Props) {
  return (
    <div className="flex items-center justify-between gap-1">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          {isChanged && (
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: '#e87d3e' }}
            />
          )}
          <span className="truncate font-medium" style={{ fontSize: 13, color: '#c8d8e4' }}>{label}</span>
        </div>
        <span className="block truncate font-mono" style={{ fontSize: 11, color: '#4a6d8c' }}>{name}</span>
      </div>
      {isChanged && (
        <button
          onClick={onReset}
          style={{ fontSize: 11, color: '#6b92b5', flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#c8d8e4' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#6b92b5' }}
        >
          Reset
        </button>
      )}
    </div>
  )
}
