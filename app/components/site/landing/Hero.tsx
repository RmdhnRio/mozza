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
        <div className="relative z-[8] h-full flex items-center pt-16 pb-20 sm:pt-12 sm:pb-8">
          <motion.div
            style={disableMotion ? undefined : { y: yTextScroll }}
            className="w-full px-6 sm:pl-[23%] md:pl-[24.5%] lg:pl-[25%] text-center sm:text-left"
          >
            <h1 className="font-switzer text-white font-medium leading-[1.03] tracking-[-0.02em] text-[2.85rem] sm:text-[3.75rem] md:text-[4.65rem] lg:text-[5.8rem] xl:text-[6.5rem] drop-shadow-[0_2px_18px_rgba(165,109,199,0.12)]">
              We Care your <br />
              Anabul <br />
              the same <br />
              way as you
            </h1>
          </motion.div>
        </div>

        {/*
          3D DOG — Anchored at bottom-0 with height-proportional translate-y-[12%].
          Because dog.png paws sit at 98% from top, translating 12% of its own height
          keeps the paws consistently resting on the white floor below the curve at EVERY viewport size.
        */}
        <motion.div
          style={disableMotion ? undefined : { y: yDogScroll }}
          className="
            pointer-events-none absolute z-[20]
            bottom-0
            left-[2%] sm:left-[4.5%] md:left-[6.5%] lg:left-[7.5%]
            w-[clamp(140px,24vw,385px)]
          "
        >
          <div className="translate-y-[12%]">
            <Image
              src="/images/dog.png"
              width={477}
              height={647}
              priority
              className="w-full h-auto select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.08)]"
              alt="Cute brown and white 3D dog sitting comfortably at Mozza"
            />
          </div>
        </motion.div>

        {/*
          3D CAT — Anchored at bottom-0 with height-proportional translate-y-[51%].
          In cat.png (1012x852), the horizontal front-paws & belly resting line is at 50.5% from top
          (49.5% from bottom, with 19.6% transparent padding below the dangling hind leg).
          Using bottom-0 + translate-y-[51%] locks the cat's front paws & belly pixel-perfectly
          right onto the gradient-to-white seam with the hind leg dangling into the white below
          at EVERY single viewport width (mobile, tablet, laptop, desktop, ultrawide).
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
              src="/images/cat.png"
              width={1012}
              height={852}
              priority
              className="w-full h-auto select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.09)]"
              alt="Cute ginger 3D cat relaxing along the hero edge at Mozza"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
