import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
}

const WEIGHT_OPTIONS = [
  { value: '100', label: 'Thin (100)' },
  { value: '200', label: 'Extra Light (200)' },
  { value: '300', label: 'Light (300)' },
  { value: '400', label: 'Regular (400)' },
  { value: '500', label: 'Medium (500)' },
  { value: '600', label: 'Semi Bold (600)' },
  { value: '700', label: 'Bold (700)' },
  { value: '800', label: 'Extra Bold (800)' },
  { value: '900', label: 'Black (900)' },
]

export function WeightField({ tokenName, label }: Props) {
  const value = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  return (
    <div className="space-y-1.5">
      <TokenLabel name={tokenName} label={label} isChanged={isChanged} onReset={() => resetToken(tokenName)} />
      <Select value={value} onValueChange={(v) => { if (v !== null) setToken(tokenName, v) }}>
        <SelectTrigger className="h-8 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {WEIGHT_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value} className="text-xs">
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
