import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Services } from '@/components/services'
import { CostCalculator } from '@/components/cost-calculator'
import { Portfolio } from '@/components/portfolio'
import { Process } from '@/components/process'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <Process />
        <WhyChooseUs />
        <Testimonials />
        <CostCalculator />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}