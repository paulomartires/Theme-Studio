import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TOKEN_DEFAULTS, TOKENS_BY_CATEGORY } from '@/data/tokens'
import type { TokenCategory } from '@/data/token-categories'

export type SidebarTab = 'essentials' | 'color' | 'typography' | 'style' | 'size'

interface ThemeState {
  values: Record<string, string>
  sidebarTab: SidebarTab

  setToken: (name: string, value: string) => void
  setTokens: (patch: Record<string, string>) => void
  resetToken: (name: string) => void
  resetCategory: (category: TokenCategory) => void
  resetAll: () => void
  setSidebarTab: (tab: SidebarTab) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      values: { ...TOKEN_DEFAULTS },
      sidebarTab: 'essentials' as SidebarTab,

      setToken: (name, value) =>
        set((state) => ({
          values: { ...state.values, [name]: value },
        })),

      setTokens: (patch) =>
        set((state) => ({
          values: { ...state.values, ...patch },
        })),

      resetToken: (name) =>
        set((state) => ({
          values: { ...state.values, [name]: TOKEN_DEFAULTS[name] },
        })),

      resetCategory: (category) =>
        set((state) => {
          const tokens = TOKENS_BY_CATEGORY(category)
          const updated = { ...state.values }
          for (const t of tokens) {
            updated[t.name] = TOKEN_DEFAULTS[t.name]
          }
          return { values: updated }
        }),

      resetAll: () =>
        set(() => ({
          values: { ...TOKEN_DEFAULTS },
        })),

      setSidebarTab: (tab) => set({ sidebarTab: tab }),
    }),
    {
      name: 'fed-studio-theme',
      version: 1,
      partialize: (state) => ({ values: state.values }),
      merge: (persisted, current) => {
        const saved = (persisted as { values?: Record<string, string> })?.values ?? {}
        return { ...current, values: { ...TOKEN_DEFAULTS, ...saved } }
      },
    }
  )
)
