'use client'

import Image from 'next/image'
import Navbar from './Navbar'
import {
  motion,
  useMotionValue,
  useTransform,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  // Lenis-synced scroll progress scoped to the hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  })

  // Scroll parallax offsets for blobs, dog, cat, and display copy
  // All start at exactly 0 when scrollY = 0 so cat & dog stay locked to the gradient seam at rest
  const yBlob1Scroll = useTransform(smoothScroll, [0, 1], [0, 72])
  const yBlob2Scroll = useTransform(smoothScroll, [0, 1], [0, -56])
  const yBlob3Scroll = useTransform(smoothScroll, [0, 1], [0, 54])
  const yDogScroll = useTransform(smoothScroll, [0, 1], [0, -24])
  const yCatScroll = useTransform(smoothScroll, [0, 1], [0, -24])
  const yTextScroll = useTransform(smoothScroll, [0, 1], [0, 32])

  // Smooth spring-damped mouse parallax for floating blobs
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 75, damping: 22 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 75, damping: 22 })

  useEffect(() => {
    if (prefersReducedMotion) return
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5)
      mouseY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY, prefersReducedMotion])

  const blob1X = useTransform(smoothMouseX, [-0.5, 0.5], [-22, 22])
  const blob1MouseY = useTransform(smoothMouseY, [-0.5, 0.5], [-14, 14])
  const blob2X = useTransform(smoothMouseX, [-0.5, 0.5], [30, -30])
  const blob2MouseY = useTransform(smoothMouseY, [-0.5, 0.5], [18, -18])
  const blob3X = useTransform(smoothMouseX, [-0.5, 0.5], [-18, 18])
  const blob3MouseY = useTransform(smoothMouseY, [-0.5, 0.5], [16, -16])

  const disableMotion = prefersReducedMotion === true

  return (
    <section
      ref={heroRef}
      data-mozza-hero="true"
      className="relative w-full bg-white overflow-x-clip pb-[105px] sm:pb-[145px] md:pb-[185px] lg:pb-[220px] xl:pb-[240px]"
    >
      <Navbar />

      {/* HERO GRADIENT STAGE — Anchors curved backdrop, floating blobs, typography, dog & cat */}
      <div className="relative w-full h-[520px] sm:h-[600px] md:h-[640px] lg:h-[700px] xl:h-[740px]">
        {/* Curved Mozza Hero Gradient Shape (crisp bottom edge matching Figma) */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0
            bg-hero-gradient
            rounded-bl-[130px] sm:rounded-bl-[240px] md:rounded-bl-[380px] lg:rounded-bl-[480px] xl:rounded-bl-[540px]
            z-[1]
            overflow-hidden
          "
        >
          {/* BLOB 2 — Large upper-right fluid blob behind nav/right edge */}
          <motion.div
            className="pointer-events-none absolute top-[1%] right-[-7%] md:top-[2%] md:right-[-3%] w-[180px] sm:w-[240px] md:w-[300px] lg:w-[350px] z-[2]"
            style={disableMotion ? undefined : { x: blob2X, y: yBlob2Scroll }}
          >
            <motion.div
              style={disableMotion ? undefined : { y: blob2MouseY }}
              className="animate-mozza-float-reverse"
            >
              <Image
                src="/images/blob_2.png"
                width={350}
                height={350}
                alt=""
                priority
                className="w-full h-auto select-none"
              />
            </motion.div>
          </motion.div>

          {/* BLOB 3 — Center-middle blob behind "the same / way as you" */}
          <motion.div
            className="pointer-events-none absolute top-[38%] left-[44%] md:top-[36%] md:left-[46.5%] w-[150px] sm:w-[200px] md:w-[240px] lg:w-[285px] z-[2]"
            style={disableMotion ? undefined : { x: blob3X, y: yBlob3Scroll }}
          >
            <motion.div
              style={disableMotion ? undefined : { y: blob3MouseY }}
              className="animate-mozza-float-drift"
            >
              <Image
                src="/images/blob_3.png"
                width={285}
                height={285}
                alt=""
                priority
                className="w-full h-auto select-none"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* BLOB 1 — Soft blurred floating droplet playfully overlapping the top of "We" */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[11%] left-[29%] sm:top-[9%] sm:left-[31%] md:top-[7.5%] md:left-[31.5%] w-[86px] sm:w-[112px] md:w-[138px] lg:w-[158px] z-[12]"
          style={disableMotion ? undefined : { x: blob1X, y: yBlob1Scroll }}
        >
          <motion.div
            style={disableMotion ? undefined : { y: blob1MouseY }}
            className="animate-mozza-float"
          >
            <Image
              src="/images/blob_1.png"
              width={160}
              height={160}
              alt=""
              priority
              className="w-full h-auto select-none"
            />
          </motion.div>
        </motion.div>

        {/* DISPLAY TYPOGRAPHY — Always immediately visible, zero opacity-0 trap */}
        <div className="relative z-[8] h-full flex items-start pt-28 sm:items-center sm:pt-12 sm:pb-8">
          <motion.div
            style={disableMotion ? undefined : { y: yTextScroll }}
            className="w-full px-6 sm:pl-[26%] md:pl-[27%] lg:pl-[28%] text-center sm:text-left"
          >
            <h1 className="font-switzer text-white font-medium leading-[1.03] tracking-[-0.02em] text-[2.65rem] sm:text-[3.65rem] md:text-[4.55rem] lg:text-[5.65rem] xl:text-[6.4rem] drop-shadow-[0_2px_18px_rgba(165,109,199,0.12)]">
              We Care your <br />
              Anabul <br />
              the same <br />
              way as you
            </h1>
          </motion.div>
        </div>

        {/*
          3D DOG — /assets/aistudio/dog_figure_8d57c644.png (2720x1530, transparent alpha).
          Subject spans 34.4% width (30.1% left pad) and 86.6% height (5.4% bottom pad).
          Scaled proportionally to match the calico cat while anchored left with -translate-x-[31%]
          so there is clear breathing room before the hero headline at every viewport width.
        */}
        <motion.div
          style={disableMotion ? undefined : { y: yDogScroll }}
          className="
            pointer-events-none absolute z-[20]
            bottom-0
            left-[-1%] sm:left-[0%] md:left-[0.5%] lg:left-[1%]
            w-[clamp(360px,64vw,1000px)]
          "
        >
          <div className="-translate-x-[31%] translate-y-[16%]">
            <Image
              src="/assets/aistudio/dog_figure_8d57c644.png"
              width={2720}
              height={1530}
              priority
              className="w-full h-auto select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.09)]"
              alt="Cute golden 3D puppy sitting comfortably at Mozza"
            />
          </div>
        </motion.div>

        {/*
          3D CAT — /assets/aistudio/cat.webp_18476c86_6bca2acd.png (2204x1856, transparent alpha).
          Front-paws & belly resting line sits at 50.5% from top (49.5% from bottom, 19.6% bottom pad).
          Anchored at bottom-0 with translate-y-[51%] so front paws & belly lock directly onto the
          gradient-to-white seam with the hind leg dangling cleanly into the white area at every screen size.
        */}
        <motion.div
          style={disableMotion ? undefined : { y: yCatScroll }}
          className="
            pointer-events-none absolute z-[20]
            bottom-0
            right-[-15%] sm:right-[-13.5%] md:right-[-12%] lg:right-[-11%] xl:right-[-9.5%]
            w-[clamp(235px,46vw,730px)]
          "
        >
          <div className="translate-y-[51%]">
            <Image
              src="/assets/aistudio/cat.webp_18476c86_6bca2acd.png"
              width={2204}
              height={1856}
              priority
              className="w-full h-auto select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.09)]"
              alt="Cute calico 3D cat relaxing along the hero edge at Mozza"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
