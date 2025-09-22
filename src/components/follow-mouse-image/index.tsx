import React, { useRef, useEffect, useState } from 'react'
import styles from './follow-mouse-image.module.scss'
import cn from 'classnames'

interface FollowMouseImageProps {
  src: string
  alt: string
  className?: string
  intensity?: number
  maxRotation?: number
}

export default function FollowMouseImage({
  src,
  alt,
  className,
  intensity = 0.3,
  maxRotation = 15
}: FollowMouseImageProps) {
  
  const imageRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    const currentElement = imageRef.current
    if (currentElement) {
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const handleMouseMove = (e: MouseEvent) => {
      const element = imageRef.current
      if (!element) return

      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const deltaX = (e.clientX - centerX) / (rect.width / 2)
      const deltaY = (e.clientY - centerY) / (rect.height / 2)
      
      setMousePosition({
        x: Math.max(-1, Math.min(1, deltaX)),
        y: Math.max(-1, Math.min(1, deltaY))
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isVisible])

  const rotateX = mousePosition.y * maxRotation * intensity
  const rotateY = -mousePosition.x * maxRotation * intensity

  const transformStyle = isVisible ? {
    transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1, 1, 1)`
  } : {}

  return (
    <div 
      ref={imageRef}
      className={cn(styles.followMouseImage, className)}
      style={transformStyle}
    >
      <img 
        src={src} 
        alt={alt}
        className={styles.image}
        draggable={false}
      />
    </div>
  )
} 