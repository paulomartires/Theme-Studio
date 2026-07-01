import { Input } from '@/components/ui/input'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
}

export function RawInputField({ tokenName, label }: Props) {
  const value = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  return (
    <div className="space-y-1.5">
      <TokenLabel name={tokenName} label={label} isChanged={isChanged} onReset={() => resetToken(tokenName)} />
      <Input
        value={value}
        onChange={(e) => setToken(tokenName, e.target.value)}
        className="h-7 px-2 text-xs font-mono"
      />
    </div>
  )
}
