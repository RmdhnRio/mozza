'use client'

import React from 'react'
import Image from 'next/image'
import { Minus, Plus } from 'lucide-react'
import { CartItem, useCart } from './CartContext'
import { MOZZA_CONTROLS } from '@/app/styles'

interface CartItemCardProps {
  item: CartItem
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price)
}

export const CartItemCard: React.FC<CartItemCardProps> = ({ item }) => {
  const { updateQuantity } = useCart()
  const { product, quantity } = item

  return (
    <div className="flex-shrink-0 flex gap-3 bg-[#faf8fc] rounded-2xl p-2 border border-[#eceaf0] w-[190px]">
      <div className="relative w-14 h-14 flex-shrink-0 bg-white rounded-xl overflow-hidden">
        <Image
          src={product.coverImage}
          alt={product.title}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>

      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <p className="font-plein font-bold text-xs text-gray-900 truncate">
            {product.title}
          </p>
          <p className="font-switzer font-bold text-xs tabular-nums text-brand-purple">
            Rp {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity - 1)}
            aria-label={`Decrease quantity of ${product.title}`}
            className={`w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 text-gray-700 ${MOZZA_CONTROLS.pressable}`}
          >
            <Minus size={11} aria-hidden="true" />
          </button>
          <span className="font-switzer font-semibold text-xs tabular-nums text-gray-900 min-w-[18px] text-center">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity + 1)}
            aria-label={`Increase quantity of ${product.title}`}
            className={`w-6 h-6 rounded-full bg-brand-purple flex items-center justify-center hover:brightness-110 text-white ${MOZZA_CONTROLS.pressable}`}
          >
            <Plus size={11} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItemCard