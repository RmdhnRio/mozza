'use client'

import React from 'react'
import { CafeFoodCard } from '@/app/components/ui/food-card'
import { CafeMenuItem } from '@/app/components/site/cafe/cafe-menu-data'
import { useCart } from '@/app/context/CartContext'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

export function CafeMenuGrid({ items }: { items: CafeMenuItem[] }) {
  const { addItem } = useCart()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
      {items.map((item, idx) => (
        <ScrollReveal key={item.id} delay={Math.min(idx * 0.04, 0.24)}>
          <CafeFoodCard
            {...item}
            onAddToCart={() => addItem(item)}
          />
        </ScrollReveal>
      ))}
    </div>
  )
}