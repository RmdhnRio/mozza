import Hero from '@/app/components/site/landing/Hero'
import Section1 from '@/app/components/site/landing/Section_1'
import Section2 from '@/app/components/site/landing/Section_2'
import Section3 from '@/app/components/site/landing/Section_3'
import Section4 from '@/app/components/site/landing/Section_4'
import Section5 from '@/app/components/site/landing/Section_5'
import Section6 from '@/app/components/site/landing/Section_6'
import Footer from '@/app/components/site/landing/Footer'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mozza — Comfortable Place for your Anabul',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <main id="main-content">
        {/* Hero */}
        <Hero />

        {/* Section 1: Services */}
        <Section1 />

        {/* Section 2: Proper Food */}
        <Section2 />

        {/* Section 3: Grooming */}
        <Section3 />

        {/* Section 4: Pet Hotel & Pet Cafe */}
        <Section4 />

        {/* Section 5: Testimonials */}
        <Section5 />

        {/* Section 6: Newsletter */}
        <Section6 />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}