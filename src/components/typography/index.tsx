import React from 'react'
import styles from './typography.module.scss'
import cn from 'classnames'

export type TypographyVariant = 
  | 'h1' 
  | 'h2' 
  | 'h3' 
  | 'h4' 
  | 'h5' 
  | 'h6' 
  | 'body1' 
  | 'body2' 
  | 'caption' 
  | 'overline'

export type TypographyAlign = 'left' | 'center' | 'right'

interface TypographyProps {
  children: React.ReactNode
  variant?: TypographyVariant
  align?: TypographyAlign
  color?: 'primary' | 'secondary' | 'gray' | 'yellow' | 'white'
  className?: string
  as?: React.ElementType
}

export default function Typography({
  children,
  variant = 'body1',
  align = 'left',
  color = 'white',
  className,
  as
}: TypographyProps) {
  
  const getDefaultTag = (): React.ElementType => {
    switch (variant) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        return variant
      case 'body1':
      case 'body2':
        return 'p'
      case 'caption':
      case 'overline':
        return 'span'
      default:
        return 'p'
    }
  }

  const Component = as || getDefaultTag()

  return (
    <Component
      className={cn(
        styles.typography,
        styles[variant],
        styles[`align-${align}`],
        styles[`color-${color}`],
        className
      )}
    >
      {children}
    </Component>
  )
} 