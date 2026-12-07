import { IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand } from '@tabler/icons-react'
import clsx from 'clsx'

import { Anchor, Box, Tooltip, UnstyledButton } from '../../../primitive/index.js'
import type { AppSidenavUtilityAction } from '../types.js'

import classes from './index.module.css'

export interface NavbarInsetFooterLabels {
  collapse?: string
  expand?: string
}

interface NavbarInsetFooterProps {
  utilityActions: AppSidenavUtilityAction[]
  utilitiesAriaLabel: string
  collapsed: boolean
  onCollapse: () => void
  onExpand: () => void
  labels?: NavbarInsetFooterLabels
  /** Show the "Collapse menu" row (inset). In floating the toggle lives in the page header. */
  showCollapseToggle?: boolean
  /** Account row (avatar + email…), rendered last. */
  account?: React.ReactNode
}

/** Neon-style footer: labelled utility rows ("Feedback"), a divider, then "Collapse menu". */
export const NavbarInsetFooter = ({
  utilityActions,
  utilitiesAriaLabel,
  collapsed,
  onCollapse,
  onExpand,
  labels,
  showCollapseToggle = true,
  account
}: NavbarInsetFooterProps) => {
  const collapseLabel = labels?.collapse ?? 'Collapse menu'
  const expandLabel = labels?.expand ?? 'Expand menu'
  const btnClass = collapsed ? classes.railNavButton : classes.navButton
  const iconClass = collapsed ? classes.railNavIcon : classes.navLeadIcon
  const itemClass = collapsed ? classes.railItem : classes.navItem

  const hasUtilities = utilityActions.length > 0
  const hasTail = showCollapseToggle || Boolean(account)

  const withTooltip = (label: string, node: React.ReactElement) =>
    collapsed ? (
      <Tooltip label={label} position="right" offset={8}>
        {node}
      </Tooltip>
    ) : (
      node
    )

  return (
    <>
      {hasUtilities && (
        <Box component="ul" aria-label={utilitiesAriaLabel} className={classes.insetFooterList}>
          {utilityActions.map((action) => {
            const label = action.label ?? action.ariaLabel
            const content = (
              <>
                <span className={iconClass} aria-hidden="true">
                  {action.icon}
                </span>
                {!collapsed && <span className={classes.navLabel}>{label}</span>}
              </>
            )
            const onClick = () => action.onClick?.()

            const node = action.renderLink ? (
              (action.renderLink({
                className: btnClass,
                'aria-label': action.ariaLabel,
                onClick,
                children: content
              }) as React.ReactElement)
            ) : action.href ? (
              <Anchor
                href={action.href}
                className={btnClass}
                underline="never"
                aria-label={action.ariaLabel}
                onClick={onClick}
              >
                {content}
              </Anchor>
            ) : (
              <UnstyledButton type="button" className={btnClass} aria-label={action.ariaLabel} onClick={onClick}>
                {content}
              </UnstyledButton>
            )

            return (
              <Box component="li" key={action.id} className={itemClass}>
                {withTooltip(label, node)}
              </Box>
            )
          })}
        </Box>
      )}

      {hasUtilities && hasTail && <div className={classes.insetFooterDivider} aria-hidden="true" />}

      {showCollapseToggle && (
        <Box component="ul" className={classes.insetFooterList}>
          <Box component="li" className={itemClass}>
            {withTooltip(
              collapsed ? expandLabel : collapseLabel,
              <UnstyledButton
                type="button"
                className={clsx(btnClass)}
                aria-label={collapsed ? expandLabel : collapseLabel}
                onClick={collapsed ? onExpand : onCollapse}
              >
                <span className={iconClass} aria-hidden="true">
                  {collapsed ? <IconLayoutSidebarLeftExpand size={16} /> : <IconLayoutSidebarLeftCollapse size={16} />}
                </span>
                {!collapsed && <span className={classes.navLabel}>{collapseLabel}</span>}
              </UnstyledButton>
            )}
          </Box>
        </Box>
      )}

      {account && <div className={classes.footerAccount}>{account}</div>}
    </>
  )
}
