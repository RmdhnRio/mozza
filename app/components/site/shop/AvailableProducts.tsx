'use client'

import React, { useState, useMemo } from 'react'
import { ShopSearchFilter } from './ShopSearchFilter'
import { FlashSaleCard } from './FlashSaleCard'
import { ShopProductCard } from './ShopProductCard'
import { PromoBannerCarousel } from './PromoBannerCarousel'
import { getFlashSaleProduct, searchProducts } from './shop-product-data'
import { MOZZA_LAYOUT, MOZZA_TYPOGRAPHY, MOZZA_SURFACES } from '@/app/styles'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

interface AvailableProductsProps {
  className?: string
}

export const AvailableProducts: React.FC<AvailableProductsProps> = ({
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const flashSaleProduct = getFlashSaleProduct()

  const filteredProducts = useMemo(() => {
    return searchProducts(searchQuery, activeCategory).filter((p) => !p.flashSaleMeta)
  }, [searchQuery, activeCategory])

  const topRowProducts = flashSaleProduct
    ? filteredProducts.slice(0, 3)
    : filteredProducts.slice(0, 4)
  const remainingProducts = flashSaleProduct
    ? filteredProducts.slice(3)
    : filteredProducts.slice(4)

  return (
    <section id="shop-products" className={`w-full py-10 md:py-14 pb-24 ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <ScrollReveal>
          <div className="mb-6">
            <h2 className={`${MOZZA_TYPOGRAPHY.sectionTitle} text-brand-purple`}>
              Available Products
            </h2>
            <p className="font-switzer text-gray-500 text-sm md:text-base mt-1">
              Browse daily food, healthy snacks, toys, and grooming care
            </p>
          </div>
        </ScrollReveal>

        <ShopSearchFilter
          onSearch={setSearchQuery}
          onCategoryChange={setActiveCategory}
          className="mb-8"
        />

        {/* === Top Section (Flash Sale + Products + Promo Banner) === */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          {flashSaleProduct && (
            <div className="md:row-span-2">
              <FlashSaleCard product={flashSaleProduct} className="h-full" />
            </div>
          )}

          {topRowProducts.map((product) => (
            <ShopProductCard
              key={product.id}
              product={product}
              size="small"
            />
          ))}

          <div className={flashSaleProduct ? 'md:col-span-3' : 'md:col-span-4'}>
            <PromoBannerCarousel />
          </div>
        </div>

        {/* === Regular Products Grid === */}
        <div id="shop-catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {remainingProducts.map((product, idx) => (
            <ScrollReveal key={product.id} delay={Math.min(idx * 0.04, 0.2)}>
              <ShopProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className={`${MOZZA_SURFACES.softPanel} text-center py-14 px-6 mt-4`}>
            <p className="font-plein font-bold text-lg text-gray-800 mb-1">
              No products found
            </p>
            <p className="font-switzer text-sm text-gray-500">
              {searchQuery
                ? `No products match “${searchQuery}”. Try another keyword or category.`
                : 'Try selecting another category above.'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default AvailableProducts