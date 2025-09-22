import React from 'react'
import styles from './footer.module.scss'
import Container from 'components/container'
import Typography from 'components/typography'
import Image from 'components/image'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.content}>
          <div className={styles.main}>
            <div className={styles.brand}>
              <Image 
                src="/assets/images/Logo.png"
                alt="Logo"
                className={styles.logo}
              />
              <Typography variant="body2" color="gray" className={styles.description}>
                Transformando energia em soluções sustentáveis para um futuro mais limpo e econômico.
              </Typography>
            </div>

            <div className={styles.links}>
              <div className={styles.linkGroup}>
                <Typography variant="h6" color="white" className={styles.linkTitle}>
                  Empresa
                </Typography>
                <ul className={styles.linkList}>
                  <li><Typography variant="body2" color="gray">Sobre nós</Typography></li>
                  <li><Typography variant="body2" color="gray">Nossa equipe</Typography></li>
                  <li><Typography variant="body2" color="gray">Carreiras</Typography></li>
                  <li><Typography variant="body2" color="gray">Contato</Typography></li>
                </ul>
              </div>

              <div className={styles.linkGroup}>
                <Typography variant="h6" color="white" className={styles.linkTitle}>
                  Serviços
                </Typography>
                <ul className={styles.linkList}>
                  <li><Typography variant="body2" color="gray">Energia Solar</Typography></li>
                  <li><Typography variant="body2" color="gray">Energia Eólica</Typography></li>
                  <li><Typography variant="body2" color="gray">Armazenamento</Typography></li>
                  <li><Typography variant="body2" color="gray">Smart Grid</Typography></li>
                </ul>
              </div>

              <div className={styles.linkGroup}>
                <Typography variant="h6" color="white" className={styles.linkTitle}>
                  Suporte
                </Typography>
                <ul className={styles.linkList}>
                  <li><Typography variant="body2" color="gray">Central de ajuda</Typography></li>
                  <li><Typography variant="body2" color="gray">FAQ</Typography></li>
                  <li><Typography variant="body2" color="gray">Documentação</Typography></li>
                  <li><Typography variant="body2" color="gray">Garantia</Typography></li>
                </ul>
              </div>

              <div className={styles.linkGroup}>
                <Typography variant="h6" color="white" className={styles.linkTitle}>
                  Contato
                </Typography>
                <div className={styles.contactInfo}>
                  <Typography variant="body2" color="gray">
                    📧 contato@energeco.com.br
                  </Typography>
                  <Typography variant="body2" color="gray">
                    📱 (11) 99999-9999
                  </Typography>
                  <Typography variant="body2" color="gray">
                    📍 São Paulo, SP
                  </Typography>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.bottom}>
            <Typography variant="body2" color="gray">
              © 2024 EnerGeco. Todos os direitos reservados.
            </Typography>
            <div className={styles.social}>
              <Typography variant="body2" color="gray">
                Siga-nos nas redes sociais
              </Typography>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
} 