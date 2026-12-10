'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Leaf, MapPin } from 'lucide-react'
import { Navigation } from '@/components/mulin/navigation'
import { Footer } from '@/components/mulin/footer'
import { PageBreadcrumb } from '@/components/mulin/page-breadcrumb'
import { getWhatsAppLink } from '@/lib/whatsapp'
import { Button } from '@/components/ui/button'

const programs = [
  {
    title: 'Plant Art Workshops',
    text: 'Hands-on sessions where participants create living art, moss frames, terrariums, and botanical arrangements.',
    href: '/services/plant-art-workshops',
  },
  {
    title: 'School Greening Program',
    text: 'We partner with schools to design green roofs, native gardens, and outdoor learning spaces.',
    href: '/services/landscape-rooftop-greening-design',
  },
  {
    title: 'Community Green Spaces',
    text: 'With neighbourhoods, we turn vacant lots and underused areas into community gardens and pocket parks.',
    href: '/services/landscape-rooftop-greening-design',
  },
  {
    title: 'Biophilic Design Talks',
    text: 'Interactive talks on biophilic design, native plants, and sustainable urban living.',
    href: '/services/biophilic-design',
  },
  {
    title: 'Rooftop Garden Installations',
    text: 'We convert rooftops into productive green spaces that cool, insulate, and support biodiversity.',
    href: '/services/landscape-rooftop-greening-design',
  },
  {
    title: 'Biodiversity Awareness Drives',
    text: 'Neighbourhood initiatives on local flora and fauna, and wildlife-friendly gardening.',
    href: '/products/biodiversity-toolkit',
  },
]

const communities: { name: string; detail: string; href?: string }[] = [
  { name: 'KIEC', detail: 'Putalisadak' },
  {
    name: 'Junkiri EduCares',
    detail: 'Plant art and kokedama workshop',
    href: 'https://www.junkirieducares.com.np/',
  },
  { name: 'EcoTracker', detail: 'MOU' },
  { name: 'Hotel Harmony', detail: 'Plant art workshop venue, Jhamsikhel' },
  { name: 'Hult Prize', detail: 'Saraswati Multiple Campus' },
]

const pillars = [
  { label: 'Urban Greening', value: '01' },
  { label: 'Design Education', value: '02' },
  { label: 'Community Spaces', value: '03' },
]

