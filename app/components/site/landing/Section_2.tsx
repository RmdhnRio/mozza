'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

export default function Section2() {
  const brands = [
    { src: '/images/whiskas.png', alt: 'Whiskas' },
    { src: '/images/purina.png', alt: 'Purina' },
    { src: '/images/royal_canin.png', alt: 'Royal Canin' },
    { src: '/images/sheba.png', alt: 'Sheba' },
    { src: '/images/pedigree.png', alt: 'Pedigree' },
  ]

  return (
    <section className="relative bg-white pb-16 md:pb-32 px-4 md:px-16 lg:px-24">
      <ScrollReveal>
        {/* Big Card */}
        <div
          className="
            relative mx-auto max-w-5xl
            bg-white
            rounded-[40px] md:rounded-[100px]
            shadow-mozza
            p-6 md:p-16
            border border-purple-50/80
          "
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* LEFT TEXT */}
            <div className="text-center md:text-left">
              <h2 className="font-plein font-bold text-5xl md:text-[4.2rem] leading-[1.08] tracking-[-0.02em] text-[#FE6BA8] mb-4 md:mb-6 [text-wrap:balance]">
                Proper Food <br />
                For your <br />
                Anabul
              </h2>

              <p className="font-switzer text-gray-500 text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0 [text-wrap:pretty]">
                We provide the best nutrition from the most trusted brands
                all over the world for your furry family.
              </p>
            </div>

            {/* RIGHT IMAGES */}
            <div className="relative flex flex-col gap-6">
              <div className="w-full max-w-[300px] md:max-w-[380px] aspect-square overflow-hidden self-center md:self-end rounded-3xl md:rounded-none">
                <Image
                  src="/images/dog_cat_eating.png"
                  width={380}
                  height={380}
                  alt="Dog and cat enjoying nutritious pet food"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* BRANDS SLIDER */}
          <div className="mt-10 md:mt-16">
            <div
              className="
                flex gap-6 md:gap-10 overflow-x-auto brand-scroll
                snap-x snap-mandatory
                pb-4 px-1
              "
            >
              {brands.map((b) => (
                <div
                  key={b.alt}
                  className="
                    snap-start
                    min-w-[140px] md:min-w-[170px]
                    py-3.5 px-4
                    bg-white rounded-3xl
                    shadow-mozza-card border border-gray-100
                    flex items-center justify-center
                    shrink-0
                    transition-transform duration-200 ease-out hover:-translate-y-0.5
                  "
                >
                  <Image
                    src={b.src}
                    alt={b.alt}
                    width={120}
                    height={50}
                    className="object-contain w-[100px] md:w-[120px] h-auto"
                  />
                </div>
              ))}
            </div>

            <div className="text-right mt-4">
              <Link
                href="/shop"
                className="font-switzer font-medium text-brand-purple hover:underline underline-offset-4 inline-flex items-center gap-1.5 ml-auto text-sm md:text-base transition-colors duration-150"
              >
                More available brands
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
