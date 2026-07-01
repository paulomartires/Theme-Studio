import { TokenCategory, TokenValueType } from './token-categories'

export interface TokenDefinition {
  name: string
  defaultValue: string
  category: TokenCategory
  type: TokenValueType
  label: string
  group?: string // for extended colors: hue name
  // Size token range metadata
  min?: number
  max?: number
  step?: number
  unit?: string
}

function color(name: string, defaultValue: string, category: TokenCategory, label: string, group?: string): TokenDefinition {
  return { name, defaultValue, category, type: TokenValueType.Color, label, group }
}

interface SizeRange { min: number; max: number; step: number; unit: string }

function size(name: string, defaultValue: string, category: TokenCategory, label: string, range?: SizeRange): TokenDefinition {
  return { name, defaultValue, category, type: TokenValueType.Size, label, ...range }
}

function weight(name: string, defaultValue: string, label: string): TokenDefinition {
  return { name, defaultValue, category: TokenCategory.TypographyWeight, type: TokenValueType.Weight, label }
}

function shadow(name: string, defaultValue: string, label: string): TokenDefinition {
  return { name, defaultValue, category: TokenCategory.Shadow, type: TokenValueType.Shadow, label }
}

const FONT_RANGE: SizeRange    = { min: 8,   max: 72,  step: 1,   unit: 'px' }
const SPACE_RANGE: SizeRange   = { min: 0,   max: 96,  step: 4,   unit: 'px' }
const RADIUS_RANGE: SizeRange  = { min: 0,   max: 200, step: 1,   unit: 'px' }
const BORDER_RANGE: SizeRange  = { min: 0,   max: 10,  step: 0.5, unit: 'px' }

// ── Typography Family ────────────────────────────────────────────────
// Typeface has no OutSystems token. These two selections are stored like
// tokens (for the UI / persistence / reset) but are NEVER emitted as :root
// variables — css-generator applies them as direct element rules
// (body {…} and h1–h6 {…}). See FONT_FAMILY_TOKENS below.
export const SYSTEM_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

export interface FontOption { label: string; stack: string }
export const FONT_OPTIONS: FontOption[] = [
  { label: 'System Font',      stack: SYSTEM_FONT_STACK },
  { label: 'Inter',            stack: "'Inter', sans-serif" },
  { label: 'Poppins',          stack: "'Poppins', sans-serif" },
  { label: 'Montserrat',       stack: "'Montserrat', sans-serif" },
  { label: 'Roboto',           stack: "'Roboto', sans-serif" },
  { label: 'DM Sans',          stack: "'DM Sans', sans-serif" },
  { label: 'Lora (serif)',     stack: "'Lora', Georgia, serif" },
  { label: 'Playfair Display', stack: "'Playfair Display', Georgia, serif" },
  { label: 'Roboto Mono',      stack: "'Roboto Mono', monospace" },
]

function fontFamily(name: string, label: string): TokenDefinition {
  return { name, defaultValue: SYSTEM_FONT_STACK, category: TokenCategory.TypographyFamily, type: TokenValueType.FontFamily, label }
}

const typographyFamily: TokenDefinition[] = [
  fontFamily('--font-family-base', 'Body Font'),
  fontFamily('--font-family-heading', 'Heading Font'),
]

// These keys live in the store but are applied as element rules, not :root vars.
export const FONT_FAMILY_TOKENS = {
  base: '--font-family-base',
  heading: '--font-family-heading',
} as const
export const FONT_FAMILY_TOKEN_NAMES: string[] = Object.values(FONT_FAMILY_TOKENS)

// ── Typography Size ──────────────────────────────────────────────────
const typographySize: TokenDefinition[] = [
  size('--font-size-display', '36px', TokenCategory.TypographySize, 'Display',    FONT_RANGE),
  size('--font-size-h1',      '32px', TokenCategory.TypographySize, 'H1',         FONT_RANGE),
  size('--font-size-h2',      '28px', TokenCategory.TypographySize, 'H2',         FONT_RANGE),
  size('--font-size-h3',      '26px', TokenCategory.TypographySize, 'H3',         FONT_RANGE),
  size('--font-size-h4',      '22px', TokenCategory.TypographySize, 'H4',         FONT_RANGE),
  size('--font-size-h5',      '20px', TokenCategory.TypographySize, 'H5',         FONT_RANGE),
  size('--font-size-h6',      '18px', TokenCategory.TypographySize, 'H6',         FONT_RANGE),
  size('--font-size-base',    '16px', TokenCategory.TypographySize, 'Base',       FONT_RANGE),
  size('--font-size-s',       '14px', TokenCategory.TypographySize, 'Small',      FONT_RANGE),
  size('--font-size-xs',      '12px', TokenCategory.TypographySize, 'Extra Small',FONT_RANGE),
  size('--font-size-label',   '11px', TokenCategory.TypographySize, 'Label',      FONT_RANGE),
]

