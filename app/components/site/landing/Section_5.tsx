'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { testimonials } from './testimonial-data'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

export default function Section_5() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="about" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <ScrollReveal>
          <div className="bg-white rounded-[2.5rem] shadow-mozza p-8 md:p-12 lg:p-16 border border-purple-50/80">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content: Text */}
              <div className="space-y-8">
                <div aria-hidden="true" className="text-pink-300 text-6xl font-serif leading-none">
                  “
                </div>
                <h2 className="font-plein text-5xl md:text-6xl font-bold text-pink-200 leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">
                  What our <br />
                  <span className="text-brand-pink">Customer</span>
                  <br />
                  Says
                </h2>

                <div className="space-y-4">
                  <p className="font-switzer text-xl text-gray-800 font-medium leading-relaxed max-w-md [text-wrap:pretty]">
                    “{currentTestimonial.quote}”
                  </p>
                  <div className="flex items-center gap-3">
                    <div aria-hidden="true" className="h-0.5 w-8 bg-gray-800" />
                    <p className="font-switzer text-lg font-semibold text-gray-600 ml-1">
                      {currentTestimonial.name}
                      <span className="text-sm font-normal text-gray-500 ml-2 tabular-nums">
                        {currentTestimonial.date}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Content: Image & Card */}
              <div className="relative flex justify-center lg:justify-end">
                {/* Main Customer Image */}
                <div className="relative w-[280px] h-[280px] md:w-[390px] md:h-[390px] rounded-full overflow-hidden border-4 border-white shadow-xl z-10">
                  <Image
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Floating Food Card */}
                <div
                  key={currentTestimonial.id}
                  className="absolute -bottom-8 left-0 md:-left-6 bg-white p-4 rounded-3xl shadow-mozza-card border border-gray-100 z-20 flex items-center gap-4 max-w-[280px] animate-in fade-in slide-in-from-bottom-2"
                >
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={currentTestimonial.foodItem.image}
                      alt={currentTestimonial.foodItem.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-plein font-bold text-gray-900 text-sm truncate">
                      {currentTestimonial.foodItem.name}
                    </h4>
                    <p className="font-switzer text-gray-500 text-xs mb-1">
                      {currentTestimonial.foodItem.category}
                    </p>
                    <div className="flex gap-0.5" aria-label={`Rated ${currentTestimonial.foodItem.rating} out of 5`}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          aria-hidden="true"
                          className={`w-3 h-3 ${
                            i < Math.floor(currentTestimonial.foodItem.rating)
                              ? 'fill-brand-peach text-brand-peach'
                              : 'fill-gray-200 text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-end items-center gap-3 mt-14 lg:mt-4">
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-50 text-gray-600 hover:text-brand-purple transition-colors duration-150 enabled:active:scale-[0.96]"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                      idx === currentIndex ? 'bg-brand-purple w-6' : 'bg-gray-300 w-2.5 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    aria-current={idx === currentIndex ? 'true' : undefined}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-50 text-gray-600 hover:text-brand-purple transition-colors duration-150 enabled:active:scale-[0.96]"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
