import React, { useState, useEffect, useRef } from 'react'
import styles from './faq-section.module.scss'
import Typography from 'components/typography'
import Container from 'components/container'
import EntranceAnimation from 'components/entrance-animation'
import cn from 'classnames'

interface FaqItem {
  id: number
  question: string
  answer: string
}

interface FaqSectionProps {
  className?: string
}

export default function FaqSection({ className }: FaqSectionProps) {
  const [faqData, setFaqData] = useState<FaqItem[]>([])
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())
  const answerRefs = useRef<{ [key: number]: HTMLDivElement | null }>({})

  useEffect(() => {
    fetch('/data/faq.json')
      .then(response => response.json())
      .then((data: FaqItem[]) => setFaqData(data))
      .catch(error => console.error('Erro ao carregar FAQ:', error))
  }, [])

  const toggleItem = (id: number) => {
    const newOpenItems = new Set(openItems)
    const answerElement = answerRefs.current[id]
    const wrapperElement = answerElement?.parentElement

    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
      if (wrapperElement) {
        wrapperElement.style.height = '0px'
      }
    } else {
      newOpenItems.add(id)
      if (wrapperElement && answerElement) {
        const height = answerElement.scrollHeight
        wrapperElement.style.height = `${height}px`
      }
    }
    
    setOpenItems(newOpenItems)
  }

  useEffect(() => {
    openItems.forEach(id => {
      const answerElement = answerRefs.current[id]
      const wrapperElement = answerElement?.parentElement
      
      if (wrapperElement && answerElement) {
        const height = answerElement.scrollHeight
        wrapperElement.style.height = `${height}px`
      }
    })
  }, [faqData, openItems])

  return (
    <section className={cn(styles.faqSection, className)}>
      <Container>
        <div className={styles.content}>
          <div className={styles.header}>
            <EntranceAnimation animation="slideUp" delay={0.1}>
              <Typography variant="overline" color="yellow" align="center">
                Perguntas Frequentes
              </Typography>
            </EntranceAnimation>
            <EntranceAnimation animation="slideUp" delay={0.2}>
              <Typography variant="h2" color="white" align="center">
                Tire suas dúvidas sobre energia solar
              </Typography>
            </EntranceAnimation>
            <EntranceAnimation animation="slideUp" delay={0.3}>
              <Typography variant="body1" color="gray" align="center">
                Encontre respostas para as principais questões sobre nossos serviços
              </Typography>
            </EntranceAnimation>
          </div>

          <div className={styles.faqList}>
            {faqData.map((item, index) => (
              <EntranceAnimation
                key={item.id}
                animation="slideUp"
                delay={0.4 + index * 0.1}
              >
                <div className={styles.faqItem}>
                  <button
                    className={cn(styles.faqQuestion, {
                      [styles.active]: openItems.has(item.id)
                    })}
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={openItems.has(item.id)}
                  >
                    <Typography variant="body1" color="white">
                      {item.question}
                    </Typography>
                    <span
                      className={cn(styles.icon, {
                        [styles.rotated]: openItems.has(item.id)
                      })}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={cn(styles.faqAnswerWrapper, {
                      [styles.open]: openItems.has(item.id)
                    })}
                  >
                    <div 
                      ref={el => { answerRefs.current[item.id] = el }}
                      className={styles.faqAnswer}
                    >
                      <Typography variant="body1" color="white">
                        {item.answer}
                      </Typography>
                    </div>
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