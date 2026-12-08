'use client'

import Image from 'next/image'
import Link from 'next/link'
import { InstagramIcon, FacebookIcon, TikTokIcon } from './svg-assets'
import { getWhatsAppLink } from '@/lib/whatsapp'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Hotel+Harmony+Bistro+Jhamsikhel+Lalitpur'

const serviceLinks = [
  { label: 'Biophilic Design', href: '/services/biophilic-design' },
  { label: 'Landscape & Rooftop Greening', href: '/services/landscape-rooftop-greening-design' },
  { label: 'Green Building Rating', href: '/services/green-building-rating-system' },
  { label: 'Plant Art Workshops', href: '/services/plant-art-workshops' },
  { label: 'Garden Maintenance', href: '/services/garden-maintenance' },
]

const shopLinks = [
  { label: 'All Products', href: '/products' },
  { label: 'Plant Art Products', href: '/products/plant-art-products' },
  { label: 'Kokedama', href: '/products/plant-art-products/kokedama' },
  { label: 'Biodiversity Toolkit', href: '/products/biodiversity-toolkit' },
  { label: 'Custom Orders', whatsapp: true },
]

const companyLinks = [
  { label: 'About Mulin Venture', href: '/about' },
  { label: 'Our Founder', href: '/about/founder' },
  { label: 'Blog', href: '/blog' },
  { label: 'Community', href: '/community' },
  { label: 'Research', href: '/research' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/mulinventure/', Icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1aHW7G3oTv/', Icon: FacebookIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/@muliin_06', Icon: TikTokIcon },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-moss text-white/70">
      <div className="h-px bg-gold/40" />

      <div className="max-w-[1320px] mx-auto px-[clamp(20px,5vw,80px)] pt-16 md:pt-20">
        {/* CTA strip */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-12">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-gold font-sans">
              Start a project
            </p>
            <h2 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
              Bring nature into your space.
            </h2>
            <p className="mt-2 font-sans font-light text-sm text-white/60">
              Book a free consultation, or say hello on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/consultation"
              className="rounded-full bg-gold px-6 py-3 font-sans text-sm font-medium text-moss transition-colors hover:bg-white"
            >
              Book a free consultation
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="h-px bg-white/10 mb-12" />

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/favicon-mulin.png"
                alt="Mulin Venture logo, biophilic design studio in Nepal"
                title="Mulin Venture logo, biophilic design studio in Nepal"
                width={48}
                height={48}
                className="rounded-full object-contain"
              />
              <span className="font-serif font-bold text-xl tracking-[0.12em] text-white">Mulin Venture</span>
            </div>
            <p className="font-serif italic text-gold/80 mb-4">Nurture through Nature</p>
            <p className="font-sans font-light text-sm leading-relaxed mb-6 max-w-sm">
              Environmentally responsible design, living plant systems, and community-centered
              learning that help cities reconnect with nature.
            </p>
            <p className="font-sans text-sm leading-relaxed mb-6 max-w-sm">
              Plant art workshops every Saturday at Hotel Harmony Bistro, Jhamsikhel.{' '}
              <Link href="/services/plant-art-workshops" className="text-gold hover:text-white transition-colors">
                See workshops
              </Link>
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-gold hover:bg-gold hover:text-moss"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-sm hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Column */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold mb-6">
              Shop
            </h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  {'whatsapp' in link && link.whatsapp ? (
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm hover:text-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={'href' in link ? link.href : '#'}
                      className="font-sans text-sm hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-sans text-sm hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-2">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold mb-6">
              Get In Touch
            </h4>
            <div className="space-y-2">
              <p className="font-sans text-sm">Lalitpur, Nepal</p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-sans text-sm hover:text-gold transition-colors"
              >
                Hotel Harmony Bistro, Jhamsikhel · View on map
              </a>
              <a
                href="tel:+9779847519689"
                className="block font-sans text-sm hover:text-gold transition-colors"
              >
                +977 984-7519689
              </a>
              <a
                href="mailto:info@mulinventure.com"
                className="block font-sans text-sm hover:text-gold transition-colors"
              >
                info@mulinventure.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p
          className="-mb-[0.32em] mt-14 text-center font-serif font-bold leading-none tracking-[0.04em] text-white/[0.07]"
          style={{ fontSize: 'clamp(3.5rem, 13vw, 10rem)' }}
        >
          Mulin Venture
        </p>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-[clamp(20px,5vw,80px)] py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-center sm:text-left font-sans text-xs text-white/40">
              © 2026 Mulin Venture. All rights reserved.
              <span className="mx-2">|</span>
              Developed by <a href="https://nirvixtech.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Nirvix Technology</a>
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-sans text-xs text-white/60 hover:text-gold transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
