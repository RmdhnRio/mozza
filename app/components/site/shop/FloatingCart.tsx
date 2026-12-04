'use client'

import React, { useRef, useState } from 'react'
import { ShoppingCart, ChevronRight, CheckCircle2 } from 'lucide-react'
import { useCart } from './CartContext'
import { CartItemCard } from './CartItemCard'
import { FlyingItem } from './FlyingItem'
import { Dialog } from '@/app/components/ui/dialog'
import { MOZZA_CONTROLS } from '@/app/styles'

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price)
}

export const FloatingCart: React.FC = () => {
  const {
    items,
    isCartVisible,
    flyingItems,
    toggleCart,
    hideCart,
    clearCart,
    subtotal,
    itemCount,
  } = useCart()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleConfirmCheckout = () => {
    setOrderPlaced(true)
    setTimeout(() => {
      clearCart()
      setOrderPlaced(false)
      setCheckoutOpen(false)
    }, 1800)
  }

  return (
    <>
      {/* Flying Items Layer */}
      {flyingItems.map((flyingItem) => (
        <FlyingItem
          key={flyingItem.id}
          id={flyingItem.id}
          product={flyingItem.product}
          startPosition={flyingItem.startPosition}
        />
      ))}

      {/* Cart Toggle Button (when hidden) */}
      {!isCartVisible && itemCount > 0 && (
        <button
          type="button"
          onClick={toggleCart}
          aria-label={`Open shopping cart with ${itemCount} items`}
          className={`
            fixed bottom-6 right-6 z-50
            w-14 h-14 rounded-full
            bg-brand-purple text-white
            shadow-mozza hover:brightness-105
            flex items-center justify-center
            ${MOZZA_CONTROLS.pressable}
          `}
        >
          <ShoppingCart size={22} aria-hidden="true" />
          <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-brand-pink text-white text-xs font-switzer font-bold tabular-nums flex items-center justify-center shadow-sm">
            {itemCount}
          </span>
        </button>
      )}

      {/* Floating Cart Panel — Signature Trolley Shape */}
      <div
        data-lenis-prevent
        aria-hidden={!isCartVisible}
        className={`
          fixed bottom-0 right-[-80px] z-50 max-w-[110vw]
          transition-transform duration-400 ease-out
          ${isCartVisible ? 'translate-x-0' : 'translate-x-[120%] pointer-events-none'}
        `}
      >
        <div className="relative w-[560px] max-w-[100vw] h-[400px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 580 420"
            className="absolute inset-0 w-full h-full"
            style={{
              filter: 'drop-shadow(-12px -8px 28px rgba(165,109,199,0.22))',
            }}
          >
            <path
              d="
                M 50 170
                C 48 150, 48 140, 55 130
                C 62 120, 75 118, 90 115
                L 440 70
                C 450 68, 455 67, 460 66
                L 510 50
                C 545 40, 565 35, 575 48
                C 585 61, 578 82, 565 120
                L 470 340
                C 465 355, 462 362, 455 368
                C 448 374, 438 375, 420 376
                L 100 395
                C 78 396, 67 396, 58 386
                C 49 376, 48 364, 46 340
                L 50 170
                Z
              "
              fill="white"
            />
          </svg>

          {/* Hide Button */}
          <button
            type="button"
            onClick={hideCart}
            aria-label="Minimize shopping cart"
            className={`absolute top-[100px] left-[22px] w-9 h-9 rounded-full bg-white shadow-mozza-card border border-[#eceaf0] flex items-center justify-center hover:bg-purple-50 text-gray-600 hover:text-brand-purple z-20 ${MOZZA_CONTROLS.pressable}`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>

          {/* Cart Content */}
          <div className="absolute top-[128px] left-[70px] right-[80px] bottom-[48px]">
            <div className="relative mb-3">
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"
              />

              <div
                ref={scrollContainerRef}
                className="flex gap-3 overflow-x-auto py-2 px-1 brand-scroll overscroll-contain"
              >
                {items.length === 0 ? (
                  <div className="flex-1 text-center py-4 w-full">
                    <ShoppingCart size={24} className="mx-auto text-gray-300 mb-2" aria-hidden="true" />
                    <p className="font-switzer text-gray-400 text-sm">Your cart is empty</p>
                  </div>
                ) : (
                  items.map((item) => <CartItemCard key={item.product.id} item={item} />)
                )}
              </div>
            </div>

            <div className="h-px bg-[#eceaf0] mb-3.5" />

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-switzer text-gray-500 text-xs">Subtotal</p>
                <p className="font-switzer font-bold text-2xl tabular-nums text-gray-900">
                  Rp {formatPrice(subtotal)}
                </p>
                <p className="font-switzer text-xs text-gray-400">Tax not included</p>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setCheckoutOpen(true)}
                className={`${MOZZA_CONTROLS.primaryPill} px-5 py-2.5 mr-8 bg-brand-purple text-white text-sm shadow-lg shadow-brand-purple/25 hover:brightness-105`}
              >
                Checkout
                <ShoppingCart size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Checkout Confirmation Dialog */}
      <Dialog
        isOpen={checkoutOpen}
        onClose={() => !orderPlaced && setCheckoutOpen(false)}
        ariaLabel="Shop checkout summary"
        className="max-w-lg"
      >
        <div className="p-7 md:p-8">
          {orderPlaced ? (
            <div className="text-center py-8 space-y-3" role="status" aria-live="polite">
              <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" aria-hidden="true" />
              <h2 className="font-plein font-bold text-2xl text-gray-900">Order Received!</h2>
              <p className="font-switzer text-sm text-gray-500">
                Thank you for shopping at Mozza! We’re packing your anabul’s goodies now.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-plein font-bold text-2xl text-brand-purple mb-1">
                Shop Order Summary
              </h2>
              <p className="font-switzer text-sm text-gray-500 mb-6">
                Confirm your items for delivery or in-store pickup.
              </p>

              <ul className="divide-y divide-[#eceaf0] max-h-60 overflow-y-auto overscroll-contain mb-6">
                {items.map((item) => (
                  <li key={item.product.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-plein font-semibold text-sm text-gray-900 truncate">
                        {item.product.title}
                      </p>
                      <p className="font-switzer text-xs text-gray-500 tabular-nums">
                        {item.quantity} × Rp {formatPrice(item.product.price)}
                      </p>
                    </div>
                    <span className="font-switzer font-bold text-sm tabular-nums text-gray-900 shrink-0">
                      Rp {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-[#eceaf0] mb-6">
                <span className="font-switzer font-medium text-gray-600">Subtotal</span>
                <span className="font-switzer font-bold text-xl tabular-nums text-brand-purple">
                  Rp {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirmCheckout}
                className={`${MOZZA_CONTROLS.primaryPill} w-full py-3.5 bg-brand-purple text-white shadow-lg shadow-brand-purple/25 hover:brightness-105`}
              >
                Confirm Shop Order
              </button>
            </>
          )}
        </div>
      </Dialog>
    </>
  )
}

export default FloatingCart