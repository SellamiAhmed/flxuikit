import { Box as MantineBox } from '@mantine/core'
import * as React from 'react'
import { forwardRef } from 'react'
const IconBell = (props, ref) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      width="1em"
      height="1em"
      ref={ref}
      {...props}
    >
      <path
        d="M4 6a4 4 0 0 1 8 0c0 2.8.6 4.200 1.500 5h-11c.9-.8 1.5-2.200 1.5-5Z"
        strokeWidth="inherit"
        stroke="currentColor"
      />
      <path d="M6.500 13.500a1.700 1.700 0 0 0 3 0" strokeWidth="inherit" stroke="currentColor" />
    </svg>
  )
}
const ForwardRef = forwardRef(IconBell)
const Bell = forwardRef((props, ref) => {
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
      className={['tiui-icon', 'Bell', props.className].join(' ')}
    />
  )
})
Bell.displayName = 'IconBell'
export default Bell
