import React from 'react'
import styles from './container.module.scss'
import cn from 'classnames'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  fullWidth?: boolean
}

export default function Container({ children, className, fullWidth }: ContainerProps) {
  return (
    <div className={cn(styles.container, className, { [styles.fullWidth]: fullWidth })}>
      {children}
    </div>
  )
}
