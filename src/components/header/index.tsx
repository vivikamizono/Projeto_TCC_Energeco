import React from 'react'
import styles from './header.module.scss'
import Image from 'components/image'
import Container from 'components/container'
import Link from 'components/link'
import Menu from './menu'
import EntranceAnimation from 'components/entrance-animation'

export default function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Menu />
        <Link to="/">
          <EntranceAnimation animation="slideUp" delay={0}>
            <Image
              src='/assets/images/logo.png' 
              alt="logo"
              className={styles.logo}
            />
          </EntranceAnimation>
        </Link>
      </Container>
    </header>
  )
}
