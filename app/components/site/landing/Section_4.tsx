'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/app/components/ui/button'
import { DateRangePicker } from '@/app/components/ui/date-range-picker'
import { CounterInput } from '@/app/components/ui/counter-input'
import { SelectInput } from '@/app/components/ui/select-input'
import { ThumbsUp, Star, Users, CheckCircle2 } from 'lucide-react'
import { FoodCard } from './FoodCard'
import { foodItems } from './food-data'
import { ScrollReveal, ScrollParallax } from '@/app/components/site/shared/MotionPrimitives'

export default function Section4() {
  const [petCount, setPetCount] = useState(2)
  const [petType, setPetType] = useState('Cats')
  const [bookingSubmitted, setBookingSubmitted] = useState(false)

  const handleBookNow = () => {
    setBookingSubmitted(true)
    setTimeout(() => setBookingSubmitted(false), 4500)
  }

  return (
    <section id="pet-hotel" className="relative py-24 px-6 md:px-16 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* === ROW 1: PET HOTEL === */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          {/* LEFT: MASONRY GRID */}
          <div className="grid grid-cols-2 gap-4 h-[600px]">
            <ScrollParallax offset={18} className="space-y-4 mt-12">
              <div className="relative h-[280px] w-full rounded-3xl overflow-hidden group">
                <Image
                  src="/images/gallery/jae-park-7GX5aICb5i4-unsplash.jpg"
                  alt="Cozy cat relaxing at Mozza Pet Hotel"
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
                    <Image src="/images/gallery/avatar_1.jpg" alt="" width={24} height={24} />
                  </div>
                  <div className="text-white text-xs leading-tight">
                    <div className="font-bold">@iniKaika</div>
                    <div className="opacity-85 tabular-nums text-[10px]">16/09/2022</div>
                  </div>
                </div>
              </div>
              <div className="relative h-[200px] w-full rounded-3xl overflow-hidden group">
                <Image
                  src="/images/gallery/esra-afsar-xa9aU2LJ1uI-unsplash.jpg"
                  alt="Gentle care handshake with pet guest"
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
                    <Image src="/images/gallery/avatar_2.jpg" alt="" width={24} height={24} />
                  </div>
                  <div className="text-white text-xs leading-tight">
                    <div className="font-bold">@Rikaraki</div>
                    <div className="opacity-85 tabular-nums text-[10px]">25/11/2019</div>
                  </div>
                </div>
              </div>
            </ScrollParallax>

            <ScrollParallax offset={-18} className="space-y-4">
              <div className="relative h-[180px] w-full rounded-3xl overflow-hidden group">
                <Image
                  src="/images/gallery/sarandy-westfall-VYcDFMSkUAA-unsplash.jpg"
                  alt="Dog resting in Mozza Pet Hotel suite"
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
                    <Image src="/images/gallery/avatar_3.jpg" alt="" width={24} height={24} />
                  </div>
                  <div className="text-white text-xs leading-tight">
                    <div className="font-bold">@Mozzarella</div>
                    <div className="opacity-85 tabular-nums text-[10px]">28/10/2021</div>
                  </div>
                </div>
              </div>
              <div className="relative h-[340px] w-full rounded-3xl overflow-hidden group">
                <Image
                  src="/images/gallery/timo-volz-ZlFKIG6dApg-unsplash.jpg"
                  alt="Cat stretching happily after nap"
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white">
                    <Image src="/images/gallery/avatar_4.jpg" alt="" width={24} height={24} />
                  </div>
                  <div className="text-white text-xs leading-tight">
                    <div className="font-bold">@Richards</div>
                    <div className="opacity-85 tabular-nums text-[10px]">13/05/2021</div>
                  </div>
                </div>
              </div>
            </ScrollParallax>
          </div>

          {/* RIGHT: CONTENT & BOOKING */}
          <ScrollReveal>
            <h2 className="font-plein font-bold text-5xl md:text-[4rem] leading-[1.08] tracking-[-0.02em] text-brand-purple mb-6 [text-wrap:balance]">
              Pet Hotel
            </h2>
            <p className="font-switzer text-gray-700 text-lg leading-relaxed mb-10 max-w-md [text-wrap:pretty]">
              A cozy hotel for your anabul. <br />
              We bet they’re not gonna miss you
            </p>

            {/* BOOKING WIDGET */}
            <div className="bg-white rounded-[2rem] shadow-mozza p-6 border border-purple-50 max-w-md">
              <div className="grid grid-cols-2 gap-6 mb-6 border-b border-gray-100 pb-6">
                <DateRangePicker className="col-span-2" />
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <CounterInput
                  label="Number of pets"
                  value={petCount}
                  onChange={setPetCount}
                  min={1}
                  accentColor="bg-brand-purple/80 hover:bg-brand-purple"
                />
                <SelectInput
                  label="Pet type"
                  value={petType}
                  options={['Cats', 'Dogs', 'Rabbits', 'Small Pets']}
                  onChange={setPetType}
                />
              </div>

              <Button
                type="button"
                variant="brand-purple"
                fullWidth
                onClick={handleBookNow}
                className="rounded-xl py-4 text-lg font-bold shadow-xl shadow-brand-purple/20"
              >
                Book Now
              </Button>

              <div role="status" aria-live="polite" className="min-h-[24px] mt-3">
                {bookingSubmitted && (
                  <p className="flex items-center gap-2 text-sm font-switzer font-medium text-brand-purple">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Reservation request received for {petCount} {petType.toLowerCase()}!
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* === ROW 2: PET CAFE === */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: CONTENT */}
          <ScrollReveal className="order-2 lg:order-1">
            <h2 className="font-plein font-bold text-5xl md:text-[4rem] leading-[1.08] tracking-[-0.02em] text-brand-peach mb-6 [text-wrap:balance]">
              Pet Cafe
            </h2>
            <p className="font-switzer text-gray-700 text-lg leading-relaxed mb-10 max-w-md [text-wrap:pretty]">
              A cozy place for you to hangout with friends and pets.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full bg-brand-peach px-10 py-4 text-lg md:text-xl font-switzer font-bold text-gray-900 shadow-xl shadow-brand-peach/30 transition-[transform,filter,box-shadow] duration-200 ease-out hover:brightness-105 active:scale-[0.96] whitespace-nowrap"
              >
                Foods &amp; Beverage
              </Link>
              <Link
                href="/cafe"
                className="inline-flex items-center justify-center rounded-full border-2 border-brand-peach/60 px-6 py-3.5 text-base font-switzer font-semibold text-gray-800 hover:bg-brand-peach/10 transition-colors duration-200 active:scale-[0.96] whitespace-nowrap"
              >
                Meet Companions
              </Link>
            </div>
          </ScrollReveal>

          {/* RIGHT: MASONRY GRID */}
          <ScrollReveal delay={0.1} className="order-1 lg:order-2 grid grid-cols-2 gap-4 h-[500px]">
            {foodItems.map((item) => {
              const Icon = item.iconType === 'ThumbsUp' ? ThumbsUp : item.iconType === 'Star' ? Star : Users
              return (
                <FoodCard
                  key={item.id}
                  coverImage={item.coverImage}
                  title={item.title}
                  price={item.price}
                  metaInfo={item.metaInfo}
                  icon={<Icon className="w-4 h-4 text-white" aria-hidden="true" />}
                  className={item.className}
                  description={item.description}
                  details={item.details}
                />
              )
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
