import clsx from 'clsx'

import { Stack } from '../../../primitive/index.js'
import classes from '../index.module.css'
import type { AppShellDensity, AppShellVariant } from '../navbar/context/app-shell-variant-context.js'

interface AppShellRootProps extends React.PropsWithChildren {
  variant?: AppShellVariant
  density?: AppShellDensity
}

export const AppShellRoot = ({ children, variant = 'sidebar', density = 'comfortable' }: AppShellRootProps) => {
  return (
    <Stack
      gap={0}
      data-variant={variant}
      data-density={density}
      data-chrome={variant !== 'sidebar' || undefined}
      className={clsx(classes.appShellRoot, 'flexui-app-shell-root')}
    >
      {children}
    </Stack>
  )
}
