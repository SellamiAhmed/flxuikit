import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'

import { Group } from '../../primitive/index.js'
import {
  PageShellBaseBackButton,
  PageShellBaseBody,
  PageShellBaseHeader,
  PageShellBaseRoot,
  PageShellBaseTitle,
  type PageShellBaseBodyProps,
  type PageShellBaseHeaderProps,
  type PageShellBaseRootProps
} from '../PageShell/page-shell-base.js'
import {
  PageShellNotificationBell,
  type PageShellNotificationBellProps
} from '../PageShell/PageShellNotificationBell.js'

import classes from './AppPageShell.module.css'
import { useAppShellVariant } from './navbar/context/app-shell-variant-context.js'
import { SidebarToggle } from './navbar/context/SidebarToggle.js'
import { ExpandNavbarButtonPlaceholder } from './navbar/ExpandNavbarButtonPlaceholder.js'

type CSSWithVars = React.CSSProperties & {
  [key: `--${string}`]: string | number
}

export interface AppPageShellProps {
  /**
   * 'default'  → sticky 56px header bar (title centered).
   * 'inset'    → Neon: no header bar, the title row (back, title, subtitle, actions) is part of the page.
   * 'floating' → ngrok: header bar INSIDE the card: sidebar toggle + breadcrumbs (or title) on the left,
   *              actions on the right, permanent hairline. `subtitle` is not shown in the bar:
   *              put the big title/description in the body with <PageIntro />.
   * When omitted, follows the parent <AppShell variant>.
   */
  variant?: 'default' | 'inset' | 'floating'
  maxWidth?: string
  /** Caps the width of the scrollable content (and footer). Defaults to 1280px. */
  contentMaxWidth?: string
  withHeader?: boolean
  title?: React.ReactNode
  breadcrumbs?: React.ReactNode
  subtitle?: React.ReactNode
  secondaryNav?: React.ReactNode
  children?: React.ReactNode
  headerActions?: React.ReactNode
  footer?: React.ReactNode
  /** Pin `footer` to the bottom of the viewport (outside the scroller), like Neon's psql bar. */
  stickyFooter?: boolean
  wrapperProps?: PageShellBaseRootProps
  bodyProps?: PageShellBaseBodyProps
  headerProps?: PageShellBaseHeaderProps & {
    withBack?: boolean
    onBackClick?: () => void
    breadcrumbs?: React.ReactNode
    subtitle?: React.ReactNode
    secondaryNav?: React.ReactNode
    notificationBell?: PageShellNotificationBellProps
  }
}

