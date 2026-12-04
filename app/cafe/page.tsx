'use client'

import React, { useState, useMemo, useCallback } from 'react'
import Navbar from '@/app/components/site/landing/Navbar'
import Footer from '@/app/components/site/landing/Footer'
import { HeroSlideShow } from '@/app/components/site/cafe-landing/HeroSlideShow'
import { MenuCtaBanner } from '@/app/components/site/cafe-landing/MenuCtaBanner'
import { TodayHighlight } from '@/app/components/site/cafe-landing/TodayHighlight'
import { CompanionCardsGrid } from '@/app/components/site/cafe-landing/CompanionCardsGrid'
import { CompanionDetail } from '@/app/components/site/cafe-landing/CompanionDetail'
import { DayNavItem, CompanionData } from '@/app/components/site/cafe-landing/cafe-landing-types'
import { getCompanionsForDate } from '@/app/components/site/cafe-landing/companion-data'
import { MozzaSubpageHero } from '@/app/components/site/shared/MotionPrimitives'
import { MOZZA_LAYOUT } from '@/app/styles'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'

export default function CafePage() {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date())
  const [selectedCompanionId, setSelectedCompanionId] = useState<string | null>(null)
  const { scrollTo } = useSmoothScroll()

  const companions = useMemo(
    () => getCompanionsForDate(selectedDate),
    [selectedDate]
  )

  const selectedCompanion = useMemo(() => {
    if (companions.length === 0) return null
    return companions.find((c) => c.id === selectedCompanionId) ?? companions[0]
  }, [companions, selectedCompanionId])

  const handleDaySelect = useCallback((day: DayNavItem) => {
    setSelectedDate(day.date)
    setSelectedCompanionId(null)
  }, [])

  const handleCompanionSelect = (companion: CompanionData) => {
    setSelectedCompanionId(companion.id)
    const detailEl = document.getElementById('companion-detail')
    if (detailEl) {
      scrollTo(detailEl, { offset: -104, duration: 0.9 })
    }
  }

  return (
    <div className={MOZZA_LAYOUT.pageShell}>
      <Navbar variant="light" />

      <main id="main-content">
        <MozzaSubpageHero
          eyebrow="Mozza Pet Cafe"
          title="Meet Our Furry Companions"
          description="Check who’s hanging out at Mozza Pet Cafe today, pick your favorite companion, and enjoy warm coffee & treats together."
        />

        <div className="py-10 md:py-14 space-y-10 md:space-y-14">
          <HeroSlideShow />
          <MenuCtaBanner />
          <TodayHighlight onDaySelect={handleDaySelect} />
          <CompanionCardsGrid
            companions={companions}
            selectedId={selectedCompanion?.id}
            onSelect={handleCompanionSelect}
          />
          <CompanionDetail companion={selectedCompanion} />
        </div>
      </main>

      <Footer />
    </div>
  )
}