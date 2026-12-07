import { createContext, useContext } from 'react'

export interface NavbarActions {
  collapsed: boolean
  collapse: () => void
  expand: () => void
  toggle: () => void
  labels?: { collapse?: string; expand?: string }
}

export const NavbarActionsContext = createContext<NavbarActions | null>(null)

export const useNavbarActions = () => useContext(NavbarActionsContext)
