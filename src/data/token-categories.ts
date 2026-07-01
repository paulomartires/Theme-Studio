export const TokenCategory = {
  TypographyFamily: 'typography-family',
  TypographySize: 'typography-size',
  TypographyWeight: 'typography-weight',
  ColorBrand: 'color-brand',
  ColorFocus: 'color-focus',
  ColorExtended: 'color-extended',
  ColorNeutral: 'color-neutral',
  ColorSemantic: 'color-semantic',
  Overlay: 'overlay',
  Spacing: 'spacing',
  BorderRadius: 'border-radius',
  BorderSize: 'border-size',
  Shadow: 'shadow',
  AppSettings: 'app-settings',
} as const

export type TokenCategory = typeof TokenCategory[keyof typeof TokenCategory]

export const TokenValueType = {
  Color: 'color',
  Size: 'size',
  Weight: 'weight',
  FontFamily: 'font-family',
  Shadow: 'shadow',
  Overlay: 'overlay',
  Gradient: 'gradient',
  Raw: 'raw',
} as const

export type TokenValueType = typeof TokenValueType[keyof typeof TokenValueType]

export interface CategoryMeta {
  id: TokenCategory
  label: string
  icon: string
}

export const CATEGORY_META: CategoryMeta[] = [
  { id: TokenCategory.ColorBrand, label: 'Brand Colors', icon: 'palette' },
  { id: TokenCategory.ColorNeutral, label: 'Neutral Colors', icon: 'circle' },
  { id: TokenCategory.ColorSemantic, label: 'Semantic Colors', icon: 'alert-circle' },
  { id: TokenCategory.ColorExtended, label: 'Extended Colors', icon: 'grid' },
  { id: TokenCategory.ColorFocus, label: 'Focus Colors', icon: 'target' },
  { id: TokenCategory.TypographyFamily, label: 'Font Family', icon: 'type' },
  { id: TokenCategory.TypographySize, label: 'Typography Size', icon: 'type' },
  { id: TokenCategory.TypographyWeight, label: 'Typography Weight', icon: 'bold' },
  { id: TokenCategory.Spacing, label: 'Spacing', icon: 'move' },
  { id: TokenCategory.BorderRadius, label: 'Border Radius', icon: 'square' },
  { id: TokenCategory.BorderSize, label: 'Border Size', icon: 'minus' },
  { id: TokenCategory.Shadow, label: 'Shadows', icon: 'layers' },
  { id: TokenCategory.Overlay, label: 'Overlays', icon: 'eye' },
  { id: TokenCategory.AppSettings, label: 'App Settings', icon: 'settings' },
]
