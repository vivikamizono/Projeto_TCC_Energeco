import LightBall from 'components/light-ball'
import TextImage from 'components/text-image'
import EntranceAnimation from 'components/entrance-animation'
import VideoBackground from 'components/video-background'
import Button from 'components/button'
import Typography from 'components/typography'
import PartnersSection from 'components/partners-section'
import AboutSection from 'components/about-section'
import ServicesSection from 'components/services-section'
import EnergyParallaxSection from 'components/energy-parallax-section'
import FaqSection from 'components/faq-section'
import QuoteSection from 'components/quote-section'
import Footer from 'components/footer'
import React from 'react'

export default function Home() {
  return (
    <main>
      <EntranceAnimation animation="fadeIn" repeatOnScroll>
        <LightBall />
      </EntranceAnimation>
      
      <VideoBackground 
        videoSources={[
          "/assets/videos/background_video_home_3.mp4",
          "/assets/videos/background_video_home_4.mp4",
          "/assets/videos/background_video_home_6.mp4",
        ]}
        overlayOpacity={0.9}
      >
        <TextImage 
          image="/assets/images/lighting.svg"
          imageAnimation={true}
          reversed={true}
        >
          <EntranceAnimation animation="slideUp" delay={0.3}>
            <Typography variant="overline" color="gray">
              Lorem ipsum
            </Typography>
          </EntranceAnimation>
          <EntranceAnimation animation="slideUp" delay={0.4}>
            <Typography variant="h2" color="white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </Typography>
          </EntranceAnimation>
          <EntranceAnimation animation="slideUp" delay={0.5}>
            <Typography variant="body1" color="white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Typography>
          </EntranceAnimation>
          <EntranceAnimation animation="slideUp" delay={0.6}>
            <Button variant="primary" size="large">
              Saiba Mais
            </Button>
          </EntranceAnimation>
        </TextImage>
      </VideoBackground>

      <AboutSection />
      
      <EnergyParallaxSection />
      
      <PartnersSection />
      
      <FaqSection />
      
      <QuoteSection />
      
      <Footer />
    </main>
  )
}
