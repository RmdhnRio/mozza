'use client'

import React, { useState, useRef } from 'react'
import { DayNavItem, generateDayNavItems } from './cafe-landing-types'
import { WeatherIcon } from './WeatherIcons'
import { MOZZA_LAYOUT, MOZZA_TYPOGRAPHY, MOZZA_CONTROLS } from '@/app/styles'

interface TodayHighlightProps {
  onDaySelect?: (day: DayNavItem) => void
  className?: string
}

export const TodayHighlight = ({ onDaySelect, className = '' }: TodayHighlightProps) => {
  const [days] = useState<DayNavItem[]>(() => generateDayNavItems(new Date()))
  const [selectedDay, setSelectedDay] = useState<DayNavItem | null>(
    () => days.find((d) => d.isToday) ?? days[0] ?? null
  )
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleDayClick = (day: DayNavItem) => {
    setSelectedDay(day)
    onDaySelect?.(day)
  }

  const isSelected = (day: DayNavItem) => {
    return selectedDay?.date.getTime() === day.date.getTime()
  }

  return (
    <section id="companion-schedule" className={`w-full ${className}`}>
      <div className={MOZZA_LAYOUT.container}>
        <div className="mb-5">
          <h2 className={`${MOZZA_TYPOGRAPHY.sectionTitle} text-brand-purple`}>
            Weekly Companion Schedule
          </h2>
          <p className="font-switzer text-gray-500 text-sm md:text-base mt-1">
            Pick a day to see which furry friends will be ready to greet you.
          </p>
        </div>

        <div
          ref={scrollRef}
          role="group"
          aria-label="Choose a day of the week"
          className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-3 pt-1 px-1 brand-scroll"
        >
          {days.map((day) => {
            const selected = isSelected(day)
            return (
              <button
                type="button"
                key={day.date.toISOString()}
                data-day-item
                aria-pressed={selected}
                onClick={() => handleDayClick(day)}
                className={`flex-shrink-0 ${MOZZA_CONTROLS.pressable} ${
                  selected
                    ? 'bg-[#FFE7AA] rounded-3xl p-2 min-w-[280px] shadow-mozza-card border border-brand-peach/50'
                    : 'bg-white hover:bg-[#faf8fc] rounded-2xl px-4 py-3 min-w-[74px] border border-[#eceaf0] shadow-sm'
                }`}
              >
                {selected ? (
                  <div className="flex items-center gap-3">
                    <div className="bg-brand-peach rounded-2xl overflow-hidden">
                      <div className="px-4 py-1.5 text-left">
                        <span className="font-plein font-bold text-sm text-gray-900">
                          {day.dayName}
                        </span>
                      </div>
                      <div className="bg-white rounded-tr-xl flex items-stretch">
                        <div className="bg-[#FFF1CE] rounded-tr-xl p-2 flex items-center justify-center">
                          <WeatherIcon condition={day.weather.condition} size={18} />
                        </div>
                        <div className="px-3 py-1.5 flex items-center">
                          <span className="font-switzer text-sm text-gray-700 font-medium tabular-nums">
                            {day.weather.temperature}°C
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="font-switzer text-base md:text-lg text-gray-800 font-semibold tabular-nums ml-auto pr-2">
                      {day.dateNumber} {day.monthName} {day.year}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="font-switzer text-xs font-medium text-gray-500">
                      {day.dayShort}
                    </span>
                    <WeatherIcon condition={day.weather.condition} size={18} />
                    <span className="font-switzer text-xs font-semibold text-gray-700 tabular-nums">
                      {day.dateNumber}
                    </span>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TodayHighlight