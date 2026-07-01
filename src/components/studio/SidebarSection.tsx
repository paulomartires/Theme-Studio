import type { TokenDefinition } from '@/data/tokens'
import { TokenValueType } from '@/data/token-categories'
import { ColorPickerField } from './fields/ColorPickerField'
import { SizeSliderField } from './fields/SizeSliderField'
import { WeightField } from './fields/WeightField'
import { FontFamilyField } from './fields/FontFamilyField'
import { ShadowField } from './fields/ShadowField'
import { RawInputField } from './fields/RawInputField'

interface Props {
  tokens: TokenDefinition[]
}

function TokenField({ token }: { token: TokenDefinition }) {
  switch (token.type) {
    case TokenValueType.Color:
      return <ColorPickerField tokenName={token.name} label={token.label} />
    case TokenValueType.Size:
      return (
        <SizeSliderField
          tokenName={token.name}
          label={token.label}
          min={token.min ?? 0}
          max={token.max ?? 100}
          step={token.step ?? 1}
          unit={token.unit ?? 'px'}
        />
      )
    case TokenValueType.Weight:
      return <WeightField tokenName={token.name} label={token.label} />
    case TokenValueType.FontFamily:
      return <FontFamilyField tokenName={token.name} label={token.label} />
    case TokenValueType.Shadow:
      return <ShadowField tokenName={token.name} label={token.label} />
    case TokenValueType.Overlay:
    case TokenValueType.Gradient:
    case TokenValueType.Raw:
      return <RawInputField tokenName={token.name} label={token.label} />
  }
}

export function SidebarSection({ tokens }: Props) {
  return (
    <div className="space-y-3 py-2">
      {tokens.map((token) => (
        <TokenField key={token.name} token={token} />
      ))}
    </div>
  )
}
