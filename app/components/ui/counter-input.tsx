'use client'

import React, { useId } from 'react'
import { Plus, Minus } from 'lucide-react'

interface CounterInputProps {
  label: string
  value: number
  onChange: (val: number) => void
  min?: number
  max?: number
  className?: string
  accentColor?: string
}

export function CounterInput({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  className = '',
  accentColor = 'bg-brand-purple',
}: CounterInputProps) {
  const inputId = useId()

  const increment = () => {
    if (value < max) onChange(value + 1)
  }

  const decrement = () => {
    if (value > min) onChange(value - 1)
  }

  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div>
        <label htmlFor={inputId} className="block text-xs font-switzer font-medium text-brand-purple mb-1">
          {label}
        </label>
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => {
            const inputValue = e.target.value.replace(/[^0-9]/g, '')
            if (inputValue === '') {
              onChange(min)
              return
            }
            let newValue = parseInt(inputValue, 10)
            if (newValue > max) newValue = max
            if (newValue < min) newValue = min
            onChange(newValue)
          }}
          className="font-switzer font-bold tabular-nums text-gray-800 text-4xl leading-none w-20 bg-transparent border-none p-0 rounded"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-white transition-[transform,opacity,background-color] duration-150 hover:opacity-90 enabled:active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed ${accentColor}`}
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-white transition-[transform,opacity,background-color] duration-150 hover:opacity-90 enabled:active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed ${accentColor}`}
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
