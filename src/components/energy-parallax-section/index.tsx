import React, { useRef, useEffect, useState } from 'react'
import { useSpring, animated } from '@react-spring/web'
import styles from './energy-parallax-section.module.scss'
import Typography from 'components/typography'
import Container from 'components/container'
import AnimatedCounter from 'components/animated-counter'

interface EnergyParallaxData {
  hero: {
    overline: string
    title: string
    subtitle: string
  }
  stats: Array<{
    id: number
    value: string
    label: string
    duration: number
    delay: number
  }>
  services: Array<{
    id: number
    title: string
    description: string
    image?: string
    alt?: string
    icon?: string
  }>
  cta: {
    title: string
    subtitle: string
  }
  background: {
    elements: Array<{
      icon: string
      id: number
    }>
  }
}

interface EnergyParallaxSectionProps {
  className?: string
}

export default function EnergyParallaxSection({ className }: EnergyParallaxSectionProps) {
  const [data, setData] = useState<EnergyParallaxData | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  
  const [backgroundSpring, setBackgroundSpring] = useSpring(() => ({
    transform: 'translateY(0px)',
  }))

  const [contentSpring, setContentSpring] = useSpring(() => ({
    transform: 'translateY(0px)',
  }))

  useEffect(() => {
    fetch('/data/energy-parallax.json')
      .then(response => response.json())
      .then((jsonData: EnergyParallaxData) => setData(jsonData))
      .catch(error => console.error('Erro ao carregar dados da seção parallax:', error))
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const scrollY = window.scrollY
      const elementTop = sectionRef.current.offsetTop
      const progress = (scrollY - elementTop + window.innerHeight) / (rect.height + window.innerHeight)
      
      if (progress >= 0 && progress <= 1) {
        setBackgroundSpring({
          transform: `translateY(${progress * -200}px)`,
        })

        setContentSpring({
          transform: `translateY(${progress * -100}px)`,
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [setBackgroundSpring, setContentSpring])

  if (!data) {
    return (
      <div className={styles.parallaxSection}>
        <Container>
          <div className={styles.contentLayer}>
            <div className={styles.heroContent}>
              <Typography variant="body1" color="gray" align="center">
                Carregando...
              </Typography>
            </div>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div ref={sectionRef} className={styles.parallaxSection}>
      
      <animated.div style={backgroundSpring} className={styles.backgroundLayer}>
        {data.background.elements.map((element) => (
          <div key={element.id} className={styles[`bgElement${element.id}`]}>
            {element.icon}
          </div>
        ))}
      </animated.div>

      <Container>
        <animated.div style={contentSpring} className={styles.contentLayer}>
          
          <div className={styles.heroContent}>
            <Typography variant="overline" color="yellow" align="center">
              {data.hero.overline}
            </Typography>
            <Typography variant="h1" color="white" align="center" className={styles.mainTitle}>
              {data.hero.title}
            </Typography>
            <Typography variant="body1" color="gray" align="center" className={styles.subtitle}>
              {data.hero.subtitle}
            </Typography>
          </div>

          <div className={styles.statsGrid}>
            {data.stats.map((stat) => (
              <div key={stat.id} className={styles.statItem}>
                <AnimatedCounter 
                  endValue={stat.value} 
                  duration={stat.duration} 
                  delay={stat.delay}
                >
                  {(value) => <Typography variant="h2" color="yellow">{value}</Typography>}
                </AnimatedCounter>
                <Typography variant="body2" color="gray">{stat.label}</Typography>
              </div>
            ))}
          </div>

          <div className={styles.servicesContent}>
            {data.services.map((service) => (
              <div key={service.id} className={styles.serviceBlock}>
                <div className={styles.serviceText}>
                  <Typography variant="h3" color="white">{service.title}</Typography>
                  <Typography variant="body1" color="gray">
                    {service.description}
                  </Typography>
                </div>
                {service.image ? (
                  <div className={styles.serviceImage}>
                    <img src={service.image} alt={service.alt} />
                  </div>
                ) : (
                  <div className={styles.serviceIcon}>
                    <div className={styles.iconWrapper}>{service.icon}</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className={styles.ctaSection}>
            <Typography variant="h2" color="yellow" align="center">
              {data.cta.title}
            </Typography>
            <Typography variant="body1" color="gray" align="center">
              {data.cta.subtitle}
            </Typography>
          </div>

        </animated.div>
      </Container>
    </div>
  )
} 