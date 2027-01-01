'use client'

import React, { useEffect, useRef, useState } from 'react'

const images = [
  "https://www.theimpetus.site/_next/image?url=%2Fiam%2Fiam1.jpg&w=1920&q=75",
  "https://www.theimpetus.site/_next/image?url=%2Fiam%2Fiam5.jpg&w=1920&q=75", // paste 2nd image link
  "https://www.theimpetus.site/_next/image?url=%2Fiam%2Fiam3.jpg&w=1920&q=75", // paste 3rd image link
  "https://www.theimpetus.site/_next/image?url=%2Fiam%2Fiam6.jpg&w=1920&q=75", // paste 4th image link
].filter(Boolean)

const Gallery = () => {
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  // auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % images.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  // expand on scroll
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      const p = Math.min(Math.max(1 - top / window.innerHeight, 0), 1)
      el.style.width = `${70 + 30 * p}%`
      el.style.borderRadius = `${16 * (1 - p)}px`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, true)
    return () => window.removeEventListener('scroll', onScroll, true)
  }, [])

  return (
    <div id='iam-img' ref={ref}>
      <div className='track' style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map(src => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
    </div>
  )
}

export default Gallery