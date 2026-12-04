'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

interface BannerProps {
  id: string
  image: string
  title: string
  subtitle?: string
}

interface CafeBannerProps {
  slides?: BannerProps[]
  autoPlayInterval?: number
  className?: string
}

const defaultSlides: BannerProps[] = [
  {
    id: '1',
    image: '/images/cafe/promo-1.jpg',
    title: 'Special Promo',
    subtitle: 'Get 20% off on all signature drinks',
  },
  {
    id: '2',
    image: '/images/cafe/promo-2.jpg',
    title: 'New Seasonal Menu',
    subtitle: 'Try our handcrafted specialty coffee blends',
  },
  {
    id: '3',
    image: '/images/cafe/promo-3.jpg',
    title: 'Weekend Deal',
    subtitle: 'Complimentary pastry with any large coffee order',
  },
]

export const CafeBanner = ({
  slides = defaultSlides,
  autoPlayInterval = 5000,
  className = '',
}: CafeBannerProps) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return
    const timer = setInterval(nextSlide, autoPlayInterval)
    return () => clearInterval(timer)
  }, [nextSlide, autoPlayInterval, isPaused, prefersReducedMotion])

  return (
    <div className={`relative w-full ${className}`}>
      {/* Banner Container */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[3/1] lg:aspect-[3.8/1] overflow-hidden rounded-3xl bg-[#faf8fc] shadow-mozza-card border border-[#eceaf0]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Measured contrast scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent"
            />

            {/* Content */}
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white max-w-lg pr-6">
              <h2 className="font-plein font-bold text-2xl md:text-4xl lg:text-5xl leading-[1.1] tracking-[-0.02em] mb-2 [text-wrap:balance]">
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className="font-switzer text-sm md:text-lg text-white/90">
                  {slide.subtitle}
                </p>
              )}
            </div>
          </div>
        ))}

        {/* Pause/Play Control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? 'Resume promo carousel' : 'Pause promo carousel'}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm text-white hover:bg-black/55 flex items-center justify-center transition-colors duration-150"
        >
          {isPaused ? (
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
          )}
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-black/25 backdrop-blur-sm px-3 py-1.5 rounded-full">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to promo slide ${index + 1}`}
              aria-current={index === currentSlide ? 'true' : undefined}
              className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                index === currentSlide
                  ? 'bg-white w-6'
                  : 'bg-white/55 w-2 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Arrow Controls */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm items-center justify-center text-white hover:bg-white/40 transition-colors duration-150 enabled:active:scale-[0.96]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm items-center justify-center text-white hover:bg-white/40 transition-colors duration-150 enabled:active:scale-[0.96]"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default CafeBanner