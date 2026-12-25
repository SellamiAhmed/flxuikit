import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { Box } from '../../primitive/index.js'
import { Notifications } from '../AppShell/section/notifications/Notifications.js'
import { BottomUtilities } from '../AppShell/section/utilities/BottomUtilities.js'

import { AppShellBody } from './container/AppShellBody.js'
import { AppShellMain } from './container/AppShellMain.js'
import { AppShellRoot } from './container/AppShellRoot.js'
import { AppShellTopbar, type AppShellTopbarProps } from './container/AppShellTopbar.js'
import classes from './index.module.css'
import {
  AppShellVariantContext,
  type AppShellDensity,
  type AppShellVariant
} from './navbar/context/app-shell-variant-context.js'
import { NavMenuRefContext } from './navbar/context/nav-menu-ref-context.js'
import { NavbarActionsContext, type NavbarActions } from './navbar/context/navbar-actions-context.js'
import { NavbarCollapseContext } from './navbar/context/navbar-collapse-context.js'
import { Navbar } from './navbar/Navbar.js'
import { NavbarHeader } from './navbar/NavbarHeader.js'
import { NavbarInsetFooter, type NavbarInsetFooterLabels } from './navbar/NavbarInsetFooter.js'
import { NavbarSection } from './navbar/NavbarSection.js'
import type { AppSidenavNotification, AppSidenavUtilityAction } from './types.js'

const DEFAULT_NAVBAR_WIDTH = 240
const RAIL_WIDTH = 56

/** A node, or a function receiving the sidebar state (to render a compact version in rail mode). */
export type NavbarSlot = React.ReactNode | ((state: { collapsed: boolean }) => React.ReactNode)

export interface AppShellProps {
  /** 'sidebar' (default, unchanged) | 'inset' (Neon-style) | 'floating' (ngrok-style). */
  variant?: AppShellVariant
  /**
   * Sidebar rhythm and type scale: 'comfortable' (default) | 'compact'.
   * Only affects variant="inset" / "floating". Fine-tune with the --flx-nav-* tokens.
   */
  density?: AppShellDensity
  /** Global top bar. Only rendered when variant="inset". */
  topbar?: AppShellTopbarProps
  banner?: React.ReactNode
  navbar: {
    width?: number
    /** Required for variant="sidebar". Inset: use `topbar.logo`. Floating: use `header`. */
    logo?: React.ReactNode
    collapsed?: boolean
    logoCollapsed?: React.ReactNode
    headerLeftSection?: React.ReactNode
    /** floating: top of the sidebar (workspace switcher). Receives `{ collapsed }`. */
    header?: NavbarSlot
    /** inset/floating: bottom row (avatar + email…). Receives `{ collapsed }`. */
    account?: NavbarSlot
    aboveMenu?: React.ReactNode
    notifications?: {
      notificationsAriaLabel?: string
      notifications: AppSidenavNotification[]
      onDismiss: (notification: AppSidenavNotification) => void
    }
    footer: {
      utilitiesAriaLabel?: string
      utilityActions: AppSidenavUtilityAction[]
    }
    /** Visible/aria texts of the sidebar toggles (i18n). */
    labels?: NavbarInsetFooterLabels
    onLogoClick?: () => void
    onCollapse?: () => void
    onExpand?: () => void
  }
  children: React.ReactNode
}

