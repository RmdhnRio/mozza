'use client'

import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'

interface DialogProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
  ariaLabel?: string
}

const emptySubscribe = () => () => {}

export const Dialog = ({
  isOpen,
  onClose,
  children,
  className = '',
  ariaLabel = 'Modal dialog',
}: DialogProps) => {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const { stop, start } = useSmoothScroll()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
      stop()
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus()
      })
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
      if (isOpen) {
        start()
        previousFocusRef.current?.focus()
      }
    }
  }, [isOpen, onClose, stop, start])

  if (!mounted || !isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/55 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      <div
        data-lenis-prevent
        className={`relative bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain shadow-mozza border border-purple-100/80 animate-in zoom-in ${className}`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm hover:bg-purple-50 text-gray-700 hover:text-brand-purple rounded-full transition-[transform,background-color,color] duration-150 z-10 shadow-sm enabled:active:scale-[0.96]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}
