'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Search } from 'lucide-react'
import { MOZZA_CONTROLS } from '@/app/styles'

interface Category {
  id: string
  label: string
}

interface ShopSearchFilterProps {
  categories?: Category[]
  onSearch?: (query: string) => void
  onCategoryChange?: (category: string) => void
  className?: string
}

const defaultCategories: Category[] = [
  { id: 'all', label: 'All' },
  { id: 'promo', label: 'Promo' },
  { id: 'snack', label: 'Snack' },
  { id: 'toys', label: 'Toys' },
  { id: 'dog food', label: 'Dog Food' },
  { id: 'cat food', label: 'Cat Food' },
]

export const ShopSearchFilter: React.FC<ShopSearchFilterProps> = ({
  categories = defaultCategories,
  onSearch,
  onCategoryChange,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    onSearch?.(value)
  }

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
    onCategoryChange?.(categoryId)
  }

  const calculatePillTransform = useCallback(() => {
    const container = scrollContainerRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const containerRect = container.getBoundingClientRect()
    const containerCenter = containerRect.width / 2
    const pills = container.querySelectorAll('.filter-pill')
    pills.forEach((pill) => {
      const pillElement = pill as HTMLElement
      const pillRect = pillElement.getBoundingClientRect()
      const pillCenter = pillRect.left - containerRect.left + pillRect.width / 2
      const distanceFromCenter = (pillCenter - containerCenter) / containerCenter
      const absDistance = Math.min(1, Math.abs(distanceFromCenter))
      const translateY = Math.pow(absDistance, 2) * 8
      const scale = 1 - absDistance * 0.14
      const opacity = 1 - absDistance * 0.18
      pillElement.style.transform = `translateY(${translateY}px) scale(${scale})`
      pillElement.style.opacity = `${opacity}`
    })
  }, [])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    calculatePillTransform()
    container.addEventListener('scroll', calculatePillTransform, { passive: true })
    window.addEventListener('resize', calculatePillTransform)

    return () => {
      container.removeEventListener('scroll', calculatePillTransform)
      window.removeEventListener('resize', calculatePillTransform)
    }
  }, [calculatePillTransform])

  return (
    <div className={`flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-8 ${className}`}>
      {/* Search Bar */}
      <div className="relative w-full lg:w-[380px] shrink-0">
        <label htmlFor="shop-product-search" className="sr-only">
          Search shop products
        </label>
        <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <Search className="w-5 h-5" aria-hidden="true" />
        </div>
        <input
          id="shop-product-search"
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search products..."
          className={MOZZA_CONTROLS.searchInput}
        />
      </div>

      {/* Category Filter Tabs (identical to CafeSearchFilter via MOZZA_CONTROLS) */}
      <div className="relative w-full lg:flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
        />

        <div
          ref={scrollContainerRef}
          role="group"
          aria-label="Filter products by category"
          className="flex items-center gap-2.5 overflow-x-auto py-4 px-5 brand-scroll"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                type="button"
                key={category.id}
                aria-pressed={isActive}
                onClick={() => handleCategoryClick(category.id)}
                className={`filter-pill px-5 py-2.5 rounded-full text-sm font-switzer font-medium whitespace-nowrap shrink-0 ${MOZZA_CONTROLS.pressable} ${
                  isActive
                    ? MOZZA_CONTROLS.filterTabActive
                    : MOZZA_CONTROLS.filterTabInactive
                }`}
                style={{ transformOrigin: 'center center' }}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ShopSearchFilter