export const AppShell = ({
  variant = 'sidebar',
  density = 'comfortable',
  topbar,
  banner,
  navbar,
  children
}: AppShellProps) => {
  const isInset = variant === 'inset'
  const isFloating = variant === 'floating'
  const isChrome = isInset || isFloating

  const navMenuRef = useRef<HTMLUListElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)
  const [withBanner, setWithBanner] = useState(false)
  const [internalCollapsed, setInternalCollapsed] = useState(false)

  // Controlled OR uncontrolled
  const navbarCollapsed = navbar.collapsed !== undefined ? navbar.collapsed : internalCollapsed
  const isControlled = navbar.collapsed !== undefined

  const navbarWidth = navbar.width ?? DEFAULT_NAVBAR_WIDTH

  const handleNavbarCollapse = useCallback(() => {
    if (!isControlled) setInternalCollapsed(true)
    navbar.onCollapse?.()
  }, [isControlled, navbar.onCollapse])

  const handleNavbarExpand = useCallback(() => {
    if (!isControlled) setInternalCollapsed(false)
    navbar.onExpand?.()
  }, [isControlled, navbar.onExpand])

  const actions = useMemo<NavbarActions>(
    () => ({
      collapsed: navbarCollapsed,
      collapse: handleNavbarCollapse,
      expand: handleNavbarExpand,
      toggle: navbarCollapsed ? handleNavbarExpand : handleNavbarCollapse,
      labels: navbar.labels
    }),
    [navbarCollapsed, handleNavbarCollapse, handleNavbarExpand, navbar.labels]
  )

  useEffect(() => {
    if (bannerRef.current) {
      setWithBanner(bannerRef.current.children.length > 0)
    }
  }, [banner])

  const resolveSlot = (slot: NavbarSlot) => (typeof slot === 'function' ? slot({ collapsed: navbarCollapsed }) : slot)

  return (
    <AppShellVariantContext.Provider value={variant}>
      <NavbarActionsContext.Provider value={actions}>
        <AppShellRoot variant={variant} density={density}>
          <Box ref={bannerRef} className={classes.appShellBanner}>
            {banner}
          </Box>

          {isInset && topbar && <AppShellTopbar {...topbar} />}

          <AppShellMain
            data-height-flex={withBanner || undefined}
            style={
              {
                '--app-shell-navbar-width': navbarCollapsed ? `${RAIL_WIDTH}px` : `${navbarWidth}px`,
                '--app-shell-navbar-offset': navbarCollapsed ? `${RAIL_WIDTH}px` : `${navbarWidth}px`,
                '--app-shell-navbar-collapsed': navbarCollapsed ? '1' : '0'
              } as React.CSSProperties
            }
          >
            <NavbarCollapseContext.Provider value={navbarCollapsed}>
              <Navbar withBorder={!isChrome} collapsed={navbarCollapsed}>
                {variant === 'sidebar' && (
                  <NavbarHeader
                    logo={navbar.logo}
                    logoCollapsed={navbar.logoCollapsed || navbar.logo}
                    collapsed={navbarCollapsed}
                    onLogoClick={navbar.onLogoClick}
                    onToggleCollapse={handleNavbarCollapse}
                    onToggleExpand={handleNavbarExpand}
                  />
                )}

                {isFloating && navbar.header && (
                  <NavbarSection>
                    <Box className={classes.navbarHeaderSlot}>{resolveSlot(navbar.header)}</Box>
                  </NavbarSection>
                )}

                {navbar.aboveMenu && !navbarCollapsed && (
                  <NavbarSection>
                    <Box className={classes.navbarAboveMenu}>{navbar.aboveMenu}</Box>
                  </NavbarSection>
                )}

                <NavbarSection className={classes.navbarMenuSection} grow scrollable>
                  <Box ref={navMenuRef} component="ul" className={classes.navbarMenu} />
                </NavbarSection>

                {navbar.notifications && !navbarCollapsed && (
                  <NavbarSection className={classes.navbarNotificationsSection}>
                    <Notifications
                      notificationsAriaLabel={navbar.notifications.notificationsAriaLabel ?? 'Announcements'}
                      notifications={navbar.notifications.notifications}
                      onDismiss={navbar.notifications.onDismiss}
                    />
                  </NavbarSection>
                )}

                <NavbarSection className={classes.navbarFooterSection}>
                  {isChrome ? (
                    <NavbarInsetFooter
                      utilitiesAriaLabel={navbar.footer.utilitiesAriaLabel ?? 'Sidebar utilities'}
                      utilityActions={navbar.footer.utilityActions}
                      collapsed={navbarCollapsed}
                      onCollapse={handleNavbarCollapse}
                      onExpand={handleNavbarExpand}
                      labels={navbar.labels}
                      showCollapseToggle={isInset}
                      account={navbar.account ? resolveSlot(navbar.account) : undefined}
                    />
                  ) : (
                    <BottomUtilities
                      utilitiesAriaLabel={navbar.footer.utilitiesAriaLabel ?? 'Sidebar utilities'}
                      utilityActions={navbar.footer.utilityActions}
                      collapsed={navbarCollapsed}
                    />
                  )}
                </NavbarSection>
              </Navbar>

              <AppShellBody>
                <NavMenuRefContext.Provider value={navMenuRef}>{children}</NavMenuRefContext.Provider>
              </AppShellBody>
            </NavbarCollapseContext.Provider>
          </AppShellMain>
        </AppShellRoot>
      </NavbarActionsContext.Provider>
    </AppShellVariantContext.Provider>
  )
}
