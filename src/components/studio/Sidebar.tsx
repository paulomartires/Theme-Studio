import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { TokenCategory } from '@/data/token-categories'
import { TOKENS_BY_CATEGORY, TOKEN_DEFAULTS } from '@/data/tokens'
import { useThemeStore } from '@/store/theme-store'
import type { SidebarTab } from '@/store/theme-store'
import { SidebarSection } from './SidebarSection'
import { ExtendedColorGrid } from './ExtendedColorGrid'
import { ColorSwatchGroup } from './ColorSwatchGroup'
import { EssentialsTab } from './EssentialsTab'

function CategoryBadge({ category }: { category: TokenCategory }) {
  const values = useThemeStore((s) => s.values)
  const tokens = TOKENS_BY_CATEGORY(category)
  const changedCount = tokens.filter((t) => values[t.name] !== TOKEN_DEFAULTS[t.name]).length
  if (changedCount === 0) return null
  return (
    <span className="ml-auto mr-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-medium" style={{ background: '#e87d3e22', color: '#e87d3e', border: '1px solid #e87d3e44' }}>
      {changedCount}
    </span>
  )
}

function AccSection({ value, label, category, children }: { value: string; label: string; category: TokenCategory; children: React.ReactNode }) {
  return (
    <AccordionItem value={value} style={{ borderColor: '#1e3040' }}>
      <AccordionTrigger className="hover:no-underline" style={{ padding: '8px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px', color: '#7b9aae' }}>
          {label}
          <CategoryBadge category={category} />
        </div>
      </AccordionTrigger>
      <AccordionContent>{children}</AccordionContent>
    </AccordionItem>
  )
}

function ColorTab() {
  return (
    <Accordion multiple defaultValue={['brand', 'semantic', 'neutral']}>
      <AccSection value="brand" label="Brand" category={TokenCategory.ColorBrand}>
        <ColorSwatchGroup
          tokens={[
            { name: '--color-primary', label: 'Primary' },
            { name: '--color-secondary', label: 'Secondary' },
            { name: '--color-primary-hover', label: 'Hover' },
          ]}
        />
      </AccSection>
      <AccSection value="semantic" label="Semantic" category={TokenCategory.ColorSemantic}>
        <div className="space-y-3">
          <ColorSwatchGroup label="Error" tokens={[{ name: '--color-error', label: 'Main' }, { name: '--color-error-light', label: 'Light' }]} />
          <ColorSwatchGroup label="Warning" tokens={[{ name: '--color-warning', label: 'Main' }, { name: '--color-warning-light', label: 'Light' }]} />
          <ColorSwatchGroup label="Success" tokens={[{ name: '--color-success', label: 'Main' }, { name: '--color-success-light', label: 'Light' }]} />
          <ColorSwatchGroup label="Info" tokens={[{ name: '--color-info', label: 'Main' }, { name: '--color-info-light', label: 'Light' }]} />
        </div>
      </AccSection>
      <AccSection value="neutral" label="Neutral" category={TokenCategory.ColorNeutral}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.ColorNeutral)} />
      </AccSection>
      <AccSection value="focus" label="Focus" category={TokenCategory.ColorFocus}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.ColorFocus)} />
      </AccSection>
      <AccSection value="extended" label="Extended Palette" category={TokenCategory.ColorExtended}>
        <ExtendedColorGrid />
      </AccSection>
    </Accordion>
  )
}

function TypographyTab() {
  return (
    <Accordion multiple defaultValue={['family', 'size', 'weight']}>
      <AccSection value="family" label="Font Family" category={TokenCategory.TypographyFamily}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.TypographyFamily)} />
      </AccSection>
      <AccSection value="size" label="Size" category={TokenCategory.TypographySize}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.TypographySize)} />
      </AccSection>
      <AccSection value="weight" label="Weight" category={TokenCategory.TypographyWeight}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.TypographyWeight)} />
      </AccSection>
    </Accordion>
  )
}

function StyleTab() {
  return (
    <Accordion multiple defaultValue={['radius', 'shadow']}>
      <AccSection value="radius" label="Border Radius" category={TokenCategory.BorderRadius}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.BorderRadius)} />
      </AccSection>
      <AccSection value="border" label="Border Size" category={TokenCategory.BorderSize}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.BorderSize)} />
      </AccSection>
      <AccSection value="shadow" label="Shadows" category={TokenCategory.Shadow}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.Shadow)} />
      </AccSection>
    </Accordion>
  )
}

function SizeSpaceTab() {
  return (
    <Accordion multiple defaultValue={['spacing', 'app']}>
      <AccSection value="spacing" label="Spacing" category={TokenCategory.Spacing}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.Spacing)} />
      </AccSection>
      <AccSection value="app" label="App Settings" category={TokenCategory.AppSettings}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.AppSettings)} />
      </AccSection>
      <AccSection value="overlay" label="Overlay" category={TokenCategory.Overlay}>
        <SidebarSection tokens={TOKENS_BY_CATEGORY(TokenCategory.Overlay)} />
      </AccSection>
    </Accordion>
  )
}

const TABS: { id: SidebarTab; label: string }[] = [
  { id: 'essentials', label: 'Essentials' },
  { id: 'color', label: 'Color' },
  { id: 'typography', label: 'Typography' },
  { id: 'style', label: 'Style' },
  { id: 'size', label: 'Size & Space' },
]

export function Sidebar() {
  const activeTab = useThemeStore((s) => s.sidebarTab)
  const setSidebarTab = useThemeStore((s) => s.setSidebarTab)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Tab bar */}
      <div style={{ display: 'flex', borderBottom: '1px solid #1e3040', flexShrink: 0 }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSidebarTab(tab.id)}
            style={{
              flex: 1,
              padding: '10px 2px',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.2px',
              whiteSpace: 'nowrap',
              color: activeTab === tab.id ? '#c8d8e4' : '#6b92b5',
              borderBottom: `2px solid ${activeTab === tab.id ? '#e87d3e' : 'transparent'}`,
              background: 'none',
              border: 'none',
              borderBottomStyle: 'solid',
              borderBottomWidth: 2,
              borderBottomColor: activeTab === tab.id ? '#e87d3e' : 'transparent',
              cursor: 'pointer',
              textAlign: 'center',
              fontFamily: 'inherit',
              transition: 'color 0.12s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {activeTab === 'essentials' && <EssentialsTab />}
        {activeTab === 'color' && <ColorTab />}
        {activeTab === 'typography' && <TypographyTab />}
        {activeTab === 'style' && <StyleTab />}
        {activeTab === 'size' && <SizeSpaceTab />}
      </div>
    </div>
  )
}
