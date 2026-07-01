import { useRef, useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { useThemeStore } from '@/store/theme-store'
import { useTokenValue, useIsTokenChanged } from '@/store/selectors'
import { TokenLabel } from '../TokenLabel'

interface Props {
  tokenName: string
  label: string
  min: number
  max: number
  step: number
  unit: string
}

function parse(value: string): number {
  return parseFloat(value) || 0
}

function format(num: number, unit: string): string {
  if (num === 0) return '0'
  return `${num}${unit}`
}

export function SizeSliderField({ tokenName, label, min, max, step, unit }: Props) {
  const storedValue = useTokenValue(tokenName)
  const isChanged = useIsTokenChanged(tokenName)
  const setToken = useThemeStore((s) => s.setToken)
  const resetToken = useThemeStore((s) => s.resetToken)

  const numericStored = parse(storedValue)

  // null = follow the store; string = user is actively editing
  const [localText, setLocalText] = useState<string | null>(null)
  const displayText = localText ?? String(numericStored)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleSliderChange = (v: number | readonly number[]) => {
    const n = Array.isArray(v) ? v[0] : v
    setLocalText(String(n))
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setToken(tokenName, format(n, unit))
      setLocalText(null)
    }, 40)
  }

  const handleInputBlur = () => {
    const parsed = parseFloat(localText ?? '')
    if (!isNaN(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed))
      setToken(tokenName, format(clamped, unit))
    }
    setLocalText(null)
  }

  const sliderNum = parseFloat(displayText)
  const sliderValue = isNaN(sliderNum) ? numericStored : Math.min(max, Math.max(min, sliderNum))

  return (
    <div className="space-y-1.5">
      <TokenLabel
        name={tokenName}
        label={label}
        isChanged={isChanged}
        onReset={() => resetToken(tokenName)}
      />
      <div className="flex items-center gap-2">
        <Slider
          value={[sliderValue]}
          onValueChange={handleSliderChange}
          min={min}
          max={max}
          step={step}
          className="flex-1"
        />
        <div className="flex shrink-0 items-stretch">
          <input
            type="number"
            value={displayText}
            min={min}
            max={max}
            step={step}
            onChange={(e) => setLocalText(e.target.value)}
            onBlur={handleInputBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
              if (e.key === 'Escape') {
                setLocalText(null)
                e.currentTarget.blur()
              }
            }}
            className="h-7 w-11 rounded-l border border-input bg-input px-1.5 text-right text-xs font-mono text-foreground [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <span className="flex h-7 items-center rounded-r border border-l-0 border-input bg-muted px-1.5 text-xs text-muted-foreground">
            {unit || '—'}
          </span>
        </div>
      </div>
    </div>
  )
}
