import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { FONT_OPTIONS } from '@/data/tokens'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
}

export function FontFamilyField({ tokenName, label }: Props) {
  const value = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  // Match the stored stack to a known option; fall back to the raw value.
  const current = FONT_OPTIONS.find((o) => o.stack === value)

  return (
    <div className="space-y-1.5">
      <TokenLabel name={tokenName} label={label} isChanged={isChanged} onReset={() => resetToken(tokenName)} />
      <Select value={value} onValueChange={(v) => { if (v !== null) setToken(tokenName, v) }}>
        <SelectTrigger className="h-8 text-xs">
          <SelectValue>{current?.label ?? 'Custom'}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {FONT_OPTIONS.map((opt) => (
            <SelectItem key={opt.label} value={opt.stack} className="text-xs" style={{ fontFamily: opt.stack }}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
