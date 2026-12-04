'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useSmoothScroll } from '@/app/components/providers/SmoothScrollProvider'

interface NavbarProps {
  variant?: 'light' | 'dark'
  linkClassName?: string
}

export default function Navbar({
  variant = 'light',
  linkClassName,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { scrollTo, stop, start } = useSmoothScroll()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Pause Lenis background scroll while mobile menu is open & close on Escape
  useEffect(() => {
    if (isMobileMenuOpen) {
      stop()
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsMobileMenuOpen(false)
      }
      window.addEventListener('keydown', onKeyDown)
      return () => {
        start()
        window.removeEventListener('keydown', onKeyDown)
      }
    }
  }, [isMobileMenuOpen, stop, start])

  const navLinks = [
    { name: 'Service', href: '/#service', anchor: '#service' },
    { name: 'Shop', href: '/shop' },
    { name: 'Cafe', href: '/cafe' },
    { name: 'About', href: '/#about', anchor: '#about' },
    { name: 'Contact', href: '/#contact', anchor: '#contact' },
  ]

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { name: string; href: string; anchor?: string }
  ) => {
    setIsMobileMenuOpen(false)
    if (link.anchor) {
      if (pathname === '/') {
        e.preventDefault()
        const target = document.getElementById(link.anchor.replace('#', ''))
        if (target) {
          scrollTo(target, { offset: -88, duration: 1.15 })
        }
      } else {
        e.preventDefault()
        router.push(link.href)
      }
    }
  }

  const isRouteActive = (href: string) => {
    if (href.startsWith('/#')) return false
    if (href === '/cafe' && (pathname === '/cafe' || pathname === '/menu')) return true
    return pathname === href
  }

  return (
    <header>
      {/* Skip to content link (WCAG 2.4.1 / better-accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:bg-brand-purple focus:text-white focus:font-switzer focus:text-sm focus:shadow-lg"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main navigation"
        className={`fixed top-0 left-0 w-full z-[99] transition-[background-color,box-shadow,padding] duration-300 ease-out
          ${scrolled || isMobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(165,109,199,0.08)] py-4 pt-6 md:pt-4'
            : 'bg-white/95 backdrop-blur-md pt-6 pb-4 md:bg-transparent md:backdrop-blur-none md:py-6 md:pt-6 shadow-sm md:shadow-none'
          }
        `}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 md:px-16 lg:px-24">
          {/* === Logo === */}
          <Link
            href="/"
            className="group z-50 whitespace-nowrap shrink-0 rounded-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span
              className={`font-plein font-bold text-2xl md:text-3xl tracking-tight transition-colors duration-300
                ${scrolled || isMobileMenuOpen
                  ? 'text-brand-purple'
                  : variant === 'dark'
                    ? 'text-brand-purple'
                    : 'text-brand-purple md:text-white'
                }`}
            >
              MOZZA
            </span>
          </Link>

          {/* === Desktop Navigation === */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => {
              const active = isRouteActive(link.href)
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    aria-current={active ? 'page' : undefined}
                    className={`font-plein font-medium text-base lg:text-lg whitespace-nowrap shrink-0 transition-colors duration-200 relative group py-1
                      ${linkClassName
                        ? linkClassName
                        : scrolled
                          ? active
                            ? 'text-brand-purple font-semibold'
                            : 'text-gray-600 hover:text-brand-purple'
                          : variant === 'dark'
                            ? active
                              ? 'text-brand-purple font-semibold'
                              : 'text-gray-600 hover:text-brand-purple'
                            : active
                              ? 'text-white font-semibold'
                              : 'text-white/90 hover:text-white'
                      }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full transition-[width] duration-200 ease-out
                        ${active ? 'w-full' : 'w-0 group-hover:w-full'}
                        ${scrolled || variant === 'dark' ? 'bg-brand-purple' : 'bg-white'}
                      `}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* === Mobile Menu Button === */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden z-50 w-10 h-10 flex items-center justify-center rounded-full text-gray-800 hover:bg-purple-50 transition-colors duration-150 enabled:active:scale-[0.96]"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* === Mobile Menu Overlay === */}
          <div
            data-lenis-prevent
            aria-hidden={!isMobileMenuOpen}
            className={`fixed inset-0 top-0 bg-white z-40 flex flex-col items-center justify-center transition-transform duration-300 ease-out md:hidden overscroll-contain
              ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'}
            `}
          >
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link) => {
                const active = isRouteActive(link.href)
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(e, link)}
                      className={`font-plein font-bold text-2xl transition-colors duration-150 ${
                        active ? 'text-brand-purple' : 'text-gray-800 hover:text-brand-purple'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}