/**
 * Mozza Unified Design System (TypeScript Style Presets)
 *
 * Single source of truth derived from the Main Landing Page (Home).
 * Every subpage (/cafe, /menu, /shop) imports these layout, surface,
 * typography, control, and motion tokens so all routes share one cohesive feel.
 */

export const MOZZA_LAYOUT = {
  /** Primary page canvas matching Home */
  pageShell: 'min-h-screen bg-white text-[#171717] selection:bg-brand-purple/20',
  /** Standard content container matching Navbar, Footer, and Home sections */
  container: 'max-w-7xl mx-auto px-6 md:px-16 lg:px-24',
  /** Standard vertical section spacing */
  section: 'py-12 md:py-20',
  sectionCompact: 'py-8 md:py-12',
} as const;

export const MOZZA_TYPOGRAPHY = {
  /** Expressive display headings (Plein Bold, balanced wrap, tight tracking) */
  pageTitle:
    'font-plein font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-[-0.02em] [text-wrap:balance]',
  sectionTitle:
    'font-plein font-bold text-2xl md:text-3xl lg:text-[2.25rem] leading-[1.15] tracking-[-0.015em] [text-wrap:balance]',
  cardTitle:
    'font-plein font-bold text-lg leading-[1.25] text-gray-900',
  body:
    'font-switzer text-gray-600 text-base md:text-lg leading-relaxed [text-wrap:pretty]',
  bodySm:
    'font-switzer text-gray-500 text-sm leading-relaxed [text-wrap:pretty]',
  price:
    'font-switzer font-bold tabular-nums',
  meta:
    'font-switzer text-xs text-gray-500 tabular-nums',
} as const;

export const MOZZA_SURFACES = {
  /** Signature white Mozza card matching Home Section 1 & Section 4 */
  card:
    'bg-white rounded-3xl border border-[#eceaf0] shadow-mozza-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:shadow-mozza-card-hover hover:-translate-y-1',
  /** Featured halo surface matching Home Section 2 & Section 5 */
  haloPanel:
    'bg-white rounded-[2rem] md:rounded-[2.5rem] border border-purple-100/70 shadow-mozza',
  /** Soft lavender-tinted surface for detail panels & banners */
  softPanel:
    'bg-[#faf8fc] rounded-3xl border border-purple-100/80',
  /** Warm peach-tinted surface for cafe & promo callouts */
  warmPanel:
    'bg-[#fff8eb] rounded-3xl border border-brand-peach/30',
} as const;

export const MOZZA_CONTROLS = {
  /** Standard pill search input matching Home newsletter & form inputs (16px on mobile to prevent iOS zoom) */
  searchInput:
    'w-full pl-12 pr-4 py-3 bg-white border border-[#eceaf0] rounded-full text-base sm:text-sm font-switzer text-gray-900 placeholder:text-gray-400 shadow-sm transition-[border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30 focus-visible:border-brand-purple',
  /** Consistent press scale (0.96 over 150ms ease-out per better-motion, disabled excluded) */
  pressable:
    'transition-[transform,background-color,color,box-shadow,border-color] duration-150 ease-out enabled:active:scale-[0.96] disabled:opacity-50 disabled:cursor-not-allowed',
  /** Primary pill action button */
  primaryPill:
    'inline-flex items-center justify-center gap-2 rounded-full font-switzer font-semibold whitespace-nowrap shrink-0 transition-[transform,background-color,box-shadow,filter] duration-200 ease-out enabled:active:scale-[0.96]',
  /** Filter tab button */
  filterTabActive:
    'bg-brand-purple text-white shadow-md shadow-brand-purple/25',
  filterTabInactive:
    'bg-[#f5f3f7] text-gray-600 hover:bg-purple-50 hover:text-brand-purple',
} as const;

export const MOZZA_MOTION = {
  /** Smooth spring with bounce: 0 (better-motion principle) */
  spring: { type: 'spring' as const, duration: 0.4, bounce: 0 },
  springFast: { type: 'spring' as const, duration: 0.3, bounce: 0 },
  easeOut: [0.16, 1, 0.3, 1] as const,
  viewport: { once: true, amount: 0.15 } as const,
} as const;
