import React, { useEffect, useState } from 'react'
import styles from './parallax-section.module.scss'
import cn from 'classnames'
import Container from 'components/container'
import Typography from 'components/typography'
import EntranceAnimation from 'components/entrance-animation'

interface ParallaxSectionProps {
  className?: string
}

export default function ParallaxSection({ className }: ParallaxSectionProps) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className={cn(styles.parallaxSection, className)}>
      <div 
        className={styles.backgroundLayer1}
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />
      <div 
        className={styles.backgroundLayer2}
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      <div 
        className={styles.backgroundLayer3}
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />

      <Container>
        <div className={styles.content}>
          <EntranceAnimation animation="fadeIn">
            <div className={styles.header}>
              <Typography variant="overline" color="yellow" align="center">
                Inovação Energética
              </Typography>
              <Typography variant="h2" color="white" align="center">
                O futuro da energia está aqui
              </Typography>
              <Typography variant="body1" color="gray" align="center">
                Descubra como nossas soluções revolucionárias estão transformando o cenário energético mundial
              </Typography>
            </div>
          </EntranceAnimation>

          <div className={styles.features}>
            <EntranceAnimation animation="slideUp" delay={0.2}>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>⚡</div>
                <Typography variant="h4" color="white">Eficiência Máxima</Typography>
                <Typography variant="body2" color="gray">
                  Tecnologia de ponta que garante 98% de aproveitamento energético
                </Typography>
              </div>
            </EntranceAnimation>

            <EntranceAnimation animation="slideUp" delay={0.4}>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>🌱</div>
                <Typography variant="h4" color="white">100% Sustentável</Typography>
                <Typography variant="body2" color="gray">
                  Zero emissão de carbono e energia completamente renovável
                </Typography>
              </div>
            </EntranceAnimation>

            <EntranceAnimation animation="slideUp" delay={0.6}>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>💡</div>
                <Typography variant="h4" color="white">Smart Technology</Typography>
                <Typography variant="body2" color="gray">
                  Inteligência artificial para otimização automática do consumo
                </Typography>
              </div>
            </EntranceAnimation>
          </div>
        </div>
      </Container>
    </section>
  )
} 