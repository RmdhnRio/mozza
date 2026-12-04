'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { MOZZA_LAYOUT, MOZZA_TYPOGRAPHY, MOZZA_CONTROLS } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

interface MenuCtaBannerProps {
  className?: string
}

export const MenuCtaBanner = ({ className = '' }: MenuCtaBannerProps) => {
  return (
    <section className={`w-full ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <ScrollReveal>
          <div className="relative w-full rounded-3xl overflow-hidden min-h-[175px] md:min-h-[195px] border border-brand-peach/30 shadow-mozza-card">
            {/* Background Image */}
            <Image
              src="/images/gallery/cafe-cta.png"
              alt="Freshly served Mozza cafe beverages and pastries"
              fill
              className="object-cover object-right"
            />

            {/* Soft Warm Gradient Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#FFF7E8] via-[#FFF7E8]/92 via-48% to-transparent"
            />

            {/* Content Container */}
            <div className="relative z-10 flex items-center p-7 md:p-10 h-full">
              <div className="max-w-md">
                <h2 className={`${MOZZA_TYPOGRAPHY.sectionTitle} text-gray-900 mb-2`}>
                  Hungry while you visit?
                </h2>
                <p className="font-switzer text-gray-600 text-sm md:text-base mb-5 [text-wrap:pretty]">
                  Order specialty coffee, warm pastries, and treats before or during your hangout.
                </p>

                <Link
                  href="/menu"
                  className={`${MOZZA_CONTROLS.primaryPill} px-7 py-3 bg-brand-peach text-gray-900 shadow-lg shadow-brand-peach/30 hover:brightness-105`}
                >
                  View Full Menu
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default MenuCtaBanner