// ── Typography Weight ────────────────────────────────────────────────
const typographyWeight: TokenDefinition[] = [
  weight('--font-light',     '300', 'Light'),
  weight('--font-regular',   '400', 'Regular'),
  weight('--font-semi-bold', '600', 'Semi Bold'),
  weight('--font-bold',      '700', 'Bold'),
]

// ── Brand Colors ─────────────────────────────────────────────────────
const colorBrand: TokenDefinition[] = [
  color('--color-primary',       '#1068eb', TokenCategory.ColorBrand, 'Primary'),
  color('--color-secondary',     '#303d60', TokenCategory.ColorBrand, 'Secondary'),
  color('--color-primary-hover', '#295fd6', TokenCategory.ColorBrand, 'Primary Hover'),
  { name: '--color-primary-selected', defaultValue: 'rgba(20, 110, 245, 0.12)', category: TokenCategory.ColorBrand, type: TokenValueType.Overlay, label: 'Primary Selected' },
  { name: '--color-primary-lightest', defaultValue: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9))', category: TokenCategory.ColorBrand, type: TokenValueType.Gradient, label: 'Primary Lightest' },
]

// ── Focus Colors ─────────────────────────────────────────────────────
const colorFocus: TokenDefinition[] = [
  color('--color-focus-outer', '#ffd337', TokenCategory.ColorFocus, 'Focus Outer'),
  { name: '--color-focus-inner', defaultValue: 'var(--color-neutral-10)', category: TokenCategory.ColorFocus, type: TokenValueType.Raw, label: 'Focus Inner' },
]

// ── Extended Colors ──────────────────────────────────────────────────
const HUES = ['red', 'orange', 'yellow', 'lime', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'grape', 'pink'] as const
const SHADES = ['lightest', 'lighter', 'light', '', 'dark', 'darker', 'darkest'] as const

const EXTENDED_DEFAULTS: Record<string, string> = {
  '--color-red-lightest': '#faeaea', '--color-red-lighter': '#e9aaaa', '--color-red-light': '#d96a6a', '--color-red': '#c92a2a', '--color-red-dark': '#ab2424', '--color-red-darker': '#8d1d1d', '--color-red-darkest': '#6f1717',
  '--color-orange-lightest': '#fef0e6', '--color-orange-lighter': '#fcc29c', '--color-orange-light': '#f99551', '--color-orange': '#f76707', '--color-orange-dark': '#d25806', '--color-orange-darker': '#ad4805', '--color-orange-darkest': '#883904',
  '--color-yellow-lightest': '#fef5e5', '--color-yellow-lighter': '#fbd999', '--color-yellow-light': '#f8bc4c', '--color-yellow': '#f59f00', '--color-yellow-dark': '#d08700', '--color-yellow-darker': '#ac6f00', '--color-yellow-darkest': '#875700',
  '--color-lime-lightest': '#f1f8e8', '--color-lime-lighter': '#c7e3a2', '--color-lime-light': '#9ecd5c', '--color-lime': '#74b816', '--color-lime-dark': '#639c13', '--color-lime-darker': '#51810f', '--color-lime-darkest': '#40650c',
  '--color-green-lightest': '#ebf7ed', '--color-green-lighter': '#afe0b8', '--color-green-light': '#73c982', '--color-green': '#37b24d', '--color-green-dark': '#2f9741', '--color-green-darker': '#267d36', '--color-green-darkest': '#1e622a',
  '--color-teal-lightest': '#e6f2ef', '--color-teal-lighter': '#9cccbd', '--color-teal-light': '#52a58c', '--color-teal': '#087f5b', '--color-teal-dark': '#076c4d', '--color-teal-darker': '#065940', '--color-teal-darkest': '#044632',
  '--color-cyan-lightest': '#e7f2f4', '--color-cyan-lighter': '#9eccd3', '--color-cyan-light': '#56a6b2', '--color-cyan': '#0d8091', '--color-cyan-dark': '#0b6d7b', '--color-cyan-darker': '#095a66', '--color-cyan-darkest': '#074650',
  '--color-blue-lightest': '#e8f2fa', '--color-blue-lighter': '#a3c9ea', '--color-blue-light': '#5fa1db', '--color-blue': '#1a79cb', '--color-blue-dark': '#1667ad', '--color-blue-darker': '#12558e', '--color-blue-darkest': '#0e4370',
  '--color-indigo-lightest': '#eceffd', '--color-indigo-lighter': '#b3c1f7', '--color-indigo-light': '#7b92f1', '--color-indigo': '#4263eb', '--color-indigo-dark': '#3854c8', '--color-indigo-darker': '#2e45a5', '--color-indigo-darkest': '#243681',
  '--color-violet-lightest': '#f1edfd', '--color-violet-lighter': '#c6b6f6', '--color-violet-light': '#9b7fef', '--color-violet': '#7048e8', '--color-violet-dark': '#5f3dc5', '--color-violet-darker': '#4e32a2', '--color-violet-darkest': '#3e2880',
  '--color-grape-lightest': '#f7ecfa', '--color-grape-lighter': '#dfb2e9', '--color-grape-light': '#c678d9', '--color-grape': '#ae3ec9', '--color-grape-dark': '#9435ab', '--color-grape-darker': '#7a2b8d', '--color-grape-darkest': '#60226f',
  '--color-pink-lightest': '#fbebf0', '--color-pink-lighter': '#efadc4', '--color-pink-light': '#e27098', '--color-pink': '#d6336c', '--color-pink-dark': '#b62b5c', '--color-pink-darker': '#96244c', '--color-pink-darkest': '#761c3b',
}

