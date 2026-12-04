'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { Copy, ArrowUpRight, Check, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { PromoVoucher } from './shop-types'
import { promoVouchers } from './shop-product-data'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'
import { MOZZA_CONTROLS } from '@/app/styles'

interface PromoBannerCarouselProps {
  vouchers?: PromoVoucher[]
  autoPlayInterval?: number
  className?: string
}

export const PromoBannerCarousel: React.FC<PromoBannerCarouselProps> = ({
  vouchers = promoVouchers,
  autoPlayInterval = 5000,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const currentVoucher = vouchers[currentIndex]

  useEffect(() => {
    if (isPaused || prefersReducedMotion || vouchers.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % vouchers.length)
    }, autoPlayInterval)
    return () => clearInterval(timer)
  }, [isPaused, prefersReducedMotion, vouchers.length, autoPlayInterval])

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(currentVoucher.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [currentVoucher.code])

  const handleViewProducts = () => {
    const grid = document.getElementById('shop-catalog-grid')
    if (grid) scrollTo(grid, { offset: -100, duration: 0.9 })
  }

  if (vouchers.length === 0) return null

  return (
    <div
      className={`relative rounded-3xl overflow-hidden min-h-[140px] md:h-[164px] border border-brand-peach/30 shadow-mozza-card ${className}`}
    >
      {/* Background Image */}
      {currentVoucher.image && (
        <Image
          src={currentVoucher.image}
          alt={currentVoucher.title}
          fill
          className="object-cover"
          sizes="720px"
        />
      )}

      {/* Soft Mozza Warm-Pink Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF4E6]/88 via-45% to-[#FFE7D6]/96"
      />

      {/* Pause/Play Toggle (WCAG 2.2.2) */}
      {vouchers.length > 1 && (
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? 'Resume promo vouchers' : 'Pause promo vouchers'}
          className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 flex items-center justify-center transition-colors duration-150"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          )}
        </button>
      )}

      {/* Content — Positioned to the right */}
      <div className="relative z-10 h-full flex items-center justify-end p-5 md:pr-8">
        <div className="max-w-[75%] sm:max-w-[58%] md:max-w-[52%]">
          <h3 className="font-plein font-bold text-sm md:text-lg text-gray-900 mb-2 leading-snug">
            {currentVoucher.title}
          </h3>

          {/* Voucher Code Field */}
          <div className="flex items-center gap-2 mb-3">
            <span className="font-switzer text-xs text-gray-600">Code:</span>
            <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-[#eceaf0] rounded-lg px-2.5 py-1 shadow-xs">
              <span className="font-mono font-semibold text-xs md:text-sm text-brand-purple">
                {currentVoucher.code}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="p-0.5 hover:bg-purple-50 rounded transition-colors text-gray-500 hover:text-brand-purple"
                aria-label={copied ? 'Voucher code copied' : `Copy voucher code ${currentVoucher.code}`}
              >
                {copied ? (
                  <Check size={13} className="text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
              </button>
            </div>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? `Copied ${currentVoucher.code}` : ''}
            </span>
          </div>

          <button
            type="button"
            onClick={handleViewProducts}
            className={`${MOZZA_CONTROLS.primaryPill} bg-brand-purple text-white px-4 py-2 text-xs shadow-sm hover:brightness-105`}
          >
            View Products
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Carousel Dots */}
      {vouchers.length > 1 && (
        <div className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 bg-white/75 backdrop-blur-sm px-2.5 py-1 rounded-full">
          {vouchers.map((_, idx) => (
            <button
              type="button"
              key={idx}
              aria-label={`View voucher ${idx + 1}`}
              aria-current={idx === currentIndex ? 'true' : undefined}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                idx === currentIndex
                  ? 'bg-brand-purple w-4'
                  : 'bg-gray-400 w-2 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default PromoBannerCarousel