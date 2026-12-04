import React from 'react'
import Navbar from '@/app/components/site/landing/Navbar'
import {
  FeaturedCollections,
  AvailableProducts,
  CartProvider,
  FloatingCart,
} from '@/app/components/site/shop'
import Footer from '@/app/components/site/landing/Footer'
import { MozzaSubpageHero } from '@/app/components/site/shared/MotionPrimitives'
import { MOZZA_LAYOUT } from '@/app/styles'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop — Mozza',
  description: 'Premium pet nutrition, treats, grooming care, and playful essentials for your anabul.',
}

export default function ShopPage() {
  return (
    <CartProvider>
      <div className={MOZZA_LAYOUT.pageShell}>
        <Navbar variant="light" />

        <main id="main-content">
          {/* Shared Homepage-aligned Curved Gradient Header */}
          <MozzaSubpageHero
            eyebrow="Mozza Pet Shop"
            title="Everything Your Anabul Loves"
            description="Curated nutrition, wholesome treats, cozy accessories, and gentle grooming essentials from trusted brands worldwide."
          />

          <div className="py-6 md:py-10">
            {/* Featured Collections Section */}
            <FeaturedCollections />

            {/* Available Products Section */}
            <AvailableProducts />
          </div>
        </main>

        <Footer />
        <FloatingCart />
      </div>
    </CartProvider>
  )
}