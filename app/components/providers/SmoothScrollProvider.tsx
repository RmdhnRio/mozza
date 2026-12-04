'use client'

import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'

type ScrollListener = (scrollY: number) => void

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void
  stop: () => void
  start: () => void
  subscribeScroll: (listener: ScrollListener) => () => void
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  subscribeScroll: () => () => {},
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

function getCurrentScrollY(): number {
  if (typeof window === 'undefined') return 0
  return Math.max(
    window.scrollY || 0,
    document.documentElement?.scrollTop || 0,
    document.body?.scrollTop || 0
  )
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const listenersRef = useRef<Set<ScrollListener>>(new Set())
  const pathname = usePathname()

  const notifyListeners = useCallback((y: number) => {
    listenersRef.current.forEach((listener) => listener(y))
  }, [])

  useEffect(() => {
    const onNativeScroll = () => {
      notifyListeners(getCurrentScrollY())
    }
    window.addEventListener('scroll', onNativeScroll, { passive: true })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('scroll', onNativeScroll)
      }
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    })

    lenisRef.current = lenis

    const onLenisScroll = ({ scroll }: { scroll: number }) => {
      notifyListeners(scroll)
    }
    lenis.on('scroll', onLenisScroll)

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      lenisRef.current = null
      window.removeEventListener('scroll', onNativeScroll)
    }
  }, [notifyListeners])

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : ''
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) {
        requestAnimationFrame(() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -88, duration: 1.0 })
          } else {
            target.scrollIntoView({ behavior: 'auto' })
          }
        })
        return
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    notifyListeners(0)
  }, [pathname, notifyListeners])

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; duration?: number; immediate?: boolean }
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? -88,
          duration: options?.duration ?? 1.1,
          immediate: options?.immediate ?? false,
        })
        return
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target })
      } else if (typeof target === 'string') {
        const el = document.querySelector(target)
        if (el instanceof HTMLElement) {
          const top = el.getBoundingClientRect().top + window.scrollY + (options?.offset ?? -88)
          window.scrollTo({ top })
        }
      } else if (target instanceof HTMLElement) {
        const top = target.getBoundingClientRect().top + window.scrollY + (options?.offset ?? -88)
        window.scrollTo({ top })
      }
    },
    []
  )

  const stop = useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const subscribeScroll = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener)
    listener(getCurrentScrollY())
    return () => {
      listenersRef.current.delete(listener)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollContext.Provider value={{ scrollTo, stop, start, subscribeScroll }}>
        {children}
      </SmoothScrollContext.Provider>
    </MotionConfig>
  )
}
