'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
  format,
  addDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isWithinInterval,
  startOfWeek,
  endOfWeek,
  isBefore,
} from 'date-fns'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'

interface DateRangePickerProps {
  onChange?: (range: { from: Date; to: Date }) => void
  className?: string
  accentColor?: string
}

export function DateRangePicker({
  onChange,
  className = '',
  accentColor = 'text-brand-purple',
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [startDate, setStartDate] = useState<Date>(new Date())
  const [endDate, setEndDate] = useState<Date | null>(addDays(new Date(), 7))
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  useEffect(() => {
    if (onChange && startDate && endDate) {
      onChange({ from: startDate, to: endDate })
    }
  }, [startDate, endDate, onChange])

  const handleDateClick = (date: Date) => {
    if (startDate && endDate) {
      setStartDate(date)
      setEndDate(null)
      return
    }

    if (!endDate) {
      if (isBefore(date, startDate)) {
        setStartDate(date)
        return
      }
      if (isSameDay(date, startDate)) {
        return
      }
      setEndDate(date)
      setIsOpen(false)
    }
  }

  const daysInMonth = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth)),
    end: endOfWeek(endOfMonth(currentMonth)),
  })

  const nextMonth = () => setCurrentMonth(addDays(endOfMonth(currentMonth), 1))
  const prevMonth = () => setCurrentMonth(addDays(startOfMonth(currentMonth), -1))

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {/* Trigger buttons (native <button> for keyboard accessibility) */}
      <div className="flex gap-4">
        <button
          type="button"
          aria-expanded={isOpen}
          className="flex-1 text-left cursor-pointer group rounded-xl p-1 -m-1 hover:bg-purple-50/50 transition-colors duration-150"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="block text-xs font-switzer text-gray-500 mb-1">Check-In</span>
          <div className="flex items-center gap-3">
            <CalendarIcon className={`w-6 h-6 ${accentColor} shrink-0`} aria-hidden="true" />
            <span className="font-switzer font-bold tabular-nums text-gray-800 text-lg leading-none">
              {format(startDate, 'dd MMMM')}
            </span>
          </div>
        </button>

        <div aria-hidden="true" className="w-[1px] bg-gray-200 self-end h-10 mb-1" />

        <button
          type="button"
          aria-expanded={isOpen}
          className="flex-1 text-left cursor-pointer group rounded-xl p-1 -m-1 hover:bg-purple-50/50 transition-colors duration-150"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="block text-xs font-switzer text-gray-500 mb-1">Check-out</span>
          <div className="flex items-center gap-3">
            <CalendarIcon className={`w-6 h-6 ${accentColor} shrink-0`} aria-hidden="true" />
            <span className="font-switzer font-bold tabular-nums text-gray-800 text-lg leading-none">
              {endDate ? format(endDate, 'dd MMM') : 'Select Date'}
            </span>
          </div>
        </button>
      </div>

      {/* Dropdown Calendar */}
      {isOpen && (
        <div
          style={{ transformOrigin: 'top left' }}
          className="absolute top-full left-0 mt-4 bg-white rounded-3xl shadow-mozza p-4 z-50 w-[320px] max-w-[90vw] border border-purple-100/80 animate-in fade-in slide-in-from-bottom-2"
        >
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="w-8 h-8 flex items-center justify-center hover:bg-purple-50 rounded-full text-gray-600 hover:text-brand-purple transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="font-plein font-bold text-gray-800">{format(currentMonth, 'MMMM yyyy')}</span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="w-8 h-8 flex items-center justify-center hover:bg-purple-50 rounded-full text-gray-600 hover:text-brand-purple transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d} className="text-center text-xs font-switzer font-medium text-gray-400">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {daysInMonth.map((day, i) => {
              const isSelected = isSameDay(day, startDate) || (endDate ? isSameDay(day, endDate) : false)
              const isInRange = endDate ? isWithinInterval(day, { start: startDate, end: endDate }) : false
              const isCurrentMonth = day.getMonth() === currentMonth.getMonth()

              return (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleDateClick(day)}
                  className={`
                    h-9 w-9 rounded-full flex items-center justify-center text-sm font-switzer tabular-nums transition-colors duration-150
                    ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
                    ${isSelected ? 'bg-brand-purple text-white shadow-md font-semibold' : ''}
                    ${isInRange && !isSelected ? 'bg-brand-purple/10 text-brand-purple font-medium' : ''}
                    ${!isSelected && !isInRange && isCurrentMonth ? 'hover:bg-purple-50' : ''}
                  `}
                >
                  {format(day, 'd')}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