const colorExtended: TokenDefinition[] = HUES.flatMap(hue =>
  SHADES.map(shade => {
    const varName = shade ? `--color-${hue}-${shade}` : `--color-${hue}`
    const shadeLabel = shade ? shade.charAt(0).toUpperCase() + shade.slice(1) : 'Base'
    return color(varName, EXTENDED_DEFAULTS[varName], TokenCategory.ColorExtended, `${hue.charAt(0).toUpperCase() + hue.slice(1)} ${shadeLabel}`, hue)
  })
)

// ── Neutral Colors ───────────────────────────────────────────────────
const colorNeutral: TokenDefinition[] = Array.from({ length: 11 }, (_, i) => {
  const defaults = ['#ffffff', '#f8f9fa', '#f1f3f5', '#e9ecef', '#dee2e6', '#ced4da', '#adb5bd', '#6a7178', '#4f575e', '#272b30', '#101213']
  return color(`--color-neutral-${i}`, defaults[i], TokenCategory.ColorNeutral, `Neutral ${i}`)
})

// ── Semantic Colors ──────────────────────────────────────────────────
const colorSemantic: TokenDefinition[] = [
  color('--color-error-light',   '#fceaea', TokenCategory.ColorSemantic, 'Error Light'),
  color('--color-error',         '#dc2020', TokenCategory.ColorSemantic, 'Error'),
  color('--color-warning-light', '#fdf6e5', TokenCategory.ColorSemantic, 'Warning Light'),
  color('--color-warning',       '#e9a100', TokenCategory.ColorSemantic, 'Warning'),
  color('--color-success-light', '#eaf3eb', TokenCategory.ColorSemantic, 'Success Light'),
  color('--color-success',       '#29823b', TokenCategory.ColorSemantic, 'Success'),
  color('--color-info-light',    '#e5f5fc', TokenCategory.ColorSemantic, 'Info Light'),
  color('--color-info',          '#017aad', TokenCategory.ColorSemantic, 'Info'),
]

// ── Overlay ──────────────────────────────────────────────────────────
const overlay: TokenDefinition[] = [
  { name: '--overlay-background', defaultValue: 'rgba(0, 0, 0, 0.25)', category: TokenCategory.Overlay, type: TokenValueType.Overlay, label: 'Overlay Background' },
]

// ── Spacing ──────────────────────────────────────────────────────────
const spacing: TokenDefinition[] = [
  size('--space-none', '0',    TokenCategory.Spacing, 'None',        SPACE_RANGE),
  size('--space-xs',   '4px',  TokenCategory.Spacing, 'Extra Small', SPACE_RANGE),
  size('--space-s',    '8px',  TokenCategory.Spacing, 'Small',       SPACE_RANGE),
  size('--space-base', '16px', TokenCategory.Spacing, 'Base',        SPACE_RANGE),
  size('--space-m',    '24px', TokenCategory.Spacing, 'Medium',      SPACE_RANGE),
  size('--space-l',    '32px', TokenCategory.Spacing, 'Large',       SPACE_RANGE),
  size('--space-xl',   '40px', TokenCategory.Spacing, 'Extra Large', SPACE_RANGE),
  size('--space-xxl',  '48px', TokenCategory.Spacing, 'XXL',         SPACE_RANGE),
]

