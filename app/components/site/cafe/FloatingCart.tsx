'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { ShoppingCart, Plus, Minus, CheckCircle2 } from 'lucide-react'
import { useCart, CartItem } from '@/app/context/CartContext'
import { Dialog } from '@/app/components/ui/dialog'
import { MOZZA_CONTROLS } from '@/app/styles'

const CartItemCard = ({
  item,
  onQuantityChange,
}: {
  item: CartItem
  onQuantityChange: (qty: number) => void
}) => {
  const formatPrice = (val: number) => new Intl.NumberFormat('id-ID').format(val)
  return (
    <div className="flex-shrink-0 flex items-center gap-3 bg-[#faf8fc] rounded-2xl p-2 pr-3.5 border border-[#eceaf0]">
      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
        <Image src={item.coverImage} alt={item.title} fill className="object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-plein text-xs font-bold text-gray-900 truncate max-w-[110px]">
          {item.title}
        </p>
        <p className="font-switzer text-sm font-bold tabular-nums text-brand-purple">
          Rp {formatPrice(item.price)}
        </p>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onQuantityChange(item.quantity - 1)}
          aria-label={`Decrease quantity of ${item.title}`}
          className={`w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 ${MOZZA_CONTROLS.pressable}`}
        >
          <Minus className="w-3 h-3 text-gray-700" aria-hidden="true" />
        </button>
        <span className="font-switzer text-sm font-semibold tabular-nums w-5 text-center text-gray-900">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onQuantityChange(item.quantity + 1)}
          aria-label={`Increase quantity of ${item.title}`}
          className={`w-7 h-7 rounded-full bg-brand-purple flex items-center justify-center hover:brightness-110 ${MOZZA_CONTROLS.pressable}`}
        >
          <Plus className="w-3 h-3 text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function FloatingCart() {
  const { items, updateQuantity, clearCart, subtotal, recentlyAddedId, suggestions, addItem } = useCart()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const formatPrice = (val: number) => new Intl.NumberFormat('id-ID').format(val)
  const recentlyAddedItem = items.find((i) => i.id === recentlyAddedId)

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
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl"
        >
          {/* Suggestion Bubbles */}
          {suggestions.length > 0 && recentlyAddedItem && (
            <div className="flex items-center gap-2 mb-2 px-2">
              <span className="font-switzer text-xs font-medium text-gray-500 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-[#eceaf0]">
                Pairs well with:
              </span>
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(activeExpandedId === suggestion.id ? null : suggestion.id)
                    }
                    aria-label={`View pairing suggestion ${suggestion.title}`}
                    className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-md hover:scale-105 transition-transform relative"
                  >
                    <Image
                      src={suggestion.coverImage}
                      alt={suggestion.title}
                      fill
                      className="object-cover"
                    />
                  </button>

                  {activeExpandedId === suggestion.id && (
                    <div
                      style={{ transformOrigin: 'bottom center' }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-2xl p-3 shadow-mozza border border-[#eceaf0] w-48 z-[70] animate-in fade-in slide-in-from-bottom-2"
                    >
                      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-2">
                        <Image
                          src={suggestion.coverImage}
                          alt={suggestion.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="font-plein text-sm font-bold text-gray-900 truncate mb-0.5">
                        {suggestion.title}
                      </p>
                      <p className="font-switzer text-sm font-bold tabular-nums text-brand-purple mb-2">
                        Rp {formatPrice(suggestion.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          addItem(suggestion)
                          setExpandedId(null)
                        }}
                        className={`w-full py-2 rounded-full bg-brand-peach/25 text-gray-900 font-switzer font-semibold text-xs hover:bg-brand-peach ${MOZZA_CONTROLS.pressable}`}
                      >
                        + Add to Cart
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Main Cart Container */}
          <div className="bg-white/95 backdrop-blur-lg rounded-[2rem] shadow-mozza border border-purple-100/80 p-4">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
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

            <div className="h-px bg-[#eceaf0] my-3.5" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-switzer text-xs text-gray-500">Subtotal</p>
                <p className="font-switzer text-xl md:text-2xl font-bold tabular-nums text-gray-900">
                  Rp {formatPrice(subtotal)}
                </p>
                <p className="font-switzer text-xs text-gray-400">Tax &amp; service included</p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className={`${MOZZA_CONTROLS.primaryPill} px-7 py-3.5 bg-brand-purple text-white shadow-lg shadow-brand-purple/25 hover:brightness-105`}
              >
                Checkout
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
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
                        {item.quantity} × Rp {formatPrice(item.price)}
                      </p>
                    </div>
                    <span className="font-switzer font-bold text-sm tabular-nums text-gray-900 shrink-0">
                      Rp {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-[#eceaf0] mb-6">
                <span className="font-switzer font-medium text-gray-600">Total</span>
                <span className="font-switzer font-bold text-xl tabular-nums text-brand-purple">
                  Rp {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirmOrder}
                className={`${MOZZA_CONTROLS.primaryPill} w-full py-3.5 bg-brand-purple text-white shadow-lg shadow-brand-purple/25 hover:brightness-105`}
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