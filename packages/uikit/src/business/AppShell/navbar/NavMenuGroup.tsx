import { useContext, useId, useMemo, useState } from 'react'

import { Box } from '../../../primitive/index.js'

import { NavMenuRefContext } from './context/nav-menu-ref-context.js'
import { NavbarCollapseContext } from './context/navbar-collapse-context.js'
import { NavMenuPortal } from './context/NavMenuPortal.js'
import classes from './index.module.css'

export interface NavMenuGroupProps {
  /** Section title ("Organization"). In rail mode it becomes a divider. */
  label?: string
  children: React.ReactNode
}

/**
 * Groups NavMenuItems under a label. Same philosophy as NavMenuItem: render it as a
 * direct child of AppShell. It portals its own <li><ul/></li> into the navbar, then
 * re-provides NavMenuRefContext so the NavMenuItems inside portal into ITS list.
 */
export const NavMenuGroup = ({ label, children }: NavMenuGroupProps) => {
  const isRail = useContext(NavbarCollapseContext)
  const labelId = useId()

  // State (not useRef): when the <ul> mounts, the context value changes, which makes
  // the child NavMenuPortals re-run their effect and pick up the new target.
  const [listEl, setListEl] = useState<HTMLUListElement | null>(null)
  const listRef = useMemo(() => ({ current: listEl }) as unknown as React.RefObject<HTMLDivElement>, [listEl])

  return (
    <>
      <NavMenuPortal>
        <Box component="li" className={classes.group}>
          {label && !isRail && (
            <span id={labelId} className={classes.groupLabel}>
              {label}
            </span>
          )}
          {label && isRail && <span className={classes.groupDivider} aria-hidden="true" />}
          <Box
            component="ul"
            ref={setListEl}
            className={classes.groupList}
            aria-labelledby={label && !isRail ? labelId : undefined}
            aria-label={label && isRail ? label : undefined}
          />
        </Box>
      </NavMenuPortal>
      <NavMenuRefContext.Provider value={listRef}>{children}</NavMenuRefContext.Provider>
    </>
  )
}
