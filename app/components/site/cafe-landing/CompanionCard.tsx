'use client'

import React from 'react'
import Image from 'next/image'
import { CompanionData } from './cafe-landing-types'
import { Heart, Clock, ArrowRight } from 'lucide-react'
import { MOZZA_SURFACES, MOZZA_CONTROLS } from '@/app/styles'

interface CompanionCardProps {
  companion: CompanionData
  isSelected?: boolean
  onClick?: () => void
}

export const CompanionCard = ({
  companion,
  isSelected = false,
  onClick,
}: CompanionCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`
        group w-full overflow-hidden text-left flex flex-col
        ${MOZZA_SURFACES.card}
        ${MOZZA_CONTROLS.pressable}
        ${isSelected ? 'ring-2 ring-brand-purple border-brand-purple/40 shadow-mozza-card-hover' : ''}
      `}
    >
      {/* Image Container */}
      <div className="relative h-52 w-full bg-[#faf8fc] overflow-hidden">
        <Image
          src={companion.image}
          alt={`${companion.name} — ${companion.breed}`}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-plein font-bold text-xl text-gray-900 mb-1.5">
          {companion.name}
        </h3>

        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-switzer text-gray-500 mb-3">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-brand-purple" aria-hidden="true" />
            {companion.visitingHours}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-brand-pink font-medium">
            <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            {companion.personality}
          </span>
        </div>

        <p className="font-switzer text-sm text-gray-500 leading-relaxed line-clamp-2 mb-5 flex-grow [text-wrap:pretty]">
          {companion.description}
        </p>

        <div
          className={`inline-flex items-center gap-1.5 w-fit px-4 py-2 rounded-full text-sm font-switzer font-semibold transition-colors duration-150 ${
            isSelected
              ? 'bg-brand-purple text-white'
              : 'bg-purple-50 text-brand-purple group-hover:bg-brand-purple group-hover:text-white'
          }`}
        >
          {isSelected ? 'Viewing Profile' : 'View Profile'}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>
      </div>
    </button>
  )
}

export default CompanionCard