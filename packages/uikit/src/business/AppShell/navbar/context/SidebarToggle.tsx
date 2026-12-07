import { IconOpenPanelLeft } from '../../../../icons/index.js'
import { ActionIcon, Tooltip } from '../../../../primitive/index.js'
import classes from '../index.module.css'

import { useNavbarActions } from './navbar-actions-context.js'

/** Panel icon that collapses / expands the sidebar. Renders nothing outside <AppShell>. */
export const SidebarToggle = () => {
  const actions = useNavbarActions()
  if (!actions) return null

  const label = actions.collapsed
    ? (actions.labels?.expand ?? 'Expand sidebar')
    : (actions.labels?.collapse ?? 'Collapse sidebar')

  return (
    <Tooltip label={label} position="bottom" offset={6}>
      <ActionIcon
        type="button"
        variant="subtle"
        className={classes.sidebarToggle}
        aria-label={label}
        aria-expanded={!actions.collapsed}
        onClick={actions.toggle}
      >
        <IconOpenPanelLeft size={16} strokeWidth={1.25} aria-hidden="true" />
      </ActionIcon>
    </Tooltip>
  )
}
