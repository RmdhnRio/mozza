'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Navbar from '@/app/components/site/landing/Navbar'
import { CafeBanner } from '@/app/components/site/cafe/CafeBanner'
import { CafeSearchFilter } from '@/app/components/site/cafe/CafeSearchFilter'
import { CafeMenuGrid } from '@/app/components/site/cafe/CafeMenuGrid'
import { cafeMenuItems } from '@/app/components/site/cafe/cafe-menu-data'
import FloatingCart from '@/app/components/site/cafe/FloatingCart'
import Footer from '@/app/components/site/landing/Footer'
import { MozzaSubpageHero } from '@/app/components/site/shared/MotionPrimitives'
import { MOZZA_LAYOUT, MOZZA_SURFACES } from '@/app/styles'

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  // Fixed precedence bug: "all" now shows all items, "promo" shows promo items, others match category
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return cafeMenuItems.filter((item) => {
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)

      const matchesCategory =
        activeCategory === 'all'
          ? true
          : activeCategory === 'promo'
            ? item.variant === 'promo'
            : item.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  return (
    <div className={MOZZA_LAYOUT.pageShell}>
      <Navbar variant="light" />

      <main id="main-content">
        <MozzaSubpageHero
          eyebrow="Mozza Pet Cafe"
          title="Foods &amp; Beverages"
          description="Specialty coffee, refreshing drinks, and freshly baked bites crafted for relaxing visits with your furry friends."
        >
          <Link
            href="/cafe"
            className="inline-flex items-center gap-2 rounded-full bg-white/25 backdrop-blur-sm border border-white/40 px-5 py-2 text-sm font-switzer font-semibold text-white hover:bg-white/35 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Pet Companions
          </Link>
        </MozzaSubpageHero>

        <div className="py-10 md:py-14 pb-28 space-y-10">
          {/* Banner Promo Section */}
          <section className={MOZZA_LAYOUT.container}>
            <CafeBanner />
          </section>

          {/* Search & Filter Section */}
          <section className={MOZZA_LAYOUT.container}>
            <CafeSearchFilter
              onSearch={setSearchQuery}
              onCategoryChange={setActiveCategory}
            />
          </section>

          {/* Food Cards Grid Section */}
          <section className={MOZZA_LAYOUT.container}>
            {filteredItems.length > 0 ? (
              <CafeMenuGrid items={filteredItems} />
            ) : (
              <div className={`${MOZZA_SURFACES.softPanel} text-center py-16 px-6`}>
                <p className="font-plein font-bold text-lg text-gray-800 mb-1">
                  No menu items found
                </p>
                <p className="font-switzer text-sm text-gray-500">
                  Try another keyword or switch categories to explore our full menu.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <FloatingCart />
      <Footer />
    </div>
  )
}