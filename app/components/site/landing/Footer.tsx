'use client'

import Link from 'next/link'

export default function Footer() {
  const footerLinks = {
    mozza: [
      { name: 'Service', href: '/#service' },
      { name: 'Shop', href: '/shop' },
      { name: 'About', href: '/#about' },
      { name: 'Contact', href: '/#contact' },
    ],
    cafe: [
      { name: 'Companions', href: '/cafe' },
      { name: 'Full Menu', href: '/menu' },
      { name: 'Food & Drinks', href: '/menu' },
    ],
    followUs: [
      { name: 'Twitter', href: 'https://twitter.com' },
      { name: 'Instagram', href: 'https://instagram.com' },
      { name: 'Facebook', href: 'https://facebook.com' },
      { name: 'Dribbble', href: 'https://dribbble.com' },
    ],
  }

  return (
    <footer className="bg-white border-t border-[#eceaf0] pt-16 md:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 lg:gap-16 mb-16">
          {/* === Logo Section === */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block rounded-md">
              <span className="font-plein font-bold text-3xl md:text-4xl uppercase tracking-wider bg-gradient-to-r from-brand-peach via-brand-pink to-brand-purple bg-clip-text text-transparent">
                MOZZA
              </span>
            </Link>
            <p className="font-switzer text-gray-500 text-sm leading-relaxed mt-4 max-w-xs [text-wrap:pretty]">
              Comfortable place for your anabul — nutrition, grooming, cozy stays, and a warm pet cafe under one roof.
            </p>
          </div>

          {/* === Mozza Column === */}
          <div className="col-span-1">
            <h3 className="font-plein font-bold text-gray-500 text-base mb-5">Mozza</h3>
            <ul className="flex flex-col gap-3.5">
              {footerLinks.mozza.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-brand-purple transition-colors duration-200 font-switzer text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* === Cafe Column === */}
          <div className="col-span-1">
            <h3 className="font-plein font-bold text-gray-500 text-base mb-5">Cafe</h3>
            <ul className="flex flex-col gap-3.5">
              {footerLinks.cafe.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-brand-purple transition-colors duration-200 font-switzer text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* === Follow Us Column === */}
          <div className="col-span-1">
            <h3 className="font-plein font-bold text-gray-500 text-base mb-5">Follow Us</h3>
            <ul className="flex flex-col gap-3.5">
              {footerLinks.followUs.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-brand-purple transition-colors duration-200 font-switzer text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* === Copyright === */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-100">
          <p className="text-gray-400 font-switzer text-sm">
            © 2025 Mozza. All rights reserved.
          </p>
          <p className="text-gray-400 font-switzer text-sm">
            Made with <span aria-label="love" className="text-brand-pink">♥</span> by Rio Ramadhan
          </p>
        </div>
      </div>
    </footer>
  )
}