export const AppPageShell = ({
  variant: variantProp,
  withHeader = true,
  headerProps,
  bodyProps,
  wrapperProps,
  maxWidth = '100%',
  contentMaxWidth = '1280px',
  title,
  breadcrumbs,
  subtitle,
  secondaryNav,
  children,
  headerActions,
  footer,
  stickyFooter = false
}: AppPageShellProps) => {
  const shellVariant = useAppShellVariant()
  const variant = variantProp ?? (shellVariant === 'sidebar' ? 'default' : shellVariant)

  const [scrolled, setScrolled] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (variant !== 'default') return
    const el = bodyRef.current
    if (!el) return
    const onScroll = () => setScrolled(el.scrollTop > 0)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [variant, withHeader])

  const cssVars = {
    '--app-shell-page-max-width': maxWidth,
    '--app-shell-content-max-width': contentMaxWidth
  } as CSSWithVars

  if (!withHeader) {
    // FIX: this branch used to spread bodyProps on the ROOT; the docs say wrapperProps does that.
    return (
      <PageShellBaseRoot
        {...wrapperProps}
        className={clsx(classes.shellNoHeader, wrapperProps?.className)}
        style={{ ...wrapperProps?.style, ...cssVars } as CSSWithVars}
      >
        {children}
      </PageShellBaseRoot>
    )
  }

  const {
    withBack,
    onBackClick,
    breadcrumbs: hpBreadcrumbs,
    subtitle: hpSubtitle,
    secondaryNav: hpSecondaryNav,
    notificationBell,
    ...headerPropsWithoutBack
  } = headerProps ?? {}

  const activeBreadcrumbs = hpBreadcrumbs ?? breadcrumbs
  const activeSubtitle = hpSubtitle ?? subtitle
  const activeSecondaryNav = hpSecondaryNav ?? secondaryNav

  const hasActions = Boolean(notificationBell || headerActions)
  const rightSection = headerPropsWithoutBack.rightSection ?? (
    <>
      {notificationBell && <PageShellNotificationBell {...notificationBell} />}
      {headerActions}
    </>
  )

  /* ─────────── INSET: title row lives in the page, inside the scroller ─────────── */
  if (variant === 'inset') {
    return (
      <PageShellBaseRoot
        {...wrapperProps}
        data-variant="inset"
        className={clsx(classes.shell, classes.shellInset, wrapperProps?.className)}
        style={{ ...wrapperProps?.style, ...cssVars } as CSSWithVars}
      >
        <PageShellBaseBody {...bodyProps} ref={bodyRef} className={clsx(classes.body, bodyProps?.className)}>
          <div className={classes.content}>
            <header className={classes.pageHeader}>
              {activeBreadcrumbs && <div className={classes.pageBreadcrumbs}>{activeBreadcrumbs}</div>}

              <div className={classes.pageHeaderRow}>
                <div className={classes.pageHeaderMain}>
                  {withBack && <PageShellBaseBackButton onClick={onBackClick} />}
                  <div className={classes.pageHeaderText}>
                    {title && <PageShellBaseTitle className={classes.pageTitle}>{title}</PageShellBaseTitle>}
                    {activeSubtitle && <p className={classes.pageSubtitle}>{activeSubtitle}</p>}
                  </div>
                </div>
                {(hasActions || headerPropsWithoutBack.rightSection) && (
                  <div className={classes.pageHeaderActions}>{rightSection}</div>
                )}
              </div>

              {activeSecondaryNav && <div className={classes.pageSecondaryNav}>{activeSecondaryNav}</div>}
            </header>

            {children}
          </div>

          {!stickyFooter && footer && <div className={classes.footer}>{footer}</div>}
        </PageShellBaseBody>

        {stickyFooter && footer && <div className={classes.stickyFooter}>{footer}</div>}
      </PageShellBaseRoot>
    )
  }

  /* ─────────── FLOATING (ngrok): header lives inside the card, left-aligned ─────────── */
  if (variant === 'floating') {
    const headerLabel =
      activeBreadcrumbs != null && activeBreadcrumbs !== false ? (
        <div className={classes.floatingBreadcrumbs}>{activeBreadcrumbs}</div>
      ) : title ? (
        <span className={classes.floatingHeaderTitle}>{title}</span>
      ) : null

    return (
      <PageShellBaseRoot
        {...wrapperProps}
        data-variant="floating"
        className={clsx(classes.shell, classes.shellFloating, wrapperProps?.className)}
        style={{ ...wrapperProps?.style, ...cssVars } as CSSWithVars}
      >
        <PageShellBaseHeader
          {...headerPropsWithoutBack}
          sticky
          className={clsx(classes.floatingHeader, headerPropsWithoutBack.className)}
          leftSection={
            headerPropsWithoutBack.leftSection ?? (
              <div className={classes.floatingHeaderLeft}>
                <SidebarToggle />
                {withBack && <PageShellBaseBackButton onClick={onBackClick} />}
              </div>
            )
          }
          rightSection={
            hasActions || headerPropsWithoutBack.rightSection ? (
              <div className={classes.floatingHeaderRight}>{rightSection}</div>
            ) : undefined
          }
        >
          {headerLabel}
        </PageShellBaseHeader>

        {activeSecondaryNav && <div className={classes.floatingSecondaryNav}>{activeSecondaryNav}</div>}

        <PageShellBaseBody {...bodyProps} ref={bodyRef} className={clsx(classes.body, bodyProps?.className)}>
          <div className={classes.content}>{children}</div>
          {!stickyFooter && footer && <div className={classes.footer}>{footer}</div>}
        </PageShellBaseBody>

        {stickyFooter && footer && <div className={classes.stickyFooter}>{footer}</div>}
      </PageShellBaseRoot>
    )
  }

  /* ─────────── DEFAULT: unchanged (sticky header bar) ─────────── */
  return (
    <PageShellBaseRoot
      {...wrapperProps}
      className={clsx(classes.shell, wrapperProps?.className)}
      style={{ ...wrapperProps?.style, ...cssVars } as CSSWithVars}
    >
      <PageShellBaseHeader
        {...headerPropsWithoutBack}
        sticky
        className={clsx(classes.header, scrolled && classes.headerScrolled, headerPropsWithoutBack.className)}
        leftSection={
          headerPropsWithoutBack.leftSection ?? (
            <Group wrap="nowrap" gap={0}>
              <ExpandNavbarButtonPlaceholder />
              {withBack && <PageShellBaseBackButton onClick={onBackClick} />}
            </Group>
          )
        }
        rightSection={rightSection}
      >
        <div className={classes.headerContent}>
          {activeBreadcrumbs && <div className={classes.breadcrumbs}>{activeBreadcrumbs}</div>}
          {title && <PageShellBaseTitle className={classes.title}>{title}</PageShellBaseTitle>}
          {activeSubtitle && <p className={classes.subtitle}>{activeSubtitle}</p>}
          {activeSecondaryNav && <div className={classes.secondaryNav}>{activeSecondaryNav}</div>}
        </div>
      </PageShellBaseHeader>

      <PageShellBaseBody {...bodyProps} ref={bodyRef} className={clsx(classes.body, bodyProps?.className)}>
        <div className={classes.content}>{children}</div>
        {!stickyFooter && footer && <div className={classes.footer}>{footer}</div>}
      </PageShellBaseBody>

      {stickyFooter && footer && <div className={classes.stickyFooter}>{footer}</div>}
    </PageShellBaseRoot>
  )
}
