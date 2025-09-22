import React from 'react'
import styles from './partners-section.module.scss'
import cn from 'classnames'
import Container from 'components/container'
import Typography from 'components/typography'
import PartnersCarousel from 'components/partners-carousel'
import EntranceAnimation from 'components/entrance-animation'

interface PartnersSectionProps {
  className?: string
}

export default function PartnersSection({ className }: PartnersSectionProps) {
  return (
    <section className={cn(styles.partnersSection, className)}>
      <Container fullWidth>
        <div className={styles.content}>
          <EntranceAnimation animation="fadeIn">
            <div className={styles.header}>
              <Typography variant="overline" color="yellow" align="center">
                Nossos Parceiros
              </Typography>
              <Typography variant="h2" color="white" align="center">
                Empresas que confiam em nós
              </Typography>
              <Typography variant="body1" color="gray" align="center">
                Trabalhamos com as melhores empresas do mercado para oferecer soluções completas em energia
              </Typography>
            </div>
          </EntranceAnimation>

          <PartnersCarousel partners={[]} />
        </div>
      </Container>
    </section>
  )
} 