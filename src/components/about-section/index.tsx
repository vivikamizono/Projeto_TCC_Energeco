import React from 'react'
import { useSpring, animated } from '@react-spring/web'
import styles from './about-section.module.scss'
import Typography from 'components/typography'
import Container from 'components/container'
import Image from 'components/image'
import AnimatedCounter from 'components/animated-counter'

interface AboutSectionProps {
  className?: string
}

export default function AboutSection({ className }: AboutSectionProps) {
  const [ref, setRef] = React.useState<HTMLElement | null>(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    if (!ref) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(ref)

    return () => observer.disconnect()
  }, [ref])

  const fadeInLeft = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateX(0px)' : 'translateX(-50px)',
    delay: 200,
  })

  const fadeInRight = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateX(0px)' : 'translateX(50px)',
    delay: 400,
  })

  const scaleIn = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(0.9)',
    delay: 600,
  })

  return (
    <section ref={setRef} className={`${styles.aboutSection} ${className || ''}`}>
      <Container>
        <div className={styles.content}>
          <animated.div style={fadeInLeft} className={styles.textContent}>
            <Typography variant="overline" color="yellow">
              Sobre Nós
            </Typography>
            <Typography variant="h2" color="white" className={styles.title}>
              Liderando a revolução da energia sustentável
            </Typography>
            <Typography variant="body1" color="gray" className={styles.description}>
              Há mais de uma década, nossa empresa tem sido pioneira em soluções de energia renovável, 
              transformando a forma como residências e empresas consomem energia. Com uma equipe altamente 
              qualificada e tecnologia de ponta, oferecemos sistemas completos que garantem economia, 
              sustentabilidade e independência energética.
            </Typography>
            <Typography variant="body1" color="gray" className={styles.description}>
              Nosso compromisso vai além da instalação. Oferecemos suporte completo, desde o projeto 
              inicial até a manutenção pós-instalação, garantindo que nossos clientes tenham a melhor 
              experiência e máximo retorno do investimento.
            </Typography>
          </animated.div>

          <animated.div style={fadeInRight} className={styles.imageWrapper}>
            <Image 
              src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop"
              alt="Equipe de energia solar"
              className={styles.aboutImage}
            />
          </animated.div>
        </div>

        <animated.div style={scaleIn} className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <AnimatedCounter endValue="15+" duration={2000} delay={800} className={styles.statValue}>
                {(value) => <Typography variant="h3" color="white">{value}</Typography>}
              </AnimatedCounter>
              <Typography variant="body2" color="yellow">Anos de experiência</Typography>
            </div>
            <div className={styles.stat}>
              <AnimatedCounter endValue="500+" duration={2500} delay={1000} className={styles.statValue}>
                {(value) => <Typography variant="h3" color="white">{value}</Typography>}
              </AnimatedCounter>
              <Typography variant="body2" color="yellow">Projetos concluídos</Typography>
            </div>
            <div className={styles.stat}>
              <AnimatedCounter endValue="98%" duration={2200} delay={1200} className={styles.statValue}>
                {(value) => <Typography variant="h3" color="white">{value}</Typography>}
              </AnimatedCounter>
              <Typography variant="body2" color="yellow">Satisfação dos clientes</Typography>
            </div>
            <div className={styles.stat}>
              <AnimatedCounter endValue="50+" duration={1800} delay={1400} className={styles.statValue}>
                {(value) => <Typography variant="h3" color="white">{value}</Typography>}
              </AnimatedCounter>
              <Typography variant="body2" color="yellow">Cidades atendidas</Typography>
            </div>
          </div>
        </animated.div>
      </Container>
    </section>
  )
} 