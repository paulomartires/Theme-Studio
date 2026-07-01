import { useThemeStore } from './theme-store'
import { TOKEN_DEFAULTS } from '@/data/tokens'

export function useChangedTokens(): Record<string, string> {
  const values = useThemeStore((s) => s.values)
  const changed: Record<string, string> = {}
  for (const [name, value] of Object.entries(values)) {
    if (value !== TOKEN_DEFAULTS[name]) {
      changed[name] = value
    }
  }
  return changed
}

export function useChangedCount(): number {
  return Object.keys(useChangedTokens()).length
}

export function useTokenValue(name: string): string {
  return useThemeStore((s) => s.values[name])
}

export function useIsTokenChanged(name: string): boolean {
  return useThemeStore((s) => s.values[name] !== TOKEN_DEFAULTS[name])
}
