'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Mail, Check } from 'lucide-react'
import { ScrollReveal } from '@/app/components/site/shared/MotionPrimitives'

export default function Section_6() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <section id="contact" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <ScrollReveal>
          {/* Main Card with Signature Mozza Gradient */}
          <div className="relative w-full rounded-[3rem] overflow-hidden bg-gradient-to-r from-[#F9A8D4] to-[#DDA5FF] shadow-mozza min-h-[400px] flex flex-col justify-center items-center text-center p-8 md:p-12">
            {/* Cat Paw - left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-1.25rem] md:bottom-[-1.5rem] left-[-6rem] md:left-[-9.5rem] lg:left-[-12rem] w-[220px] md:w-[380px] lg:w-[540px] z-10"
            >
              <Image
                src="/assets/aistudio/Ubah_style_gambar_kucing_calico_4d962e56_39d927f0.png"
                alt=""
                width={2720}
                height={1530}
                className="object-contain w-full h-auto"
              />
            </div>

            {/* Twingle - Top Right */}
            <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-48 md:w-72 lg:w-90 z-10">
              <Image
                src="/images/twingle.png"
                alt=""
                width={500}
                height={500}
                className="object-contain"
              />
            </div>

            {/* Main Content */}
            <div className="relative z-20 max-w-2xl mx-auto space-y-6">
              <div className="space-y-2">
                <p className="font-switzer text-white text-lg md:text-xl font-medium tracking-wide">
                  Subscribe to our newsletter
                </p>
                <h2 className="font-plein text-3xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
                  For our Promos and Benefits
                </h2>
              </div>

              {/* Email Input Field */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white p-2 rounded-full shadow-lg flex items-center max-w-lg mx-auto mt-8 transition-transform duration-200 ease-out focus-within:scale-[1.02]"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  aria-invalid={status === 'error'}
                  aria-describedby="newsletter-feedback"
                  placeholder="example@email.com"
                  className="flex-1 min-w-0 px-5 py-3 text-gray-800 placeholder:text-gray-400 bg-transparent border-none outline-none focus-visible:outline-none text-base md:text-lg font-switzer"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="bg-brand-purple hover:bg-[#8b4fb3] text-white p-3.5 md:p-4 rounded-full transition-[transform,background-color] duration-150 ease-out shadow-md flex items-center justify-center group enabled:active:scale-[0.96] shrink-0"
                >
                  {status === 'success' ? (
                    <Check className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <Mail className="w-6 h-6 group-hover:scale-105 transition-transform duration-150" aria-hidden="true" />
                  )}
                </button>
              </form>

              <div id="newsletter-feedback" role="status" aria-live="polite" className="min-h-[24px]">
                {status === 'error' && (
                  <p className="font-switzer text-sm font-medium text-white bg-black/25 inline-block px-4 py-1 rounded-full">
                    Please enter a valid email address.
                  </p>
                )}
                {status === 'success' && (
                  <p className="font-switzer text-sm font-medium text-white bg-black/20 inline-block px-4 py-1 rounded-full">
                    You’re subscribed! Watch your inbox for Mozza promos.
                  </p>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}