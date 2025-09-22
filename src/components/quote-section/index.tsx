import React from 'react'
import styles from './quote-section.module.scss'
import cn from 'classnames'
import Container from 'components/container'
import Typography from 'components/typography'
import Button from 'components/button'
import EntranceAnimation from 'components/entrance-animation'
import { useSpring, animated } from '@react-spring/web'
import { useInView } from '@react-spring/web'

interface QuoteSectionProps {
  className?: string
}

export default function QuoteSection({ className }: QuoteSectionProps) {
  const [ref, inView] = useInView()

  const floatingAnimation = useSpring({
    from: { transform: 'translateY(0px)' },
    to: { transform: 'translateY(-20px)' },
    config: { duration: 3000 },
    loop: { reverse: true }
  })

  const scaleAnimation = useSpring({
    from: { opacity: 0, transform: 'scale(0.8)' },
    to: {
      opacity: inView ? 1 : 0,
      transform: inView ? 'scale(1)' : 'scale(0.8)',
    },
    config: { tension: 200, friction: 25 },
    delay: 300
  })

  return (
    <section ref={ref} className={cn(styles.quoteSection, className)}>
      <div className={styles.backgroundElements}>
        <animated.div style={floatingAnimation} className={styles.floatingElement1}>⚡</animated.div>
        <animated.div style={floatingAnimation} className={styles.floatingElement2}>☀️</animated.div>
        <animated.div style={floatingAnimation} className={styles.floatingElement3}>🔋</animated.div>
      </div>
      
      <Container>
        <animated.div style={scaleAnimation} className={styles.content}>
          <div className={styles.card}>
            <EntranceAnimation animation="fadeIn">
              <div className={styles.header}>
                <Typography variant="overline" color="primary" align="center">
                  orçamento
                </Typography>
                <Typography variant="h2" color="primary" align="center" className={styles.title}>
                  Faça o seu Orçamento
                </Typography>
                <Typography variant="body1" color="gray" align="center">
                  Solicite um orçamento gratuito e descubra quanto você pode economizar com energia renovável
                </Typography>
              </div>
            </EntranceAnimation>

            <EntranceAnimation animation="slideUp" delay={0.3}>
              <div className={styles.benefits}>
                <div className={styles.benefit}>
                  <span className={styles.icon}>✓</span>
                  <Typography variant="body2" color="gray">Orçamento 100% gratuito</Typography>
                </div>
                <div className={styles.benefit}>
                  <span className={styles.icon}>✓</span>
                  <Typography variant="body2" color="gray">Visita técnica sem compromisso</Typography>
                </div>
                <div className={styles.benefit}>
                  <span className={styles.icon}>✓</span>
                  <Typography variant="body2" color="gray">Projeto personalizado</Typography>
                </div>
                <div className={styles.benefit}>
                  <span className={styles.icon}>✓</span>
                  <Typography variant="body2" color="gray">Projeto personalizado</Typography>
                </div>
              </div>
            </EntranceAnimation>

            <EntranceAnimation animation="slideUp" delay={0.6}>
              <div className={styles.actions}>
                <Button variant="primary" size="large" className={styles.primaryButton}>
                  Solicitar Orçamento Gratuito
                </Button>
              </div>
            </EntranceAnimation>
          </div>
        </animated.div>
      </Container>
    </section>
  )
} 