// ── Border Radius ────────────────────────────────────────────────────
const borderRadius: TokenDefinition[] = [
  size('--border-radius-none',    '0',     TokenCategory.BorderRadius, 'None',    RADIUS_RANGE),
  size('--border-radius-soft',    '4px',   TokenCategory.BorderRadius, 'Soft',    RADIUS_RANGE),
  size('--border-radius-rounded', '100px', TokenCategory.BorderRadius, 'Rounded', RADIUS_RANGE),
  { name: '--border-radius-circle', defaultValue: '100%', category: TokenCategory.BorderRadius, type: TokenValueType.Raw, label: 'Circle' },
]

// ── Border Size ──────────────────────────────────────────────────────
const borderSize: TokenDefinition[] = [
  size('--border-size-none', '0',   TokenCategory.BorderSize, 'None',   BORDER_RANGE),
  size('--border-size-s',    '1px', TokenCategory.BorderSize, 'Small',  BORDER_RANGE),
  size('--border-size-m',    '2px', TokenCategory.BorderSize, 'Medium', BORDER_RANGE),
  size('--border-size-l',    '3px', TokenCategory.BorderSize, 'Large',  BORDER_RANGE),
]

// ── Shadows ──────────────────────────────────────────────────────────
const shadows: TokenDefinition[] = [
  shadow('--shadow-none', 'none',                         'None'),
  shadow('--shadow-xs',   '0 1px 2px rgba(0, 0, 0, 0.1)', 'Extra Small'),
  shadow('--shadow-s',    '0 2px 4px rgba(0, 0, 0, 0.1)', 'Small'),
  shadow('--shadow-m',    '0 4px 6px rgba(0, 0, 0, 0.1)', 'Medium'),
  shadow('--shadow-l',    '0 6px 8px rgba(0, 0, 0, 0.1)', 'Large'),
  shadow('--shadow-xl',   '0 8px 10px rgba(0, 0, 0, 0.1)','Extra Large'),
]

// ── App Settings ─────────────────────────────────────────────────────
const appSettings: TokenDefinition[] = [
  color('--header-color',            '#ffffff',  TokenCategory.AppSettings, 'Header Color'),
  color('--color-background-body',   '#f3f6f8',  TokenCategory.AppSettings, 'Body Background'),
  color('--color-background-login',  '#ffffff',  TokenCategory.AppSettings, 'Login Background'),
  size('--header-size',         '56px', TokenCategory.AppSettings, 'Header Size',         { min: 32,  max: 96,  step: 1, unit: 'px' }),
  size('--header-size-content', '48px', TokenCategory.AppSettings, 'Header Content Size', { min: 32,  max: 96,  step: 1, unit: 'px' }),
  size('--side-menu-size',      '300px',TokenCategory.AppSettings, 'Side Menu Size',       { min: 200, max: 500, step: 1, unit: 'px' }),
  size('--bottom-bar-size',     '56px', TokenCategory.AppSettings, 'Bottom Bar Size',      { min: 32,  max: 96,  step: 1, unit: 'px' }),
  size('--footer-height',       '0',    TokenCategory.AppSettings, 'Footer Height',        { min: 0,   max: 200, step: 1, unit: 'px' }),
  size('--status-bar-height',   '0',    TokenCategory.AppSettings, 'Status Bar Height',    { min: 0,   max: 64,  step: 1, unit: 'px' }),
]

// ── Complete Registry ────────────────────────────────────────────────
export const TOKEN_REGISTRY: TokenDefinition[] = [
  ...typographyFamily,
  ...typographySize,
  ...typographyWeight,
  ...colorBrand,
  ...colorFocus,
  ...colorExtended,
  ...colorNeutral,
  ...colorSemantic,
  ...overlay,
  ...spacing,
  ...borderRadius,
  ...borderSize,
  ...shadows,
  ...appSettings,
]

export const TOKEN_DEFAULTS: Record<string, string> = Object.fromEntries(
  TOKEN_REGISTRY.map(t => [t.name, t.defaultValue])
)

export const TOKENS_BY_CATEGORY = (category: TokenCategory): TokenDefinition[] =>
  TOKEN_REGISTRY.filter(t => t.category === category)

export const EXTENDED_COLOR_HUES = HUES
export const EXTENDED_COLOR_SHADES = SHADES
