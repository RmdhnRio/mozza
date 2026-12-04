'use client'

import React from 'react'
import Image from 'next/image'
import { ThumbsUp, Percent, Plus } from 'lucide-react'
import { MOZZA_SURFACES, MOZZA_CONTROLS } from '@/app/styles'

export interface CafeFoodCardProps {
  coverImage: string
  title: string
  description?: string
  originalPrice?: number
  price: number
  variant?: 'default' | 'promo' | 'badge'
  promoLabel?: string
  badgeText?: string
  onAddToCart?: () => void
  className?: string
}

export const CafeFoodCard = ({
  coverImage,
  title,
  description = 'A delightful blend of roasted coffee and milk, perfectly chilled',
  originalPrice,
  price,
  variant = 'default',
  promoLabel = 'SAVE 10%',
  badgeText = 'Recommended',
  onAddToCart,
  className = '',
}: CafeFoodCardProps) => {
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('id-ID').format(value)
  }

  return (
    <article
      className={`
        relative overflow-hidden flex flex-col h-full group
        ${MOZZA_SURFACES.card}
        hover:border-brand-purple/30
        ${className}
      `}
    >
      {/* Promo Ribbon */}
      {variant === 'promo' && (
        <div className="pointer-events-none absolute top-0 left-0 z-20 overflow-hidden w-24 h-24">
          <div className="absolute top-4 -left-8 w-32 text-center bg-brand-pink text-white text-[11px] font-switzer font-bold py-1 transform -rotate-45 shadow-md">
            {promoLabel}
          </div>
        </div>
      )}

      {/* Cover Image */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#faf8fc]">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        {(variant === 'badge' || variant === 'promo') && badgeText && (
          <div className="flex items-center gap-1.5 text-xs font-switzer font-medium text-brand-purple mb-1.5">
            {variant === 'promo' ? (
              <Percent className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{badgeText}</span>
          </div>
        )}

        <h3 className="font-plein font-bold text-gray-900 text-base leading-snug mb-1.5 line-clamp-2">
          {title}
        </h3>

        <p className="font-switzer text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2 flex-grow [text-wrap:pretty]">
          {description}
        </p>

        {/* Price */}
        <div className="mb-4">
          {variant === 'promo' && originalPrice && (
            <div className="font-switzer tabular-nums text-brand-pink text-xs line-through">
              Rp {formatPrice(originalPrice)}
            </div>
          )}
          <div className="font-switzer tabular-nums text-gray-900 font-bold text-lg">
            Rp {formatPrice(price)}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={onAddToCart}
          className={`
            w-full py-2.5 px-4 rounded-full bg-brand-peach/25
            text-gray-900 font-switzer font-semibold text-sm
            hover:bg-brand-peach hover:shadow-md hover:shadow-brand-peach/30
            inline-flex items-center justify-center gap-1.5
            ${MOZZA_CONTROLS.pressable}
          `}
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default CafeFoodCard