'use client'

import Link from 'next/link'
import { TropicalLeaf, MonsteraLeaf } from './svg-assets'

const WORKSHOP_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScm-Yxm_SAbAaLwAcw_qrb2XZHwlxdkGdFF_jJlu_AXdD4HJA/viewform'

export function CTABanner() {
  return (
    <section
      className="relative overflow-hidden px-[clamp(20px,5vw,80px)] py-[clamp(24px,4vw,46px)]"
      style={{ background: 'linear-gradient(180deg, #EEF2EF 0%, #E7ECE8 100%)' }}
    >
      <div className="mx-auto w-full max-w-[1280px]" data-aos="fade-up">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 className="font-serif text-moss mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
            Build Your Nature-Positive Space
          </h2>

          <p className="font-sans font-light text-moss/60 max-w-[620px] mx-auto mb-12 leading-relaxed text-[clamp(1rem,1.35vw,1.25rem)]">
            Whether you are redesigning a room or reimagining an entire rooftop, Mulin Venture
            helps you create spaces that truly nurture through nature.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/consultation"
            className="group rounded-2xl border border-moss/8 bg-white/80 p-7 shadow-[0_10px_24px_rgba(16,28,20,0.06)] backdrop-blur-sm transform-gpu will-change-transform transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-2 hover:border-sage/35 hover:shadow-[0_16px_30px_rgba(16,28,20,0.10)]"
            data-aos="fade-up"
            data-aos-delay="0"
          >
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-moss/12 bg-[#f3f5f1] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-sage/30 group-hover:bg-sage/10">
              <TropicalLeaf className="h-4 w-4 text-sage/75 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:text-sage/90" />
            </span>
            <h3 className="mb-3 font-serif text-[clamp(1.15rem,1.5vw,1.4rem)] text-moss">
              Book a Consultation
            </h3>
            <p className="font-sans font-light leading-relaxed text-moss/65">
              Start with a biophilic design conversation tailored to your goals and your space.
            </p>
          </Link>

          <a
            href={WORKSHOP_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-moss/8 bg-white/80 p-7 shadow-[0_10px_24px_rgba(16,28,20,0.06)] backdrop-blur-sm transform-gpu will-change-transform transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-2 hover:border-gold/40 hover:shadow-[0_16px_30px_rgba(16,28,20,0.10)]"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-moss/12 bg-[#f3f5f1] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-gold/30 group-hover:bg-gold/10">
              <MonsteraLeaf className="h-4 w-4 text-[#8E8A74] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:text-[#7A755F]" />
            </span>
            <h3 className="mb-3 font-serif text-[clamp(1.15rem,1.5vw,1.4rem)] text-moss">Join a Workshop</h3>
            <p className="font-sans font-light leading-relaxed text-moss/65">
              Attend plant art workshops and learn practical biophilic and biodiversity skills.
            </p>
          </a>

          <Link
            href="/services/green-building-rating-system"
            className="group rounded-2xl border border-moss/8 bg-white/80 p-7 shadow-[0_10px_24px_rgba(16,28,20,0.06)] backdrop-blur-sm transform-gpu will-change-transform transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-2 hover:border-moss/25 hover:shadow-[0_16px_30px_rgba(16,28,20,0.10)]"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-moss/12 bg-[#f3f5f1] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-moss/25 group-hover:bg-moss/10">
              <TropicalLeaf className="h-4 w-4 text-moss/60 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:text-moss/75" />
            </span>
            <h3 className="mb-3 font-serif text-[clamp(1.15rem,1.5vw,1.4rem)] text-moss">
              Measure Green Impact
            </h3>
            <p className="font-sans font-light leading-relaxed text-moss/65">
              Request a Green Building Rating assessment to track carbon and biodiversity outcomes.
            </p>
          </Link>
        </div>
      </div>
    </section>
  )
}
