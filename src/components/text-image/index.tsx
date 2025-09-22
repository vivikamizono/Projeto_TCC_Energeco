import React from 'react'
import styles from './text-image.module.scss'
import Image from 'components/image'
import Container from 'components/container';
import EntranceAnimation from 'components/entrance-animation';
import FollowMouseImage from 'components/follow-mouse-image';
import cn from 'classnames';

interface TextImageProps {
  children: React.ReactNode;
  image: string;
  imageAnimation?: boolean;
  reversed?: boolean;
}

export default function TextImage({ children, image, imageAnimation = false, reversed = false }: TextImageProps) {
  return (
    <Container className={cn(styles.textImage, { [styles.reversed]: reversed })}>
      <div className={styles.text}>
        {children}
      </div>
      <EntranceAnimation animation="slideUp" delay={0.3} className={styles.image}>
        {imageAnimation ? (
          <FollowMouseImage 
            src={image}
            alt="Lighting"
            intensity={0.4}
            maxRotation={20}
            className={styles.image}
          />
        ) : (
          <Image src={image} alt="Text Image" className={styles.image} />
        )}
      </EntranceAnimation>
    </Container>
  )
}
