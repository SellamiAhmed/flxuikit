import { Box as MantineBox } from '@mantine/core'
import * as React from 'react'
import { forwardRef } from 'react'
const IconOpenPanelLeft = (props, ref) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
      width="1em"
      height="1em"
      ref={ref}
      {...props}
    >
      <path
        d="M1.5 1.5h13a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z"
        strokeWidth="inherit"
        stroke="currentColor"
      />
      <path d="M5 1.5v13" strokeWidth="inherit" stroke="currentColor" />
    </svg>
  )
}
const ForwardRef = forwardRef(IconOpenPanelLeft)
const OpenPanelLeft = forwardRef((props, ref) => {
  if (typeof props.size === 'number') {
    const { size, ...rest } = props
    props = {
      ...rest,
      w: size,
      h: size
    }
  }
  return (
    <MantineBox
      ref={ref}
      {...props}
      component={ForwardRef}
      className={['tiui-icon', 'OpenPanelLeft', props.className].join(' ')}
    />
  )
})
OpenPanelLeft.displayName = 'IconOpenPanelLeft'
export default OpenPanelLeft
