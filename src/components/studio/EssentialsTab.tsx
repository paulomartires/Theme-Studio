import { useThemeStore } from '@/store/theme-store'
import { TOKEN_DEFAULTS } from '@/data/tokens'
import { ColorPickerField } from './fields/ColorPickerField'
import { FontFamilyField } from './fields/FontFamilyField'
import { SizeSliderField } from './fields/SizeSliderField'

// ── Presets ──────────────────────────────────────────────────────────
// Spacing preset rewrites the whole --space-* scale at once (the demo
// screens space themselves with OS .gap-*/.margin-* utilities bound to
// these tokens, so the preview reflows live).
const SPACING_TOKENS = ['--space-none', '--space-xs', '--space-s', '--space-base', '--space-m', '--space-l', '--space-xl', '--space-xxl'] as const

const SPACING_PRESETS: Record<string, Record<string, string>> = {
  Smaller: { '--space-none': '0', '--space-xs': '2px', '--space-s': '6px', '--space-base': '12px', '--space-m': '18px', '--space-l': '24px', '--space-xl': '32px', '--space-xxl': '40px' },
  Normal:  { '--space-none': '0', '--space-xs': '4px', '--space-s': '8px', '--space-base': '16px', '--space-m': '24px', '--space-l': '32px', '--space-xl': '40px', '--space-xxl': '48px' },
  Larger:  { '--space-none': '0', '--space-xs': '6px', '--space-s': '12px', '--space-base': '20px', '--space-m': '32px', '--space-l': '44px', '--space-xl': '56px', '--space-xxl': '72px' },
}

// Border preset controls the general element radius (--border-radius-soft),
// which OS cards, buttons, inputs and tables all use.
const BORDER_PRESETS: Record<string, string> = { None: '0', Soft: '4px', Rounded: '12px' }

// Shadow toggle flips --shadow-s (used by the demo cards) on/off.
const SHADOW_ON = TOKEN_DEFAULTS['--shadow-s']
const SHADOW_OFF = 'none'

// ── Small UI helpers ─────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#7b9aae', marginBottom: 10 }}>
      {children}
    </div>
  )
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <div style={{ fontSize: 12, color: '#c8d8e4', marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  )
}

function Segmented({ options, value, onChange }: { options: string[]; value: string | null; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {options.map((opt) => {
        const active = opt === value
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              flex: 1, padding: '7px 4px', fontSize: 12, cursor: 'pointer',
              borderRadius: 6, fontFamily: 'inherit',
              border: `1px solid ${active ? '#e87d3e' : '#1e3040'}`,
              background: active ? '#e87d3e22' : 'transparent',
              color: active ? '#e87d3e' : '#8fb0c7',
              fontWeight: active ? 600 : 400,
              transition: 'all .12s',
            }}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

// ── Tab ──────────────────────────────────────────────────────────────
export function EssentialsTab() {
  const values = useThemeStore((s) => s.values)
  const setToken = useThemeStore((s) => s.setToken)
  const setTokens = useThemeStore((s) => s.setTokens)

  const activeSpacing = Object.keys(SPACING_PRESETS).find((name) =>
    SPACING_TOKENS.every((t) => values[t] === SPACING_PRESETS[name][t])
  ) ?? null

  const activeBorder = Object.keys(BORDER_PRESETS).find((name) => values['--border-radius-soft'] === BORDER_PRESETS[name]) ?? null

  const shadowOn = values['--shadow-s'] !== SHADOW_OFF

  return (
    <div className="py-2">
      {/* Theme colors */}
      <SectionTitle>Theme colors</SectionTitle>
      <div className="mb-5 space-y-2">
        <ColorPickerField tokenName="--color-primary" label="Primary" />
        <ColorPickerField tokenName="--color-background-body" label="Background" />
        <ColorPickerField tokenName="--header-color" label="Header" />
      </div>

      {/* Typography */}
      <SectionTitle>Typography</SectionTitle>
      <div className="mb-5">
        <FieldRow label="Body font"><FontFamilyField tokenName="--font-family-base" label="" /></FieldRow>
        <FieldRow label="Heading font"><FontFamilyField tokenName="--font-family-heading" label="" /></FieldRow>
        <FieldRow label="Base font size">
          <SizeSliderField tokenName="--font-size-base" label="" min={12} max={22} step={1} unit="px" />
        </FieldRow>
      </div>

      {/* Structure */}
      <SectionTitle>Structure</SectionTitle>
      <div className="space-y-4">
        <FieldRow label="Spacing">
          <Segmented
            options={['Smaller', 'Normal', 'Larger']}
            value={activeSpacing}
            onChange={(name) => setTokens(SPACING_PRESETS[name])}
          />
        </FieldRow>

        <FieldRow label="Header size">
          <SizeSliderField tokenName="--header-size" label="" min={40} max={96} step={1} unit="px" />
        </FieldRow>

        <FieldRow label="Border">
          <Segmented
            options={['None', 'Soft', 'Rounded']}
            value={activeBorder}
            onChange={(name) => setToken('--border-radius-soft', BORDER_PRESETS[name])}
          />
        </FieldRow>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12, color: '#c8d8e4' }}>
          <input
            type="checkbox"
            checked={shadowOn}
            onChange={(e) => setToken('--shadow-s', e.target.checked ? SHADOW_ON : SHADOW_OFF)}
            style={{ accentColor: '#e87d3e', width: 15, height: 15 }}
          />
          Apply shadow effect
        </label>
      </div>
    </div>
  )
}
