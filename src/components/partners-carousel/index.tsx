import React, { useState, useEffect } from 'react'
import styles from './partners-carousel.module.scss'
import cn from 'classnames'
import Image from 'components/image'
import EntranceAnimation from 'components/entrance-animation'

interface Partner {
  id: string
  name: string
  logo: string
}

interface PartnersCarouselProps {
  partners: Partner[]
  className?: string
}

export default function PartnersCarousel({
  partners,
  className
}: PartnersCarouselProps) {
  
  const [partnersData, setPartnersData] = useState<Partner[]>([])

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await fetch('/data/partners.json')
        const data = await response.json()
        setPartnersData(data)
      } catch (error) {
        console.error('Erro ao carregar parceiros:', error)
        setPartnersData(partners)
      }
    }

    fetchPartners()
  }, [partners])

  const duplicatedPartners = [...partnersData, ...partnersData, ...partnersData]

  return (
    <div className={cn(styles.partnersCarousel, className)}>
      <div className={styles.carousel}>
        <div className={styles.track}>
          {duplicatedPartners.map((partner, index) => (
            <EntranceAnimation animation="slideUp">
              <div key={`${partner.id}-${index}`} className={styles.slide}>
                <div className={styles.partnerCard}>
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    className={styles.logo}
                  />
                </div>
              </div>
            </EntranceAnimation>
          ))}
        </div>
      </div>
    </div>
  )
} 