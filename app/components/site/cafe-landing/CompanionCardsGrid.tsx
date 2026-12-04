'use client'

import React from 'react'
import { CompanionData } from './cafe-landing-types'
import { CompanionCard } from './CompanionCard'
import { MOZZA_LAYOUT, MOZZA_SURFACES } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

interface CompanionCardsGridProps {
  companions: CompanionData[]
  selectedId?: string
  onSelect?: (companion: CompanionData) => void
  className?: string
}

export const CompanionCardsGrid = ({
  companions,
  selectedId,
  onSelect,
  className = '',
}: CompanionCardsGridProps) => {
  return (
    <section className={`w-full ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companions.map((companion, idx) => (
            <ScrollReveal key={companion.id} delay={idx * 0.06}>
              <CompanionCard
                companion={companion}
                isSelected={companion.id === selectedId}
                onClick={() => onSelect?.(companion)}
              />
            </ScrollReveal>
          ))}
        </div>

        {companions.length === 0 && (
          <div className={`${MOZZA_SURFACES.softPanel} text-center py-14 px-6`}>
            <p className="font-plein font-bold text-lg text-gray-800 mb-1">
              Rest day for our furry friends
            </p>
            <p className="font-switzer text-sm text-gray-500">
              No companions are scheduled for this day. Try picking another day above!
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default CompanionCardsGrid