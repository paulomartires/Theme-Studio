import { HexColorPicker, HexColorInput } from 'react-colorful'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useThemeStore } from '@/store/theme-store'
import { useIsTokenChanged } from '@/store/selectors'
import { TOKEN_DEFAULTS } from '@/data/tokens'

interface SwatchToken {
  name: string
  label: string
}

interface Props {
  tokens: SwatchToken[]
  label?: string
}

function Swatch({ name, label }: SwatchToken) {
  const value = useThemeStore((s) => s.values[name])
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)
  const isChanged = useIsTokenChanged(name)
  const isHex = /^#[0-9a-fA-F]{3,8}$/.test(value)
  const displayColor = isHex ? value : '#000000'

  return (
    <div className="flex flex-col items-center gap-1">
      <Popover>
        <PopoverTrigger
          className="relative h-10 w-10 rounded-lg border border-border/50 shadow-sm hover:shadow-md transition-shadow"
          style={{ backgroundColor: displayColor }}
        >
          {isChanged && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-blue-500 border border-white" />
          )}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="start">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-muted-foreground">{name}</span>
            {isChanged && (
              <button
                onClick={() => resetToken(name)}
                className="text-[10px] text-muted-foreground hover:text-foreground"
              >
                Reset
              </button>
            )}
          </div>
          <HexColorPicker color={displayColor} onChange={(c) => setToken(name, c)} />
          <div className="mt-2">
            {isHex ? (
              <HexColorInput
                color={displayColor}
                onChange={(c) => setToken(name, c)}
                prefixed
                className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
              />
            ) : (
              <input
                value={value}
                onChange={(e) => setToken(name, e.target.value)}
                className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
              />
            )}
          </div>
          {isChanged && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 text-center">
                <div className="h-5 rounded" style={{ backgroundColor: TOKEN_DEFAULTS[name] }} />
                <span className="text-[9px] text-muted-foreground">Default</span>
              </div>
              <div className="flex-1 text-center">
                <div className="h-5 rounded" style={{ backgroundColor: displayColor }} />
                <span className="text-[9px] text-muted-foreground">Current</span>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </div>
  )
}

export function ColorSwatchGroup({ tokens, label }: Props) {
  return (
    <div>
      {label && <div className="text-[10px] font-medium text-muted-foreground mb-1.5">{label}</div>}
      <div className="flex gap-3 flex-wrap">
        {tokens.map((t) => (
          <Swatch key={t.name} {...t} />
        ))}
      </div>
    </div>
  )
}
