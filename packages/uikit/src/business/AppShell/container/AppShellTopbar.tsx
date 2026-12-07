import { Box } from '../../../primitive/index.js'
import classes from '../index.module.css'

export interface AppShellTopbarProps {
  /** Brand mark, rendered flush-left above the sidebar */
  logo?: React.ReactNode
  onLogoClick?: () => void
  /** Rendered right after the logo (workspace / org switcher, etc.) */
  left?: React.ReactNode
  /** Truly centered on the viewport: search field, "Ask AI" button… */
  center?: React.ReactNode
  /** Flush-right: Upgrade button, notifications, user menu… */
  right?: React.ReactNode
  'aria-label'?: string
}

export const AppShellTopbar = ({
  logo,
  onLogoClick,
  left,
  center,
  right,
  'aria-label': ariaLabel = 'Application bar'
}: AppShellTopbarProps) => {
  return (
    <Box component="header" className={classes.topbar} aria-label={ariaLabel}>
      <Box className={classes.topbarLeft}>
        {logo && (
          <Box
            className={classes.topbarLogo}
            onClick={onLogoClick}
            style={{ cursor: onLogoClick ? 'pointer' : undefined }}
          >
            {logo}
          </Box>
        )}
        {left}
      </Box>
      <Box className={classes.topbarCenter}>{center}</Box>
      <Box className={classes.topbarRight}>{right}</Box>
    </Box>
  )
}
