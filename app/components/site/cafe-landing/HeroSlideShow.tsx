'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { CalendarDays, Clock, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { SlideData } from './cafe-landing-types'
import { MOZZA_LAYOUT, MOZZA_SURFACES, MOZZA_TYPOGRAPHY, MOZZA_CONTROLS } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'

interface HeroSlideshowProps {
  className?: string
}

const defaultSlides: SlideData[] = [
  { id: '1', image: '/images/gallery/cat-slideshow.png', alt: 'Adorable orange cat companion at Mozza Pet Cafe' },
  { id: '2', image: '/images/gallery/puddle-slideshow.png', alt: 'Poodle companion relaxing at Mozza Pet Cafe' },
  { id: '3', image: '/images/gallery/golden-retriever-slideshow.png', alt: 'Golden Retriever companion greeting guests' },
  { id: '4', image: '/images/gallery/shiba-inu-slideshow.png', alt: 'Shiba Inu companion resting comfortably' },
]

export const HeroSlideShow = ({ className = '' }: HeroSlideshowProps) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const { scrollTo } = useSmoothScroll()

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % defaultSlides.length)
  }, [])

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide, isPaused, prefersReducedMotion])

  const handleScrollToSchedule = () => {
    const el = document.getElementById('companion-schedule')
    if (el) scrollTo(el, { offset: -100, duration: 1.0 })
  }

  return (
    <section className={`relative w-full ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <ScrollReveal>
          <div className={`relative w-full overflow-hidden ${MOZZA_SURFACES.haloPanel}`}>
            <div className="flex flex-col md:flex-row min-h-[380px] md:min-h-[440px]">
              {/* Left Content */}
              <div className="flex-1 p-8 md:p-12 lg:p-14 flex flex-col justify-center bg-white">
                <button
                  type="button"
                  onClick={handleScrollToSchedule}
                  className={`inline-flex items-center gap-2 text-sm text-brand-purple font-switzer font-medium mb-6 w-fit px-4 py-2 rounded-full bg-purple-50 hover:bg-purple-100/80 ${MOZZA_CONTROLS.pressable}`}
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  Jump to Schedule
                </button>

                <h2 className={`${MOZZA_TYPOGRAPHY.pageTitle} text-brand-purple mb-4`}>
                  Today&apos;s Pet Companions
                </h2>

                <p className={`${MOZZA_TYPOGRAPHY.body} mb-6 max-w-md`}>
                  Check the daily schedule of our friendly pet companions so you know
                  when to drop by and play with your favorites.
                </p>

                <div className="flex items-center gap-2.5 text-gray-700">
                  <Clock className="w-5 h-5 text-brand-peach shrink-0" aria-hidden="true" />
                  <span className="font-switzer font-medium tabular-nums">
                    Active hours: 10:00 AM – 6:00 PM
                  </span>
                </div>
              </div>

              {/* Right - Slideshow */}
              <div className="relative flex-1 min-h-[300px] md:min-h-full bg-[#faf8fc]">
                {defaultSlides.map((slide, index) => (
                  <div
                    key={slide.id}
                    aria-hidden={index !== currentSlide}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                ))}

                {/* Smooth edge blend from left white surface */}
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute inset-0 bg-gradient-to-r from-white via-white/35 via-20% to-transparent z-[1] pointer-events-none"
                />

                {/* Pause/Play control for auto-advancing media (WCAG 2.2.2) */}
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm text-white hover:bg-black/55 flex items-center justify-center transition-colors duration-150"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                  )}
                </button>

                {/* Dot Indicators */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-black/25 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {defaultSlides.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={index === currentSlide ? 'true' : undefined}
                      className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                        index === currentSlide
                          ? 'bg-white w-6 shadow-sm'
                          : 'bg-white/60 w-2 hover:bg-white/85'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default HeroSlideShow