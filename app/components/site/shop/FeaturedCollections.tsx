'use client'

import React, { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getFeaturedProducts } from './shop-product-data'
import { FeaturedProductCard } from './FeaturedProductCard'
import { MOZZA_LAYOUT, MOZZA_TYPOGRAPHY, MOZZA_CONTROLS } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

interface FeaturedCollectionsProps {
  className?: string
}

interface CardVisibility {
  [key: string]: number
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  className = '',
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [cardVisibilities, setCardVisibilities] = useState<CardVisibility>({})

  const isInitialMount = useRef(true)
  const featuredProducts = getFeaturedProducts()
  const CARD_WIDTH = 232
  const GAP = 24
  const SCROLL_AMOUNT = CARD_WIDTH + GAP

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const updateScrollState = () => {
      const { scrollLeft, scrollWidth, clientWidth } = container
      setCanScrollLeft(scrollLeft > 4)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }

    const updateVisibilities = () => {
      const containerRect = container.getBoundingClientRect()
      const containerRight = containerRect.right
      const newVisibilities: CardVisibility = {}
      const cards = container.querySelectorAll('[data-product-id]')
      cards.forEach((card) => {
        const cardElement = card as HTMLElement
        const productId = cardElement.dataset.productId
        if (!productId) return
        const cardRect = cardElement.getBoundingClientRect()
        if (cardRect.right > containerRight) {
          const visibleWidth = containerRight - cardRect.left
          const ratio = Math.max(0, visibleWidth / CARD_WIDTH)
          newVisibilities[productId] = ratio
        } else {
          newVisibilities[productId] = 1
        }
      })
      setCardVisibilities(newVisibilities)
    }

    const handleScroll = () => {
      updateScrollState()
      updateVisibilities()
    }

    const handleResize = () => {
      updateScrollState()
      updateVisibilities()
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    if (isInitialMount.current) {
      isInitialMount.current = false
      requestAnimationFrame(() => {
        updateScrollState()
        updateVisibilities()
      })
    }

    return () => {
      container.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [featuredProducts.length])

  const handleScrollLeft = () => {
    scrollContainerRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' })
  }

  const handleScrollRight = () => {
    scrollContainerRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' })
  }

  if (featuredProducts.length === 0) return null

  return (
    <section className={`w-full py-10 md:py-12 ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <ScrollReveal>
          {/* Header Row */}
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className={`${MOZZA_TYPOGRAPHY.sectionTitle} text-brand-purple`}>
                Featured Collections
              </h2>
              <p className="font-switzer text-gray-500 text-sm md:text-base mt-1">
                Our most loved essentials chosen by Mozza pet parents
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleScrollLeft}
                disabled={!canScrollLeft}
                className={`
                  w-10 h-10 rounded-full border
                  flex items-center justify-center
                  ${MOZZA_CONTROLS.pressable}
                  ${
                    canScrollLeft
                      ? 'border-brand-purple/30 text-brand-purple hover:bg-purple-50'
                      : 'border-gray-200 text-gray-300'
                  }
                `}
                aria-label="Scroll featured products left"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleScrollRight}
                disabled={!canScrollRight}
                className={`
                  w-10 h-10 rounded-full border
                  flex items-center justify-center
                  ${MOZZA_CONTROLS.pressable}
                  ${
                    canScrollRight
                      ? 'border-brand-purple bg-brand-purple text-white shadow-md shadow-brand-purple/25 hover:brightness-105'
                      : 'border-gray-200 bg-gray-100 text-gray-300'
                  }
                `}
                aria-label="Scroll featured products right"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Carousel Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto overflow-y-visible pb-6 pt-1 px-1 brand-scroll"
          >
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                data-product-id={product.id}
                className="flex-shrink-0"
              >
                <FeaturedProductCard
                  product={product}
                  visibilityRatio={cardVisibilities[product.id] ?? 1}
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default FeaturedCollections