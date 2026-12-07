import { createContext, type RefObject } from 'react'

export const NavMenuRefContext = createContext<RefObject<HTMLElement | null> | null>(null)
