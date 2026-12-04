'use client'

import React from 'react'
import Image from 'next/image'
import { CompanionData } from './cafe-landing-types'
import { Heart, Clock, Check, Info } from 'lucide-react'
import { MOZZA_LAYOUT, MOZZA_SURFACES, MOZZA_TYPOGRAPHY } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

interface CompanionDetailProps {
  companion: CompanionData | null
  className?: string
}

export const CompanionDetail = ({ companion, className = '' }: CompanionDetailProps) => {
  if (!companion) {
    return (
      <section id="companion-detail" className={`w-full ${className}`}>
        <div className={MOZZA_LAYOUT.container}>
          <div className={`${MOZZA_SURFACES.softPanel} p-10 text-center`}>
            <p className="font-switzer text-gray-500">
              Select a companion above to view their profile, quirks, and visit tips.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="companion-detail" className={`w-full ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <ScrollReveal>
          <div className={`${MOZZA_SURFACES.haloPanel} overflow-hidden`}>
            <div className="flex flex-col lg:flex-row">
              {/* Left: Image */}
              <div className="relative w-full lg:w-[38%] min-h-[320px] lg:min-h-[420px] bg-[#faf8fc]">
                <Image
                  src={companion.image}
                  alt={companion.name}
                  fill
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/95 backdrop-blur-sm text-gray-900 rounded-full text-sm font-switzer font-medium shadow-sm">
                    <Heart className="w-4 h-4 text-brand-pink fill-current" aria-hidden="true" />
                    {companion.personality}
                  </span>
                </div>
              </div>

              {/* Right: Content */}
              <div className="flex-1 p-7 md:p-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className={`${MOZZA_TYPOGRAPHY.sectionTitle} text-brand-purple mb-1`}>
                      {companion.name}
                    </h2>
                    <p className="font-switzer text-sm text-gray-500">
                      {companion.breed}
                    </p>
                  </div>
                  <div aria-hidden="true" className="hidden md:block w-14 h-14 relative opacity-25 shrink-0">
                    <Image
                      src="/images/cat_paw.png"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Visiting Hours */}
                <div className="flex items-center gap-2 text-gray-700 mb-5">
                  <Clock className="w-4 h-4 text-brand-peach shrink-0" aria-hidden="true" />
                  <span className="font-switzer text-sm md:text-base font-medium tabular-nums">
                    Visiting hours: {companion.visitingHours}
                  </span>
                </div>

                {/* Description */}
                <p className={`${MOZZA_TYPOGRAPHY.body} mb-8 max-w-2xl`}>
                  {companion.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Quirks & Preferences */}
                  <div className={`${MOZZA_SURFACES.softPanel} p-5`}>
                    <h3 className="font-plein font-bold text-base text-gray-900 mb-3">
                      Quirks &amp; Preferences
                    </h3>
                    <ul className="space-y-2.5">
                      {companion.quirks.map((quirk, index) => (
                        <li key={index} className="flex items-start gap-2.5 font-switzer text-sm text-gray-600">
                          <Check className="w-4 h-4 text-brand-purple mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{quirk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visit Tips */}
                  <div className={`${MOZZA_SURFACES.warmPanel} p-5`}>
                    <h3 className="font-plein font-bold text-base text-gray-900 mb-3">
                      Visit Tips
                    </h3>
                    <ul className="space-y-2.5">
                      {companion.visitTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2.5 font-switzer text-sm text-gray-600">
                          <Info className="w-4 h-4 text-brand-peach mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default CompanionDetail