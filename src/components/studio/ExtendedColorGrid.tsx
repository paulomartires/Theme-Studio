import { HexColorPicker, HexColorInput } from 'react-colorful'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useThemeStore } from '@/store/theme-store'
import { EXTENDED_COLOR_HUES, EXTENDED_COLOR_SHADES } from '@/data/tokens'

export function ExtendedColorGrid() {
  const values = useThemeStore((s) => s.values)
  const setToken = useThemeStore((s) => s.setToken)

  return (
    <div className="py-2">
      {/* 8 cols: hue label + 7 shade swatches */}
      <div className="grid gap-0.5" style={{ gridTemplateColumns: 'auto repeat(7, 1fr)' }}>
        {/* Header row */}
        <div />
        {EXTENDED_COLOR_SHADES.map((shade) => (
          <div key={shade || 'base'} className="text-center text-[8px] text-muted-foreground pb-0.5 truncate">
            {shade || 'Base'}
          </div>
        ))}

        {/* Color rows */}
        {EXTENDED_COLOR_HUES.flatMap((hue) => [
          <div
            key={`label-${hue}`}
            className="flex items-center pr-1 text-[8px] text-muted-foreground capitalize"
            style={{ minWidth: 28 }}
          >
            {hue}
          </div>,
          ...EXTENDED_COLOR_SHADES.map((shade) => {
            const varName = shade ? `--color-${hue}-${shade}` : `--color-${hue}`
            const value = values[varName] ?? '#000000'
            const isHex = /^#[0-9a-fA-F]{3,8}$/.test(value)

            return (
              <Popover key={varName}>
                <PopoverTrigger
                  className="h-5 w-full rounded-sm border border-transparent hover:border-foreground/20 transition-colors"
                  style={{ backgroundColor: isHex ? value : '#000' }}
                  title={`${varName}: ${value}`}
                />
                <PopoverContent className="w-auto p-3" align="start">
                  <div className="mb-2 text-xs font-mono text-muted-foreground">{varName}</div>
                  <HexColorPicker
                    color={isHex ? value : '#000000'}
                    onChange={(c) => setToken(varName, c)}
                  />
                  <div className="mt-2">
                    {isHex ? (
                      <HexColorInput
                        color={isHex ? value : '#000000'}
                        onChange={(c) => setToken(varName, c)}
                        prefixed
                        className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
                      />
                    ) : (
                      <input
                        value={value}
                        onChange={(e) => setToken(varName, e.target.value)}
                        className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
                      />
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            )
          }),
        ])}
      </div>
    </div>
  )
}
