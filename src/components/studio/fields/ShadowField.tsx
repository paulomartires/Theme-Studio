import { Input } from '@/components/ui/input'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
}

export function ShadowField({ tokenName, label }: Props) {
  const value = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  return (
    <div className="space-y-1.5">
      <TokenLabel name={tokenName} label={label} isChanged={isChanged} onReset={() => resetToken(tokenName)} />
      <div className="flex items-center gap-2">
        <div
          className="h-8 w-8 shrink-0 rounded bg-white border"
          style={{ boxShadow: value }}
        />
        <Input
          value={value}
          onChange={(e) => setToken(tokenName, e.target.value)}
          className="h-7 flex-1 px-2 text-xs font-mono"
        />
      </div>
    </div>
  )
}
