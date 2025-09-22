import React, { useState, useEffect, useRef } from 'react'
import { useSpring, animated } from '@react-spring/web'

interface AnimatedCounterProps {
  endValue: string
  duration?: number
  delay?: number
  children?: (value: string) => React.ReactElement
  className?: string
}

export default function AnimatedCounter({ 
  endValue, 
  duration = 2000, 
  delay = 0,
  children,
  className 
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState('0')
  const [hasAnimated, setHasAnimated] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  const extractNumber = (value: string) => {
    const match = value.match(/(\d+)(.*)/)
    if (match) {
      return {
        number: parseInt(match[1]),
        suffix: match[2]
      }
    }
    return { number: 0, suffix: '' }
  }

  const { number: endNumber, suffix } = extractNumber(endValue)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true)
          setHasAnimated(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [hasAnimated])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (startTime === null) {
        startTime = currentTime + delay
      }

      if (currentTime >= startTime) {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        const easedProgress = 1 - Math.pow(1 - progress, 3)
        const currentNumber = Math.floor(easedProgress * endNumber)
        
        setDisplayValue(`${currentNumber}${suffix}`)

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        }
      } else {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isVisible, endNumber, suffix, duration, delay])

  return (
    <div ref={ref} className={className}>
      {children ? (
        children(displayValue)
      ) : (
        <span>{displayValue}</span>
      )}
    </div>
  )
} 