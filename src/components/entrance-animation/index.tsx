import React, { useRef, useEffect, useState } from 'react'
import styles from './entrance-animation.module.scss'
import cn from 'classnames'

export type AnimationType = 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'zoomIn' | 'bounce'

interface EntranceAnimationProps {
  children: React.ReactNode
  animation?: AnimationType
  duration?: number
  delay?: number
  className?: string
  triggerOnScroll?: boolean
  repeatOnScroll?: boolean
  threshold?: number
}

export default function EntranceAnimation({ 
  children, 
  animation = 'fadeIn', 
  duration = 0.6, 
  delay = 0,
  className,
  triggerOnScroll = true,
  repeatOnScroll = false,
  threshold = 0.1
}: EntranceAnimationProps) {
  
  const elementRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(!triggerOnScroll)
  const [shouldAnimate, setShouldAnimate] = useState(!triggerOnScroll)
  const [hasAnimatedOnce, setHasAnimatedOnce] = useState(false)

  useEffect(() => {
    if (!triggerOnScroll) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
        
        if (entry.isIntersecting) {
          if (repeatOnScroll) {
            setShouldAnimate(true)
          } else if (!hasAnimatedOnce) {
            setShouldAnimate(true)
            setHasAnimatedOnce(true)
          }
        } else if (repeatOnScroll) {
          setShouldAnimate(false)
        }
      },
      { threshold }
    )

    const currentElement = elementRef.current
    if (currentElement) {
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [triggerOnScroll, repeatOnScroll, threshold, hasAnimatedOnce])

  const animationStyle = {
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`
  }

  return (
    <div 
      ref={elementRef}
      className={cn(
        styles.entranceAnimation, 
        shouldAnimate && styles[animation],
        !shouldAnimate && triggerOnScroll && styles.hidden,
        className
      )}
      style={animationStyle}
    >
      {children}
    </div>
  )
} 