'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { Zap, Star, ShoppingCart } from 'lucide-react'
import { ShopProduct } from './shop-types'
import { useCart } from './CartContext'
import { MOZZA_CONTROLS } from '@/app/styles'

interface FlashSaleCardProps {
  product: ShopProduct
  className?: string
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const calculateTimeRemaining = (endTime: string) => {
  const end = new Date(endTime).getTime()
  const now = new Date().getTime()
  const diff = end - now
  if (diff <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, expired: true }
  }
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return { hours, minutes, seconds, expired: false }
}

export const FlashSaleCard: React.FC<FlashSaleCardProps> = ({
  product,
  className = '',
}) => {
  const { title, coverImage, originalPrice, price, rating, flashSaleMeta } = product
  const endTime = flashSaleMeta?.endTime || ''
  const carouselImages = flashSaleMeta?.carouselImages || [coverImage]
  const [timeRemaining, setTimeRemaining] = useState<{
    hours: number
    minutes: number
    seconds: number
    expired: boolean
  } | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { addToCart } = useCart()

  useEffect(() => {
    const tick = () => setTimeRemaining(calculateTimeRemaining(endTime))
    const initialFrame = requestAnimationFrame(tick)
    const timer = setInterval(tick, 1000)
    return () => {
      cancelAnimationFrame(initialFrame)
      clearInterval(timer)
    }
  }, [endTime])

  const formatTime = (num: number) => num.toString().padStart(2, '0')
  const timerDisplay = timeRemaining
    ? `${formatTime(timeRemaining.hours)}:${formatTime(
        timeRemaining.minutes
      )}:${formatTime(timeRemaining.seconds)}`
    : '--:--:--'

  const renderStars = (ratingVal: number = 0) => {
    const fullStars = Math.floor(ratingVal)
    const hasHalfStar = ratingVal % 1 >= 0.5
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={14} aria-hidden="true" className="fill-brand-peach text-brand-peach" />
        )
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star key={i} size={14} aria-hidden="true" className="fill-brand-peach/50 text-brand-peach" />
        )
      } else {
        stars.push(<Star key={i} size={14} aria-hidden="true" className="text-gray-200" />)
      }
    }
    return stars
  }

  return (
    <div
      className={`relative rounded-3xl overflow-hidden bg-hero-gradient p-[3px] shadow-mozza-card ${className}`}
    >
      {/* Inner card with white background (concentric radius) */}
      <div className="relative rounded-[21px] overflow-hidden bg-white h-full flex flex-col justify-between">
        <div>
          {/* Top Header Row */}
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <div className="flex items-center gap-1">
              <span className="font-plein font-bold text-lg italic text-gray-900">
                F
                <Zap
                  size={15}
                  aria-hidden="true"
                  className="inline text-brand-peach fill-brand-peach -mx-0.5"
                />
                ASH
              </span>
              <span className="font-plein font-medium text-lg text-brand-purple italic ml-0.5">
                SALE
              </span>
            </div>

            <span
              className={`font-switzer text-xs font-semibold tabular-nums px-2.5 py-1 rounded-full ${
                timeRemaining?.expired
                  ? 'text-red-600 bg-red-50'
                  : 'text-brand-pink bg-pink-50'
              }`}
            >
              {timeRemaining?.expired ? 'Ended' : timerDisplay}
            </span>
          </div>

          {/* Image Carousel */}
          <div className="px-3">
            <div className="relative w-full bg-[#faf8fc] rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src={carouselImages[currentImageIndex]}
                alt={title}
                fill
                className="object-cover"
                sizes="300px"
              />
              {carouselImages.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  {carouselImages.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      aria-label={`View flash sale photo ${idx + 1}`}
                      aria-current={idx === currentImageIndex ? 'true' : undefined}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                        idx === currentImageIndex
                          ? 'bg-white w-4'
                          : 'bg-white/55 w-2 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-2.5">
            <h3 className="font-plein font-bold text-base text-gray-900 line-clamp-2 leading-snug">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              {originalPrice && (
                <span className="font-switzer text-xs text-brand-pink line-through tabular-nums">
                  Rp {formatPrice(originalPrice)}
                </span>
              )}
              {rating && (
                <div className="flex items-center gap-1" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
                  {renderStars(rating)}
                  <span className="font-switzer text-xs text-gray-400 ml-0.5 tabular-nums">
                    {rating.toFixed(1)}/5
                  </span>
                </div>
              )}
            </div>
            <p className="font-switzer font-bold text-2xl text-brand-purple tabular-nums">
              Rp {formatPrice(price)}
            </p>
          </div>
        </div>

        {/* Add Flash Sale to Cart Button */}
        <div className="px-4 pb-4">
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              addToCart(product, {
                x: rect.left + rect.width / 2 - 32,
                y: rect.top - 32,
              })
            }}
            className={`
              w-full py-3 px-6 rounded-full
              font-switzer font-semibold text-white text-sm
              flex items-center justify-center gap-2
              bg-gradient-to-r from-brand-purple via-brand-pink to-brand-peach
              shadow-lg shadow-brand-pink/25 hover:brightness-105
              ${MOZZA_CONTROLS.pressable}
            `}
          >
            Grab Flash Deal
            <ShoppingCart size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default FlashSaleCard