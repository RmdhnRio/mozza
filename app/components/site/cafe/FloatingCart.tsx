'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { ShoppingCart, Plus, Minus, CheckCircle2 } from 'lucide-react'
import { useCart, CartItem } from '@/app/context/CartContext'
import { Dialog } from '@/app/components/ui/dialog'

const CartItemCard = ({
  item,
  onQuantityChange,
}: {
  item: CartItem
  onQuantityChange: (qty: number) => void
}) => {
  const formatPrice = (val: number) => new Intl.NumberFormat('id-ID').format(val)

  return (
    <div className="flex-shrink-0 flex items-center gap-3 bg-white rounded-2xl p-2 pr-4 shadow-sm border border-gray-100">
      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
        <Image src={item.coverImage} alt={item.title} fill className="object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-900 truncate max-w-[100px]">
          {item.title}
        </p>
        <p className="text-sm font-bold text-brand-peach tabular-nums">
          Rp. {formatPrice(item.price)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onQuantityChange(item.quantity - 1)}
          aria-label={`Decrease quantity of ${item.title}`}
          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
          <Minus className="w-3 h-3 text-gray-600" aria-hidden="true" />
        </button>
        <span className="text-sm font-semibold w-5 text-center text-brand-peach tabular-nums">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onQuantityChange(item.quantity + 1)}
          aria-label={`Increase quantity of ${item.title}`}
          className="w-6 h-6 rounded-full bg-brand-peach flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <Plus className="w-3 h-3 text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function FloatingCart() {
  const { items, updateQuantity, clearCart, subtotal, recentlyAddedId, suggestions, addItem } =
    useCart()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const formatPrice = (val: number) => new Intl.NumberFormat('id-ID').format(val)
  const recentlyAddedItem = items.find((i) => i.id === recentlyAddedId)
  const recentlyAddedIndex = Math.max(0, items.findIndex((i) => i.id === recentlyAddedId))
  const activeExpandedId = suggestions.some((s) => s.id === expandedId) ? expandedId : null

  const handleConfirmOrder = () => {
    setOrderPlaced(true)
    setTimeout(() => {
      clearCart()
      setOrderPlaced(false)
      setCheckoutOpen(false)
    }, 1800)
  }

  if (items.length === 0 && !checkoutOpen) return null

  return (
    <>
      {items.length > 0 && (
        <div
          data-lenis-prevent
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] w-[95%] max-w-4xl"
        >
          {/* Floating Suggestion Bubbles positioned above recently added item */}
          {suggestions.length > 0 && recentlyAddedItem && (
            <div className="absolute -top-14 left-0 z-[75] flex gap-2 px-6">
              <div
                style={{ marginLeft: `${Math.min(recentlyAddedIndex, 2) * 220}px` }}
                className="flex gap-2"
              >
                {suggestions.map((suggestion) => (
                  <div key={suggestion.id} className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(activeExpandedId === suggestion.id ? null : suggestion.id)
                      }
                      aria-label={`View pairing suggestion ${suggestion.title}`}
                      className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg hover:scale-110 transition-transform relative"
                    >
                      <Image
                        src={suggestion.coverImage}
                        alt={suggestion.title}
                        fill
                        className="object-cover"
                      />
                    </button>

                    {activeExpandedId === suggestion.id && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-2xl p-3 shadow-xl border border-gray-100 w-44 z-[80]">
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-100" />
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-2">
                          <Image
                            src={suggestion.coverImage}
                            alt={suggestion.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm font-medium text-gray-900 truncate mb-1">
                          {suggestion.title}
                        </p>
                        <p className="text-base font-bold text-gray-900 mb-2 tabular-nums">
                          Rp. {formatPrice(suggestion.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            addItem(suggestion)
                            setExpandedId(null)
                          }}
                          className="w-full py-2 rounded-xl bg-brand-peach/20 text-brand-peach font-semibold text-sm hover:bg-brand-peach hover:text-white transition-colors"
                        >
                          + Add to Cart
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Cart Container */}
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 p-4">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
              />
              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto brand-scroll py-1 px-2 overscroll-contain"
              >
                {items.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onQuantityChange={(qty) => updateQuantity(item.id, qty)}
                  />
                ))}
              </div>
            </div>

            <div className="h-px bg-gray-100 my-4" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500">Sub total</p>
                <p className="text-2xl font-bold text-gray-900 tabular-nums">
                  Rp. {formatPrice(subtotal)}
                </p>
                <p className="text-xs text-gray-400">*tax &amp; services included</p>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="relative group px-8 py-4 rounded-full font-semibold text-gray-900 bg-white transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-purple via-brand-pink to-brand-peach opacity-60 blur-xl scale-105 group-hover:opacity-80 transition-opacity" />
                <span className="absolute inset-0 rounded-full bg-white shadow-lg" />
                <span className="relative z-10 flex items-center gap-2">
                  CHECKOUT <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Confirmation Dialog */}
      <Dialog
        isOpen={checkoutOpen}
        onClose={() => !orderPlaced && setCheckoutOpen(false)}
        ariaLabel="Cafe order summary"
        className="max-w-lg"
      >
        <div className="p-7 md:p-8">
          {orderPlaced ? (
            <div className="text-center py-8 space-y-3" role="status" aria-live="polite">
              <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" aria-hidden="true" />
              <h2 className="font-plein font-bold text-2xl text-gray-900">Order Confirmed!</h2>
              <p className="font-switzer text-sm text-gray-500">
                Your cafe treats are being freshly prepared for your table.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-plein font-bold text-2xl text-brand-purple mb-1">
                Cafe Order Summary
              </h2>
              <p className="font-switzer text-sm text-gray-500 mb-6">
                Review your items before sending to our barista counter.
              </p>

              <ul className="divide-y divide-[#eceaf0] max-h-60 overflow-y-auto overscroll-contain mb-6">
                {items.map((item) => (
                  <li key={item.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-plein font-semibold text-sm text-gray-900 truncate">
                        {item.title}
                      </p>
                      <p className="font-switzer text-xs text-gray-500 tabular-nums">
                        {item.quantity} × Rp. {formatPrice(item.price)}
                      </p>
                    </div>
                    <span className="font-switzer font-bold text-sm tabular-nums text-gray-900 shrink-0">
                      Rp. {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-[#eceaf0] mb-6">
                <span className="font-switzer font-medium text-gray-600">Total</span>
                <span className="font-switzer font-bold text-xl tabular-nums text-brand-purple">
                  Rp. {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirmOrder}
                className="w-full py-3.5 rounded-full bg-brand-purple text-white font-switzer font-semibold shadow-lg shadow-brand-purple/25 hover:brightness-105 transition-all"
              >
                Place Cafe Order
              </button>
            </>
          )}
        </div>
      </Dialog>
    </>
  )
}

export default FloatingCart