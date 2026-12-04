'use client'

import React, { useId } from 'react'
import { ChevronDown } from 'lucide-react'

interface SelectInputProps {
  label: string
  value: string
  options: string[]
  onChange: (val: string) => void
  className?: string
  accentColor?: string
}

export function SelectInput({
  label,
  value,
  options,
  onChange,
  className = '',
}: SelectInputProps) {
  const selectId = useId()

  return (
    <div className={`relative ${className}`}>
      <label htmlFor={selectId} className="block text-xs font-switzer font-medium text-gray-500 mb-1">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full appearance-none bg-brand-purple/10 rounded-xl px-4 py-2.5 pr-10
            font-switzer font-medium text-base sm:text-sm text-gray-800
            border border-transparent hover:border-brand-purple/25
            transition-[border-color,background-color] duration-150
            cursor-pointer
          "
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-purple pointer-events-none"
        />
      </div>
    </div>
  )
}
