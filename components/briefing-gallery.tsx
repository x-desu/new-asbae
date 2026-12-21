"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import styles from "./product-briefing.module.css"

const photos = [
  {
    src: "/images/vidhayak-connect-launch.jpg",
    caption: "Brochure unveiling",
    alt: "Shri Sunil Sharma and the ASBAE team holding Vidhayak Connect brochures",
  },
  {
    src: "/images/vidhayak-connect-briefing.jpg",
    caption: "Product briefing",
    alt: "The ASBAE team discussing Vidhayak Connect with Shri Sunil Sharma",
  },
]

export default function BriefingGallery() {
  const gallery = useRef<HTMLDivElement>(null)
  const touchStart = useRef(0)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPlaying(!motion.matches)
    sync()
    motion.addEventListener("change", sync)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .4), { threshold: .4 })
    observer.observe(gallery.current!)
    return () => {
      motion.removeEventListener("change", sync)
      observer.disconnect()
    }
  }, [])

  const rotating = playing && visible && !hovered
  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % photos.length), 6000)
    return () => window.clearInterval(timer)
  }, [rotating])

  function move(step: number) {
    setPlaying(false)
    setIndex(i => (i + step + photos.length) % photos.length)
  }

  return (
    <div ref={gallery} className={styles.photo} role="region" aria-roledescription="carousel" aria-label="Launch photographs"
      onKeyDown={event => {
        if (event.key === "ArrowRight") move(1)
        if (event.key === "ArrowLeft") move(-1)
      }}>
      <div className={styles.frame}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={event => { touchStart.current = event.touches[0].clientX }}
        onTouchEnd={event => {
          const distance = touchStart.current - event.changedTouches[0].clientX
          if (Math.abs(distance) > 50) move(Math.sign(distance))
        }}>
        {photos.map((photo, i) => (
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill draggable={false}
            aria-hidden={i !== index} sizes="(max-width: 760px) 100vw, (max-width: 1220px) 52vw, 620px" />
        ))}
      </div>
      <div className={styles.controls}>
        <small>0{index + 1} / 0{photos.length}</small>
        <span aria-live={rotating ? "off" : "polite"}>{photos[index].caption}</span>
        <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15}/> : <Play size={15}/>}
        </button>
        <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeft size={17}/></button>
        <button type="button" aria-label="Next photograph" onClick={() => move(1)}><ArrowRight size={17}/></button>
      </div>
    </div>
  )
}
