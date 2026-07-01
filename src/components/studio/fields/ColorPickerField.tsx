import { HexColorPicker, HexColorInput } from 'react-colorful'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
}

export function ColorPickerField({ tokenName, label }: Props) {
  const value = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  // Only works with hex colors
  const isHex = /^#[0-9a-fA-F]{3,8}$/.test(value)
  const displayColor = isHex ? value : '#000000'

  return (
    <div className="flex items-center gap-2">
      <Popover>
        <PopoverTrigger
          className="h-7 w-7 shrink-0 rounded border border-input"
          style={{ backgroundColor: displayColor }}
        />
        <PopoverContent className="w-auto p-3" align="start">
          <HexColorPicker color={displayColor} onChange={(c) => setToken(tokenName, c)} />
          <div className="mt-2">
            {isHex ? (
              <HexColorInput
                color={displayColor}
                onChange={(c) => setToken(tokenName, c)}
                prefixed
                className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
              />
            ) : (
              <input
                value={value}
                onChange={(e) => setToken(tokenName, e.target.value)}
                className="w-full rounded border border-input px-2 py-1 text-xs font-mono"
              />
            )}
          </div>
        </PopoverContent>
      </Popover>
      <div className="min-w-0 flex-1">
        <TokenLabel name={tokenName} label={label} isChanged={isChanged} onReset={() => resetToken(tokenName)} />
      </div>
    </div>
  )
}
