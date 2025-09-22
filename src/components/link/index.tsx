import React from 'react'
import styles from './link.module.scss'
import cn from 'classnames'
import { NavLink, useLocation } from 'react-router-dom'

interface LinkProps {
  children: React.ReactNode
  to: string
  className?: string
}

export default function Link({children, to, className}: LinkProps) {
  const {pathname, hash} = useLocation()

  const completePath = `${pathname}${hash}`

  console.log(completePath, to)

  return (
    <NavLink 
      to={to} 
      className={cn(styles.link, className)}
      data-current={completePath === to ? 'active' : undefined}
    >
      {children}
    </NavLink>
  )
}
