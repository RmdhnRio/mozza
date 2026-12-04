'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowDownRight, ShoppingCart, Star } from 'lucide-react'
import { ShopProduct } from './shop-types'
import { useCart } from './CartContext'
import { Dialog } from '@/app/components/ui/dialog'
import { MOZZA_SURFACES, MOZZA_CONTROLS } from '@/app/styles'

interface FeaturedProductCardProps {
  product: ShopProduct
  className?: string
  visibilityRatio?: number
}

const formatPrice = (price: number) => new Intl.NumberFormat('id-ID').format(price)

export const FeaturedProductCard: React.FC<FeaturedProductCardProps> = ({
  product,
  className = '',
  visibilityRatio = 1,
}) => {
  const { title, coverImage, featuredMeta, price, rating, description, category } = product
  const [detailOpen, setDetailOpen] = useState(false)
  const { addToCart } = useCart()

  const isPartiallyVisible = visibilityRatio < 1
  const clampedRatio = Math.max(0.25, Math.min(1, visibilityRatio))
  const dynamicWidth = isPartiallyVisible ? 232 * clampedRatio : 232
  const opacity = isPartiallyVisible ? Math.max(0.45, clampedRatio) : 1

  return (
    <>
      <article
        className={`
          flex-shrink-0 overflow-hidden
          ${MOZZA_SURFACES.card}
          ${className}
        `}
        style={{
          width: `${dynamicWidth}px`,
          opacity,
          transition: isPartiallyVisible
            ? 'width 0.15s ease-out, opacity 0.15s ease-out'
            : 'transform 0.3s ease-out, box-shadow 0.3s ease-out',
        }}
      >
        {/* Image Container */}
        <div
          className="relative w-full bg-[#faf8fc] overflow-hidden"
          style={{
            height: isPartiallyVisible ? `${180 * clampedRatio}px` : '180px',
            minHeight: '60px',
          }}
        >
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover"
            sizes="232px"
          />
        </div>

        {/* Content Container */}
        <div
          className="p-4 space-y-2 overflow-hidden"
          style={{
            opacity: clampedRatio > 0.5 ? 1 : (clampedRatio - 0.25) / 0.25,
            transform: `scaleX(${clampedRatio})`,
            transformOrigin: 'left',
            display: clampedRatio < 0.35 ? 'none' : 'block',
          }}
        >
          <h3 className="font-plein font-bold text-base text-gray-900 leading-snug truncate">
            {title}
          </h3>

          {clampedRatio > 0.6 && (
            <div className="flex items-center gap-1.5 text-xs font-switzer text-gray-500">
              {featuredMeta?.badgeLabel && (
                <span className="text-brand-purple font-medium">
                  {featuredMeta.badgeLabel}
                </span>
              )}
              {featuredMeta?.badgeLabel && featuredMeta?.soldInfo && clampedRatio > 0.8 && (
                <span aria-hidden="true">·</span>
              )}
              {featuredMeta?.soldInfo && clampedRatio > 0.8 && (
                <span className="text-gray-400 tabular-nums">{featuredMeta.soldInfo}</span>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setDetailOpen(true)}
            aria-label={`View detail for ${title}`}
            className={`
              inline-flex items-center justify-center gap-1.5
              bg-brand-peach text-gray-900
              font-switzer font-semibold text-sm
              rounded-full hover:brightness-105 shadow-sm
              mt-2 whitespace-nowrap
              ${MOZZA_CONTROLS.pressable}
            `}
            style={{
              padding: clampedRatio > 0.6 ? '8px 16px' : '8px 12px',
              minWidth: clampedRatio > 0.6 ? 'auto' : '40px',
            }}
          >
            {clampedRatio > 0.6 && 'View Detail'}
            <ArrowDownRight size={16} aria-hidden="true" />
          </button>
        </div>
      </article>

      <Dialog
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        ariaLabel={`${title} product details`}
        className="max-w-3xl"
      >
        <div className="grid md:grid-cols-2">
          <div className="relative h-64 md:h-full min-h-[280px] bg-[#faf8fc]">
            <Image src={coverImage} alt={title} fill className="object-cover" />
          </div>
          <div className="p-7 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="font-switzer text-xs font-semibold text-brand-purple capitalize mb-1.5">
                {category}
                {featuredMeta?.badgeLabel ? ` · ${featuredMeta.badgeLabel}` : ''}
              </p>
              <h2 className="font-plein font-bold text-2xl md:text-3xl text-gray-900 mb-2 [text-wrap:balance]">
                {title}
              </h2>
              {rating && (
                <div className="flex items-center gap-1.5 text-sm font-switzer text-gray-500 mb-4 tabular-nums">
                  <Star size={14} className="fill-brand-peach text-brand-peach" aria-hidden="true" />
                  <span className="font-semibold text-gray-800">{rating.toFixed(1)}</span>
                  <span>/ 5</span>
                  {featuredMeta?.soldInfo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{featuredMeta.soldInfo}</span>
                    </>
                  )}
                </div>
              )}
              <p className="font-switzer font-bold text-2xl text-brand-purple tabular-nums mb-4">
                Rp {formatPrice(price)}
              </p>
              <p className="font-switzer text-sm text-gray-600 leading-relaxed [text-wrap:pretty]">
                {description || 'Carefully selected by Mozza specialists for daily comfort and nutrition.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product)
                setDetailOpen(false)
              }}
              className={`${MOZZA_CONTROLS.primaryPill} w-full py-3.5 bg-brand-purple text-white shadow-lg shadow-brand-purple/25 hover:brightness-105`}
            >
              <ShoppingCart size={18} aria-hidden="true" />
              Add to Cart
            </button>
          </div>
        </div>
      </Dialog>
    </>
  )
}

export default FeaturedProductCard