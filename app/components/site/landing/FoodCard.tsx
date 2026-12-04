'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Dialog } from '../../ui/dialog'

interface FoodCardProps {
  coverImage: string
  title: string
  price: string
  metaInfo?: string
  className?: string
  icon?: React.ReactNode
  description?: string
  details?: string[]
}

export const FoodCard = ({
  coverImage,
  title,
  price,
  metaInfo,
  className = '',
  icon,
  description = 'Delicious food prepared with fresh ingredients. Perfect for any time of the day.',
  details = ['Freshly prepared', 'Premium ingredients', "Chef's recommendation"],
}: FoodCardProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsDialogOpen(true)}
        className={`relative w-full text-left rounded-3xl overflow-hidden group cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-purple ${className}`}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Measured contrast scrim for legible text overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        {/* Top Left Icon */}
        {icon && (
          <div className="absolute top-4 left-4 w-8 h-8 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center z-10">
            {icon}
          </div>
        )}

        {/* Content */}
        {metaInfo ? (
          <div className="absolute bottom-4 right-4 text-white text-right z-10">
            <div className="text-xs font-switzer opacity-90 mb-1">{metaInfo}</div>
            <div className="font-plein text-2xl font-bold leading-tight">{title}</div>
            <div className="text-sm font-switzer tabular-nums mt-1">
              IDR <span className="text-xl font-bold">{price}</span>
            </div>
          </div>
        ) : (
          <>
            <div className="absolute bottom-4 left-4 text-white z-10 max-w-[55%]">
              <div className="font-plein text-sm font-bold leading-tight whitespace-pre-line">
                {title}
              </div>
            </div>
            <div className="absolute bottom-4 right-4 text-white text-right z-10">
              <div className="text-xs font-switzer tabular-nums">
                IDR <span className="text-lg font-bold">{price}</span>
              </div>
            </div>
          </>
        )}
      </button>

      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        ariaLabel={`${title} details`}
      >
        <div className="grid md:grid-cols-2 gap-0 h-full min-h-[400px]">
          {/* Image Section */}
          <div className="relative h-64 md:h-full w-full">
            <Image src={coverImage} alt={title} fill className="object-cover" />
          </div>

          {/* Content Section */}
          <div className="p-8 flex flex-col h-full">
            <div className="flex-1">
              <div className="mb-4">
                {metaInfo && (
                  <p className="font-switzer text-xs font-semibold text-brand-purple mb-1.5">
                    {metaInfo}
                  </p>
                )}
                <h2 className="font-plein text-3xl font-bold text-gray-900 mb-2 [text-wrap:balance]">
                  {title}
                </h2>
                <div className="font-switzer text-2xl font-bold tabular-nums text-brand-purple">
                  IDR {price}
                </div>
              </div>

              <div className="font-switzer text-sm text-gray-600 mb-8 leading-relaxed [text-wrap:pretty]">
                <p>{description}</p>
                <h3 className="font-plein text-sm font-bold text-gray-900 mt-5 mb-2">Details</h3>
                <ul className="list-disc pl-4 space-y-1.5">
                  {details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100">
              <Link
                href="/menu"
                onClick={() => setIsDialogOpen(false)}
                className="w-full bg-brand-purple text-white py-4 rounded-full font-switzer font-semibold text-base hover:brightness-105 transition-[transform,filter] duration-150 ease-out active:scale-[0.96] flex items-center justify-center gap-2 shadow-lg shadow-brand-purple/25"
              >
                Order in Pet Cafe Menu
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  )
}