const communityProjects = [
  {
    category: 'School',
    place: 'Vidhya Sagar School',
    title: 'Green Roof & Native Garden Installation',
    body: 'Designed and installed a rooftop green space with native plants, creating an outdoor classroom and cooling the building.',
    tags: ['Green Roof', 'Native Plants', 'Outdoor Classroom'],
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Workshop',
    place: 'Fairyland International School, Budhanilkantha',
    title: 'Moss Art & Terrarium Workshop',
    body: 'Led an interactive plant art workshop where students built their own moss terrariums and learned about biophilic design.',
    tags: ['Moss Art', 'Workshop', 'Hands-on Learning'],
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80',
  },
  {
    category: 'Community',
    place: 'Kathmandu',
    title: 'Pocket Park Transformation',
    body: 'Converted an underused urban plot into a vibrant pocket park with native shrubs, seating, and pollinator-friendly plants.',
    tags: ['Pocket Park', 'Urban Greening', 'Biodiversity'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function CommunityPage() {
  return (
    <>
      <Navigation />
      <main className="bg-[#e9efe8] text-[#1d2c24]">
        <section className="relative min-h-[46svh] overflow-hidden pt-20">
          <PageBreadcrumb segments={['community']} />
          <div
            className="absolute will-change-transform"
            style={{ top: '-20%', bottom: '-20%', left: 0, right: 0 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1920&q=80"
              alt="Community members planting greenery in an urban neighbourhood space"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(155deg,rgba(10,18,9,0.88)_0%,rgba(20,32,18,0.62)_50%,rgba(10,18,9,0.92)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_55%,rgba(5,10,4,0.55)_100%)]" />
          <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pt-4 pb-10 text-center md:px-10">
            <motion.p variants={rise} className="text-xs tracking-[0.24em] text-[#cbdccc] md:text-sm">
              MULIN VENTURE COMMUNITY IMPACT
            </motion.p>
            <motion.h1 variants={rise} className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-[#FFE871] md:text-7xl">
              Deep Roots, Future Leaders.
            </motion.h1>

            <motion.p variants={rise} className="mt-6 max-w-2xl text-base leading-relaxed text-[#ddebe0] md:text-lg">
              We don&apos;t just design green spaces. We build greener communities. Every service you book helps fund plant art workshops, school greening projects, and urban biodiversity initiatives.
            </motion.p>

            <motion.div variants={rise} className="mt-10 flex flex-wrap gap-4">
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#FFBE71] px-7 py-3 text-sm tracking-[0.06em] text-[#454C23] transition-transform duration-300 hover:scale-[1.04]">
                Partner With Us
              </a>
              <Link href="/services" className="rounded-full border border-white/60 px-7 py-3 text-sm tracking-[0.06em] text-white transition-colors duration-300 hover:bg-white hover:text-[#454C23]">
                Our Services
              </Link>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mx-auto grid max-w-6xl gap-4 px-6 py-16 md:grid-cols-3 md:px-10"
        >
          {pillars.map((item) => (
            <motion.div
              key={item.label}
              variants={rise}
              whileHover={{ y: -5 }}
              className="rounded-3xl border border-[#454C23]/20 bg-[#f3f7f1] p-6"
            >
              <p className="text-xs tracking-[0.16em] text-[#737F3C]">FOCUS AREA {item.value}</p>
              <p className="mt-3 font-serif text-3xl text-[#224131] md:text-4xl">{item.label}</p>
            </motion.div>
          ))}
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mx-auto max-w-6xl px-6 pb-4 md:px-10"
        >
          <motion.h2 variants={rise} className="text-center font-serif text-3xl text-[#454C23] md:text-4xl">
            Communities we work with
          </motion.h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((community) => {
              const card = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-2xl leading-tight text-[#223c30]">{community.name}</h3>
                    {community.href ? <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#737F3C]" /> : null}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f5648] md:text-base">{community.detail}</p>
                </>
              )
              const className =
                'block rounded-2xl border border-[#454C23]/15 bg-[#f3f7f1] p-5 transition-colors duration-300 hover:border-[#454C23]/35 hover:bg-[#eef4ec]'

              return (
                <motion.div key={community.name} variants={rise} whileHover={{ y: -4 }}>
                  {community.href ? (
                    <a href={community.href} target="_blank" rel="noopener noreferrer" className={className}>
                      {card}
                    </a>
                  ) : (
                    <div className={className}>{card}</div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-14 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex w-fit rounded-full border border-[#737F3C]/45 bg-[#FFE871] px-4 py-1 text-center text-sm tracking-[0.18em] text-[#737F3C]"
          >
            OUR WORK
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-2 text-center font-serif text-3xl text-[#454C23] md:text-4xl"
          >
            Community Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-[#3f5648] md:text-lg"
          >
            From school green roofs to community pocket parks and plant art workshops, explore the projects we&apos;ve led with schools and communities across Nepal.
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
            className="mt-8 grid gap-4 lg:grid-cols-3"
          >
            {communityProjects.map((project) => (
              <motion.article
                key={project.title}
                variants={rise}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-xl border border-[#454C23]/10 bg-[#f1f5f0]"
              >
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B2F16]/60 via-[#2B2F16]/20 to-transparent" />
                  <div className="absolute left-3 top-3 rounded-full bg-[#454C23] px-3 py-1 text-xs text-white">{project.category}</div>
                  <p className="absolute bottom-3 left-3 flex items-center gap-1.5 text-sm text-white/95">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.place}
                  </p>
                </div>

                <div className="p-4">
                  <h3 className="font-sans text-[1.45rem] font-semibold leading-tight text-[#21362d] md:text-[1.6rem]">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a6254] md:text-base">{project.body}</p>
                  <div className="mt-4 border-t border-[#454C23]/10 pt-3" />
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#dde6de] px-2.5 py-0.5 text-[11px] text-[#355243]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex justify-center"
          >
            <Button
              asChild
              variant="outline"
              className="rounded-full border-[#454C23]/30 bg-[#f6faf5] px-6 text-sm tracking-[0.04em] text-[#454C23] hover:border-[#454C23] hover:bg-[#454C23] hover:text-white"
            >
              <Link href="#projects" className="inline-flex items-center gap-2">
                See All Our Community Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </section>

        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mx-auto max-w-6xl px-6 pt-8 pb-16 md:px-10 md:pt-12 md:pb-24"
        >
          <motion.h2 variants={rise} className="mb-3 text-center font-serif text-3xl md:text-5xl">
            Core community programs
          </motion.h2>
          <motion.p variants={rise} className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#3f5648] md:text-base">
            Our programs focus on hands-on learning, community-led greening, and making biophilic design accessible to everyone.
          </motion.p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <motion.article
                key={program.title}
                variants={rise}
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.2 }}
                className="group rounded-2xl border border-[#454C23]/15 bg-[#f3f7f1] p-5 transition-colors duration-300 hover:border-[#454C23]/35 hover:bg-[#eef4ec] hover:shadow-[0_10px_30px_rgba(32,61,47,0.08)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs tracking-[0.14em] text-[#737F3C]">PROGRAM 0{index + 1}</span>
                  <Leaf className="h-4 w-4 fill-transparent text-[#737F3C] transition-colors duration-300 group-hover:fill-[#737F3C]" />
                </div>
                <h3 className="font-serif text-[1.55rem] leading-tight text-[#223c30]">{program.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3f5648] md:text-base">{program.text}</p>
                <Link href={program.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#737F3C] transition-colors hover:text-[#454C23]">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-6 mb-20 rounded-[2rem] bg-[#1f3f31] px-8 py-12 text-white md:mx-10 md:px-14 md:py-16"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs tracking-[0.16em] text-[#dce7de]"
              >
                JOIN THE MOVEMENT
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-2xl font-serif text-3xl leading-tight md:text-5xl"
              >
                Help us bring more green spaces, plant art workshops, and biophilic design to communities across Nepal.
              </motion.h3>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FFBE71] px-7 py-3 text-sm tracking-[0.06em] text-[#454C23] transition-transform duration-300 hover:scale-[1.04]"
              >
                Get Involved
              </a>
            </motion.div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  )
}
