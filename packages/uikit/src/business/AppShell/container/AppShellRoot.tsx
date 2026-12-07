import clsx from 'clsx'

import { Stack } from '../../../primitive/index.js'
import classes from '../index.module.css'
import type { AppShellVariant } from '../navbar/context/app-shell-variant-context.js'

interface AppShellRootProps extends React.PropsWithChildren {
  variant?: AppShellVariant
}

export const AppShellRoot = ({ children, variant = 'sidebar' }: AppShellRootProps) => {
  return (
    <Stack
      gap={0}
      data-variant={variant}
      data-chrome={variant !== 'sidebar' || undefined}
      className={clsx(classes.appShellRoot, 'flexui-app-shell-root')}
    >
      {children}
    </Stack>
  )
}
