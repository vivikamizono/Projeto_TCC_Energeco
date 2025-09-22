import React from 'react'
import styles from './services-section.module.scss'
import cn from 'classnames'
import Container from 'components/container'
import Typography from 'components/typography'
import EntranceAnimation from 'components/entrance-animation'

const services = [
  {
    id: 1,
    title: 'Energia Solar',
    description: 'Sistemas fotovoltaicos completos para residências e empresas',
    icon: '☀️',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    title: 'Energia Eólica',
    description: 'Instalação de turbinas eólicas para geração limpa',
    icon: '💨',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    title: 'Baterias & Armazenamento',
    description: 'Sistemas de armazenamento de energia sustentável',
    icon: '🔋',
    image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    title: 'Smart Grid',
    description: 'Redes inteligentes de distribuição de energia',
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=400&h=300&fit=crop'
  }
]

interface ServicesSectionProps {
  className?: string
}

export default function ServicesSection({ className }: ServicesSectionProps) {
  return (
    <section className={cn(styles.servicesSection, className)}>
      <Container>
        <div className={styles.content}>
          <EntranceAnimation animation="fadeIn">
            <div className={styles.header}>
              <Typography variant="overline" color="yellow" align="center">
                O que podemos criar
              </Typography>
              <Typography variant="h2" color="white" align="center">
                Soluções completas em energia renovável
              </Typography>
              <Typography variant="body1" color="gray" align="center">
                Desenvolvemos projetos personalizados para cada necessidade energética
              </Typography>
            </div>
          </EntranceAnimation>

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <EntranceAnimation key={service.id} animation="slideUp" delay={index * 0.2}>
                <div className={styles.serviceCard}>
                  <div className={styles.cardImage}>
                    <img src={service.image} alt={service.title} />
                    <div className={styles.cardOverlay}>
                      <span className={styles.icon}>{service.icon}</span>
                    </div>
                  </div>
                  <div className={styles.cardContent}>
                    <Typography variant="h4" color="white" className={styles.cardTitle}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="gray" className={styles.cardDescription}>
                      {service.description}
                    </Typography>
                  </div>
                </div>
              </EntranceAnimation>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
} 