import { createContext, useContext } from 'react'

/**
 * 'sidebar'  → original layout (full-height sidebar, sticky header bar per page)
 * 'inset'    → Neon-style: global topbar + sidebar on a tinted "chrome", content in an inset panel
 * 'floating' → ngrok-style: workspace switcher in the sidebar, content in a floating rounded card
 *              that owns its own header (sidebar toggle + breadcrumb left, actions right)
 */
export type AppShellVariant = 'sidebar' | 'inset' | 'floating'

export const AppShellVariantContext = createContext<AppShellVariant>('sidebar')

export const useAppShellVariant = () => useContext(AppShellVariantContext)
