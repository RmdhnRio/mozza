'use client'

import Image from 'next/image'
import { Button } from '@/app/components/ui/button'
import { ScrollReveal, ScrollParallax } from '@/app/components/site/shared/MotionPrimitives'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'

export default function Section3() {
  const { scrollTo } = useSmoothScroll()

  const handleScheduleClick = () => {
    const target = document.getElementById('pet-hotel') || document.getElementById('contact')
    if (target) {
      scrollTo(target, { offset: -88, duration: 1.15 })
    }
  }

  return (
    <section id="grooming" className="relative py-16 md:py-32 px-6 md:px-16 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* LEFT CAPTION */}
        <ScrollReveal className="text-center md:text-left">
          <h2 className="font-plein font-bold text-5xl md:text-[4rem] leading-[1.08] tracking-[-0.02em] text-brand-green mb-6 [text-wrap:balance]">
            Grooming
          </h2>

          <p className="font-switzer text-gray-700 text-lg leading-relaxed max-w-md mx-auto md:mx-0 mb-10 [text-wrap:pretty]">
            Happy to help you keep your furry friends looking their best!
            We offer a range of grooming services for cats and dogs, including baths, nail trimming, and full grooming.
            Our experienced groomers ensure your pet stays comfortable and happy throughout every session.
          </p>

          <Button
            variant="brand-green"
            className="text-gray-900 font-switzer font-semibold"
            size="md"
            onClick={handleScheduleClick}
          >
            Schedule a Call
          </Button>
        </ScrollReveal>

        {/* RIGHT IMAGES */}
        <div className="relative flex justify-center md:justify-end mt-8 md:mt-0">
          <div className="relative">
            {/* Main Image */}
            <ScrollParallax offset={20}>
              <div
                className="
                  w-[280px] h-[410px]
                  md:w-[380px] md:h-[560px]
                  overflow-hidden
                  relative rounded-3xl
                  shadow-mozza-card
                "
              >
                <Image
                  src="/images/cat_grooming.png"
                  alt="Cat receiving gentle grooming care"
                  width={380}
                  height={560}
                  className="object-cover w-full h-full"
                />
              </div>
            </ScrollParallax>

            {/* Secondary Image (Overlapping) */}
            <ScrollParallax
              offset={-24}
              className="
                w-[160px] h-[160px]
                md:w-[230px] md:h-[230px]
                overflow-hidden
                absolute -bottom-8 left-0
                md:bottom-[-40px] md:left-[-150px]
                rounded-3xl
              "
            >
              <Image
                src="/images/dog_grooming.png"
                alt="Happy freshly groomed dog"
                width={230}
                height={230}
                className="object-cover w-full h-full"
              />
            </ScrollParallax>
          </div>
        </div>
      </div>
    </section>
  )
}