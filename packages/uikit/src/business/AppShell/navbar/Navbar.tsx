import clsx from 'clsx'

import { Box } from '../../../primitive/index.js'
import { useAppShellVariant } from '../navbar/context/app-shell-variant-context.js'

import classes from './index.module.css'

interface NavbarProps {
  children: React.ReactNode
  hidden?: boolean
  collapsed?: boolean
  withBorder?: boolean
  className?: string
}

export const Navbar = ({ children, hidden, collapsed, withBorder, className }: NavbarProps) => {
  const variant = useAppShellVariant()
  const chrome = variant !== 'sidebar' || undefined

  return (
    <div
      className={clsx(classes.navbarWrapper, hidden && classes.navbarWrapperHidden)}
      data-hidden={hidden || undefined}
      data-variant={variant}
      data-chrome={chrome}
    >
      <Box
        component="nav"
        aria-label="Main"
        className={clsx(classes.navbar, withBorder && classes.withBorder, className)}
        data-hidden={hidden || undefined}
        data-collapsed={collapsed || undefined}
        data-variant={variant}
        data-chrome={chrome}
      >
        {children}
      </Box>
    </div>
  )
}
