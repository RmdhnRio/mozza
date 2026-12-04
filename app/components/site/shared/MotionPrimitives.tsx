'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  yOffset?: number
}

/**
 * Resilient Lenis-synced scroll entrance.
 * Never hides elements at opacity: 0 on SSR or missed IntersectionObserver —
 * instead glides smoothly with scroll progress so content is always visible.
 */
export function ScrollReveal({
  children,
  className = '',
  yOffset = 22,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const disableMotion = prefersReducedMotion === true

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.78'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  })

  const y = useTransform(smoothProgress, [0, 1], [yOffset, 0])

  return (
    <motion.div
      ref={ref}
      style={disableMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ScrollParallaxProps {
  children: React.ReactNode
  className?: string
  offset?: number
}

/**
 * Smooth Lenis-synced vertical parallax layer for decorative illustrations and imagery.
 */
export function ScrollParallax({
  children,
  className = '',
  offset = 32,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const disableMotion = prefersReducedMotion === true

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.25 })

  return (
    <motion.div
      ref={ref}
      style={disableMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface MozzaSubpageHeroProps {
  eyebrow: string
  title: string
  description: string
  accent?: 'purple' | 'peach' | 'pink'
  children?: React.ReactNode
}

/**
 * Shared subpage header carrying the Main Landing Page's exact signature curved
 * gradient canvas and floating blobs so /cafe, /menu, and /shop share the exact
 * visual DNA and seamless transition from the homepage.
 */
export function MozzaSubpageHero({
  eyebrow,
  title,
  description,
  children,
}: MozzaSubpageHeroProps) {
  const prefersReducedMotion = useReducedMotion()
  const disableMotion = prefersReducedMotion === true
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const blobOneY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const blobTwoY = useTransform(scrollYProgress, [0, 1], [0, -36])

  return (
    <section
      ref={sectionRef}
      data-mozza-hero="subpage"
      className="relative w-full overflow-hidden pt-28 md:pt-32 pb-12 md:pb-16"
    >
      {/* Signature curved Mozza Hero Gradient backdrop (echoing Home Hero) */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute top-0 left-1/2 -translate-x-1/2
          w-[104%] h-[88%]
          bg-hero-gradient
          rounded-bl-[90px] md:rounded-bl-[220px] lg:rounded-bl-[300px]
          z-0
        "
      />

      {/* Floating ambient blobs echoing Home Hero */}
      <motion.div
        aria-hidden="true"
        style={disableMotion ? undefined : { y: blobOneY }}
        className="pointer-events-none absolute top-[12%] right-[6%] w-[120px] md:w-[190px] opacity-85 z-[1]"
      >
        <div className="animate-mozza-float">
          <Image
            src="/images/blob_2.png"
            width={190}
            height={190}
            alt=""
            className="w-full h-auto select-none"
          />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={disableMotion ? undefined : { y: blobTwoY }}
        className="pointer-events-none absolute bottom-[14%] left-[4%] md:left-[8%] w-[80px] md:w-[120px] opacity-75 z-[1]"
      >
        <div className="animate-mozza-float-reverse">
          <Image
            src="/images/blob_1.png"
            width={120}
            height={120}
            alt=""
            className="w-full h-auto select-none"
          />
        </div>
      </motion.div>

      {/* Content inside consistent max-w-7xl container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="max-w-2xl">
          <p className="font-switzer font-medium text-sm md:text-base text-white/90 tracking-wide mb-2">
            {eyebrow}
          </p>
          <h1 className="font-plein font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.08] tracking-[-0.02em] [text-wrap:balance] mb-4 drop-shadow-[0_2px_12px_rgba(165,109,199,0.2)]">
            {title}
          </h1>
          <p className="font-switzer text-white/90 text-base md:text-lg leading-relaxed max-w-xl [text-wrap:pretty]">
            {description}
          </p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  )
}
