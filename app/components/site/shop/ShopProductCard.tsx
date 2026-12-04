'use client'

import React from 'react'
import Image from 'next/image'
import { Star, Plus } from 'lucide-react'
import { ShopProduct } from './shop-types'
import { useCart } from './CartContext'
import { MOZZA_SURFACES, MOZZA_CONTROLS } from '@/app/styles'

interface ShopProductCardProps {
  product: ShopProduct
  className?: string
  onAddToCart?: (product: ShopProduct) => void
  size?: 'default' | 'small'
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price)
}

export const ShopProductCard: React.FC<ShopProductCardProps> = ({
  product,
  className = '',
  onAddToCart,
  size = 'default',
}) => {
  const { title, coverImage, price, rating } = product
  const isSmall = size === 'small'
  const { addToCart } = useCart()

  const renderStars = (ratingVal: number = 0) => {
    const fullStars = Math.floor(ratingVal)
    const hasHalfStar = ratingVal % 1 >= 0.5
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={12} aria-hidden="true" className="fill-brand-peach text-brand-peach" />
        )
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star key={i} size={12} aria-hidden="true" className="fill-brand-peach/50 text-brand-peach" />
        )
      } else {
        stars.push(<Star key={i} size={12} aria-hidden="true" className="text-gray-200" />)
      }
    }
    return stars
  }

  return (
    <article
      className={`
        overflow-hidden p-3 flex flex-col h-full group
        ${MOZZA_SURFACES.card}
        hover:border-brand-purple/30
        ${className}
      `}
    >
      {/* Image — concentric inner radius (rounded-2xl inside rounded-3xl with 12px padding) */}
      <div className="relative w-full bg-[#faf8fc] rounded-2xl overflow-hidden aspect-[4/3]">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes={isSmall ? '180px' : '240px'}
        />
      </div>

      {/* Content */}
      <div className={`flex flex-col flex-grow justify-between ${isSmall ? 'pt-2.5 px-1' : 'pt-3 px-1'}`}>
        <div className="space-y-1.5 mb-3">
          <h3
            className={`font-plein font-bold text-gray-900 line-clamp-1 ${
              isSmall ? 'text-sm' : 'text-base'
            }`}
          >
            {title}
          </h3>
          <p
            className={`font-switzer font-bold tabular-nums text-gray-900 ${
              isSmall ? 'text-base' : 'text-lg'
            }`}
          >
            Rp {formatPrice(price)}
          </p>
          <div className="flex items-center gap-1" aria-label={`Rated ${rating?.toFixed(1)} out of 5`}>
            {renderStars(rating)}
            <span className="font-switzer text-xs text-gray-400 ml-1 tabular-nums">
              {rating?.toFixed(1)}/5
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const startPosition = {
              x: rect.left + rect.width / 2 - 32,
              y: rect.top - 32,
            }
            addToCart(product, startPosition)
            onAddToCart?.(product)
          }}
          className={`
            w-full rounded-full
            bg-brand-peach/25
            font-switzer font-semibold text-gray-900
            hover:bg-brand-peach hover:shadow-md hover:shadow-brand-peach/30
            inline-flex items-center justify-center gap-1.5
            ${MOZZA_CONTROLS.pressable}
            ${isSmall ? 'py-2 text-xs' : 'py-2.5 text-sm'}
          `}
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ShopProductCard