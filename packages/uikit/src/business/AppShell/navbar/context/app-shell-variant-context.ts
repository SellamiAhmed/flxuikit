import { createContext, useContext } from 'react'

/**
 * 'sidebar'  → original layout (full-height sidebar, sticky header bar per page)
 * 'inset'    → Neon-style: global topbar + sidebar on a tinted "chrome", content in an inset panel
 * 'floating' → ngrok-style: workspace switcher in the sidebar, content in a floating rounded card
 */
export type AppShellVariant = 'sidebar' | 'inset' | 'floating'

/**
 * Vertical rhythm + type scale of the sidebar (inset / floating only).
 * 'comfortable' → 28px rows, 14px labels (default)
 * 'compact'     → 26px rows, 13px labels, tighter groups
 */
export type AppShellDensity = 'comfortable' | 'compact'

export const AppShellVariantContext = createContext<AppShellVariant>('sidebar')

export const useAppShellVariant = () => useContext(AppShellVariantContext)
