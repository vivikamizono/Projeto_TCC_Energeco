import React, { useState, useRef, useEffect } from 'react'
import styles from './video-background.module.scss'
import cn from 'classnames'

interface VideoBackgroundProps {
  children: React.ReactNode
  videoSrc?: string
  videoSources?: string[]
  poster?: string
  overlay?: boolean
  overlayOpacity?: number
  className?: string
  muted?: boolean
  autoPlay?: boolean
  loop?: boolean
  transitionDuration?: number
}

export default function VideoBackground({
  children,
  videoSrc,
  videoSources,
  poster,
  overlay = true,
  overlayOpacity = 0.5,
  className,
  muted = true,
  autoPlay = true,
  loop = true,
  transitionDuration = 1000
}: VideoBackgroundProps) {
  
  const video1Ref = useRef<HTMLVideoElement>(null)
  const video2Ref = useRef<HTMLVideoElement>(null)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [activeVideo, setActiveVideo] = useState<1 | 2>(1)
  
  const videos = videoSources || (videoSrc ? [videoSrc] : [])
  const currentVideoSrc = videos[currentVideoIndex] || ''
  const nextVideoIndex = (currentVideoIndex + 1) % videos.length
  const nextVideoSrc = videos[nextVideoIndex] || ''

  const switchToNextVideo = () => {
    if (videos.length <= 1 || !loop) return

    const nextVideo = activeVideo === 1 ? video2Ref.current : video1Ref.current
    if (!nextVideo) return

    nextVideo.src = nextVideoSrc
    nextVideo.currentTime = 0
    nextVideo.load()
    
    nextVideo.play().then(() => {
      if (activeVideo === 1) {
        video1Ref.current!.style.opacity = '0'
        video2Ref.current!.style.opacity = '1'
      } else {
        video2Ref.current!.style.opacity = '0'
        video1Ref.current!.style.opacity = '1'
      }

      setTimeout(() => {
        setCurrentVideoIndex(nextVideoIndex)
        setActiveVideo(activeVideo === 1 ? 2 : 1)
        
        const oldVideo = activeVideo === 1 ? video1Ref.current : video2Ref.current
        if (oldVideo) {
          oldVideo.pause()
          oldVideo.style.opacity = '0'
        }
      }, transitionDuration)
    }).catch(() => {
      console.log('Erro ao reproduzir o próximo vídeo')
    })
  }

  useEffect(() => {
    const video1 = video1Ref.current
    if (!video1 || !currentVideoSrc) return

    video1.src = currentVideoSrc
    video1.load()
    
    if (autoPlay) {
      video1.play().catch(() => {
        console.log('Autoplay bloqueado pelo navegador')
      })
    }
  }, [currentVideoSrc, autoPlay])

  useEffect(() => {
    const activeVideoElement = activeVideo === 1 ? video1Ref.current : video2Ref.current
    if (!activeVideoElement || videos.length <= 1) return

    const handleVideoEnd = switchToNextVideo
    activeVideoElement.addEventListener('ended', handleVideoEnd)
    
    return () => {
      activeVideoElement.removeEventListener('ended', handleVideoEnd)
    }
  }, [activeVideo, videos.length, loop, nextVideoIndex, nextVideoSrc, transitionDuration])

  const transitionStyle = {
    transition: `opacity ${transitionDuration}ms ease-in-out`
  }

  if (videos.length === 0) {
    return (
      <div className={cn(styles.videoBackground, className)}>
        {overlay && (
          <div 
            className={styles.overlay}
            style={{ opacity: overlayOpacity }}
          />
        )}
        <div className={styles.content}>
          {children}
        </div>
      </div>
    )
  }
  
  return (
    <div className={cn(styles.videoBackground, className)}>
      <video 
        ref={video1Ref}
        className={styles.video}
        style={{
          ...transitionStyle,
          opacity: activeVideo === 1 ? 1 : 0,
          zIndex: activeVideo === 1 ? -2 : -3
        }}
        muted={muted}
        loop={videos.length === 1 ? loop : false}
        playsInline
        poster={poster}
      />
      
      {videos.length > 1 && (
        <video 
          ref={video2Ref}
          className={styles.video}
          style={{
            ...transitionStyle,
            opacity: activeVideo === 2 ? 1 : 0,
            zIndex: activeVideo === 2 ? -2 : -3
          }}
          muted={muted}
          playsInline
        />
      )}
      
      {overlay && (
        <div 
          className={styles.overlay}
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
} 