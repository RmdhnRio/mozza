'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ScrollReveal, ScrollParallax } from '@/app/components/site/shared/MotionPrimitives'
import { MOZZA_SURFACES } from '@/app/styles'

export default function Section1() {
  const services = [
    {
      title: 'Pet Food',
      desc: 'High-quality nutrition for your pets every day.',
      icon: '/images/icon_petfood.png',
      color: 'text-pink-500',
      href: '/shop',
    },
    {
      title: 'Grooming',
      desc: 'Professional grooming to keep them clean and comfy.',
      icon: '/images/icon_grooming.png',
      color: 'text-teal-500',
      href: '#grooming',
    },
    {
      title: 'Pet Hotel',
      desc: 'Safe and cozy stays while you’re away.',
      icon: '/images/icon_pethotel.png',
      color: 'text-brand-purple',
      href: '#pet-hotel',
    },
    {
      title: 'Pet Cafe',
      desc: 'Hang out with your furry friends and relax.',
      icon: '/images/icon_petcafe.png',
      color: 'text-amber-500',
      href: '/cafe',
    },
  ]

  return (
    <section id="service" className="relative bg-white pb-16 md:pb-24 pt-6 px-4">
      <ScrollReveal>
        <h2 className="text-center font-plein font-bold text-3xl md:text-4xl text-brand-purple mb-10 md:mb-12 leading-[1.15] [text-wrap:balance]">
          Everything you need, <br /> all in one place!
        </h2>
      </ScrollReveal>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center px-4 md:px-16 lg:px-24">
        {/* Left Dog Illustration with subtle Lenis scroll parallax */}
        <ScrollParallax offset={24} className="relative w-full max-w-[320px] md:max-w-[480px] mx-auto">
          <Image
            src="/assets/aistudio/shopping_dog.png_10f28328_e75ce8a6.png"
            width={2176}
            height={1887}
            alt="Dog carrying a Mozza shopping bag"
            className="object-contain w-full h-auto"
          />
        </ScrollParallax>

        {/* Right Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.08}>
              <Link
                href={s.href}
                className={`block group p-6 ${MOZZA_SURFACES.card} focus-visible:ring-2 focus-visible:ring-brand-purple`}
              >
                <div className="mb-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                  <Image src={s.icon} width={48} height={48} alt="" />
                </div>

                <h3 className={`font-plein text-lg font-semibold ${s.color}`}>
                  {s.title}
                </h3>

                <p className="font-switzer text-sm text-gray-500 mt-1.5 leading-relaxed [text-wrap:pretty]">
                  {s.desc}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
