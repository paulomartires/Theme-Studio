import { useState } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useThemeStore } from '@/store/theme-store'
import { useChangedCount } from '@/store/selectors'
import { generateExportRootOnly, generateExportFullTheme } from '@/lib/css-generator'
import { copyToClipboard, downloadAsFile } from '@/lib/export-utils'
// src/assets copy is bundled as a string for export; public/ copy is served to the iframe at runtime
import fullCssRaw from '@/assets/outsystems-ui.css?raw'

type ExportMode = 'root-only' | 'full-theme'

export function ExportPanel() {
  const [mode, setMode] = useState<ExportMode>('root-only')
  const [copied, setCopied] = useState(false)
  const values = useThemeStore((s) => s.values)
  const changedCount = useChangedCount()

  const css = mode === 'root-only'
    ? generateExportRootOnly(values)
    : generateExportFullTheme(values, fullCssRaw)

  const handleCopy = async () => {
    const ok = await copyToClipboard(css)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = () => {
    const filename = mode === 'root-only' ? 'theme-overrides.css' : 'OutSystemsUI-custom.css'
    downloadAsFile(css, filename)
  }

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="default" size="sm" className="h-7 text-xs" />}>
        Export CSS
        {changedCount > 0 && (
          <span className="ml-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white/20 px-1 text-[10px]">
            {changedCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="w-[500px] sm:w-[600px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-sm">Export Theme CSS</SheetTitle>
        </SheetHeader>

        <Tabs value={mode} onValueChange={(v) => setMode(v as ExportMode)} className="mt-4">
          <TabsList className="w-full">
            <TabsTrigger value="root-only" className="flex-1 text-xs">
              Root Variables Only
            </TabsTrigger>
            <TabsTrigger value="full-theme" className="flex-1 text-xs">
              Full Theme CSS
            </TabsTrigger>
          </TabsList>

          <TabsContent value="root-only" className="mt-3">
            <p className="text-xs text-muted-foreground mb-3">
              Only the overridden CSS custom properties. Paste into your existing theme's <code>:root</code> section.
            </p>
          </TabsContent>
          <TabsContent value="full-theme" className="mt-3">
            <p className="text-xs text-muted-foreground mb-3">
              Complete OutSystems UI stylesheet with your customized variables. For new projects starting fresh.
            </p>
          </TabsContent>
        </Tabs>

        <div className="flex-1 min-h-0 mt-2">
          <pre className="h-full overflow-auto rounded border bg-muted/50 p-3 text-[11px] font-mono leading-relaxed text-foreground">
            {css}
          </pre>
        </div>

        <div className="flex gap-2 pt-4">
          <Button onClick={handleCopy} variant="outline" size="sm" className="flex-1 text-xs">
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </Button>
          <Button onClick={handleDownload} size="sm" className="flex-1 text-xs">
            Download .css
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
