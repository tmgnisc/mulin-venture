'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/mulin/navigation'
import { Footer } from '@/components/mulin/footer'
import { ArrowRight } from '@/components/mulin/svg-assets'
import { JsonLd } from '@/components/seo/structured-data'
import { PageBreadcrumb } from '@/components/mulin/page-breadcrumb'
import { blogPosts } from '@/lib/blog-data'
import type { BlogPost } from '@/lib/blog-data'

const SITE_URL = 'https://www.mulinventure.com'

const authorPhotos: Record<string, string> = {
  'Monica Neupane': '/Profile Founder.jpg',
  'Sudip Pradhan': '/team-sudip-pradhan.jpg',
}

export function BlogPostContent({ post }: { post: BlogPost }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? Math.min(100, (el.scrollTop / total) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const authorPhoto = authorPhotos[post.author]
  const [copied, setCopied] = useState(false)
  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const shareText = encodeURIComponent(`${post.title} ${postUrl}`)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  const renderInline = (line: string, keyPrefix: string) => {
    const regex = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
    const parts: React.ReactNode[] = []
    let lastIndex = 0
    let match: RegExpExecArray | null
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index))
      }
      if (match[1]) {
        parts.push(
          <strong key={`${keyPrefix}-bold-${match.index}`} className="font-semibold text-ink">
            {match[1]}
          </strong>
        )
      } else if (match[2]) {
        const href = match[3]
        const isExternal = /^https?:\/\//.test(href)
        parts.push(
          <a
            key={`${keyPrefix}-link-${match.index}`}
            href={href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="text-sage underline hover:text-sage-dark transition-colors"
          >
            {match[2]}
          </a>
        )
      }
      lastIndex = match.index + match[0].length
    }
    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex))
    }
    return parts.length > 0 ? parts : line
  }

  const contentBlocks: React.ReactNode[] = []
  const tocHeadings: { id: string; text: string }[] = []
  {
    let listItems: string[] = []
    let firstParagraph = true
    let inFaq = false
    let pendingQuestion: string | null = null
    let pendingAnswers: React.ReactNode[] = []
    const flushFaq = (key: string) => {
      if (!pendingQuestion) return
      const question = pendingQuestion
      const answers = pendingAnswers
      pendingQuestion = null
      pendingAnswers = []
      contentBlocks.push(
        <details key={key} className="group mb-3 rounded-2xl border border-border-sage bg-white px-5 py-4 shadow-sm transition-colors hover:border-sage/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-[17px] font-semibold text-ink">
            {question}
            <span className="shrink-0 text-xl leading-none text-sage transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="pt-3">{answers}</div>
        </details>
      )
    }
    const flushList = (key: string) => {
      if (listItems.length === 0) return
      const items = listItems
      listItems = []
      contentBlocks.push(
        <ul key={key} className="my-7 list-disc space-y-3 pl-6 marker:text-sage">
          {items.map((item, j) => (
            <li key={j} className="font-sans text-[17px] leading-[1.8] text-ink-soft">
              {renderInline(item, `li-${key}-${j}`)}
            </li>
          ))}
        </ul>
      )
    }
    post.content.split('\n').forEach((line, i) => {
      if (line.startsWith('## ')) {
        flushList(`ul-${i}`)
        flushFaq(`faq-${i}`)
        const headingText = line.slice(3)
        const headingId = headingText
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
        tocHeadings.push({ id: headingId, text: headingText })
        inFaq = headingText === 'Frequently asked questions'
        contentBlocks.push(
          <h2 key={i} id={headingId} className="mb-5 mt-14 scroll-mt-28 border-l-4 border-sage pl-4 font-serif text-2xl leading-snug text-ink first:mt-0 md:text-[1.85rem]">
            {headingText}
          </h2>
        )
        return
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        flushList(`ul-${i}`)
        if (inFaq) {
          flushFaq(`faq-${i}`)
          pendingQuestion = line.slice(2, -2)
          return
        }
        contentBlocks.push(
          <p key={i} className="mb-2 mt-6 font-sans text-[17px] font-semibold text-ink">
            {line.slice(2, -2)}
          </p>
        )
        return
      }
      if (line.startsWith('- ')) {
        listItems.push(line.slice(2))
        return
      }
      if (line.trim() === '') {
        flushList(`ul-${i}`)
        flushFaq(`faq-${i}`)
        return
      }
      const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
      if (imageMatch) {
        flushList(`ul-${i}`)
        flushFaq(`faq-${i}`)
        contentBlocks.push(
          <figure key={i} className="my-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border-sage/50 shadow-sm">
              <Image src={imageMatch[2]} alt={imageMatch[1]} title={imageMatch[1]} fill className="object-cover" />
            </div>
            <figcaption className="mt-3 font-sans text-xs leading-relaxed text-ink-soft/60">
              {imageMatch[1]}
            </figcaption>
          </figure>
        )
        return
      }
      flushList(`ul-${i}`)
      if (inFaq && pendingQuestion) {
        pendingAnswers.push(
          <p key={i} className="mb-3 font-sans text-[17px] leading-[1.8] text-ink-soft last:mb-0">
            {renderInline(line, `faqa-${i}`)}
          </p>
        )
        return
      }
      const isFirst = firstParagraph
      firstParagraph = false
      contentBlocks.push(
        <p
          key={i}
          className={`mb-6 font-sans text-[17px] leading-[1.8] text-ink-soft ${
            isFirst
              ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-sage'
              : ''
          }`}
        >
          {renderInline(line, `p-${i}`)}
        </p>
      )
    })
    flushList('ul-end')
    flushFaq('faq-end')
  }
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: new Date(post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Nirvix Technology',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo-mulin.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
  }
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2)

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[60] h-[3px] bg-linear-to-r from-sage to-gold"
        style={{ width: `${progress}%` }}
      />
      <Navigation />
      <main>
        <JsonLd data={articleSchema} />
        {/* Hero */}
        <section className="relative pt-20 pb-16 md:pb-20 overflow-hidden bg-moss">
          <PageBreadcrumb segments={['blog', post.slug]} />
          <div className="absolute inset-0 opacity-20">
            <Image src={post.image} alt={post.alt} title={post.alt} fill className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-moss via-moss/80 to-moss/60" />
          <div className="relative mx-auto max-w-[1320px] px-[clamp(20px,5vw,80px)]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs text-gold/70 hover:text-gold transition-colors mb-6"
              >
                ← Back to Blog
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-sans">
                {post.category}
              </span>
              <span className="w-px h-3 bg-gold/30" />
              <span className="text-[10px] text-white/50 font-sans">By {post.author}</span>
              <span className="w-px h-3 bg-gold/30" />
              <span className="text-[10px] text-white/50 font-sans">{post.date}</span>
              <span className="w-px h-3 bg-gold/30" />
              <span className="text-[10px] text-white/50 font-sans">{post.readTime}</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-4xl font-serif text-white leading-[1.08]"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              {post.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/75"
            >
              {post.excerpt}
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-cream py-16 md:py-20">
          <div className="mx-auto max-w-[1320px] px-[clamp(20px,5vw,80px)]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="aspect-[16/10] md:aspect-[21/9] relative rounded-2xl overflow-hidden mb-10 border border-border-sage/50 shadow-sm">
                <Image src={post.image} alt={post.alt} title={post.alt} fill className="object-cover" />
              </div>
            </motion.div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="prose prose-sm min-w-0 max-w-none"
              style={{
                '--tw-prose-body': 'var(--ink-soft)',
                '--tw-prose-headings': 'var(--ink)',
                '--tw-prose-links': 'var(--sage)',
                '--tw-prose-bold': 'var(--ink)',
                '--tw-prose-quotes': 'var(--ink)',
                '--tw-prose-quote-borders': 'var(--sage)',
              } as React.CSSProperties}
            >
              <div className="flex items-center gap-3 pb-8 mb-8 border-b border-border-sage">
                {authorPhoto ? (
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <Image src={authorPhoto} alt={post.author} title={post.author} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-full bg-sage/20 flex items-center justify-center text-sage text-xs font-medium">
                    {post.author.split(' ').map((n) => n[0]).join('')}
                  </div>
                )}
                <div>
                  <p className="font-sans text-sm text-ink font-medium">{post.author}</p>
                  <p className="font-sans text-xs text-ink-soft/60">{post.date} · {post.readTime}</p>
                </div>
              </div>
              {contentBlocks}
            </motion.article>
            {tocHeadings.length >= 3 && (
              <aside className="order-first lg:order-none">
                <nav className="rounded-2xl border border-border-sage bg-cream-dark/50 p-6 lg:sticky lg:top-28">
                  <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-sage">
                    In this article
                  </p>
                  <ul className="space-y-1">
                    {tocHeadings.map((h, index) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="flex gap-3 rounded-lg px-2 py-2 font-sans text-sm leading-snug text-ink-soft transition-colors hover:bg-white hover:text-sage"
                        >
                          <span className="shrink-0 text-xs font-semibold text-sage/70">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{h.text}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}
            </div>

            {/* Workshop CTA */}
            <div className="mt-14 rounded-2xl bg-moss px-7 py-9 md:flex md:items-center md:justify-between md:gap-10 md:px-10">
              <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Make something living</p>
              <h2 className="mt-3 font-serif text-2xl leading-snug text-white md:text-3xl">
                Try it yourself in Lalitpur
              </h2>
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/75">
                Join a plant art workshop, or book a consultation for your team or space.
              </p>
              </div>
              <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 md:mt-0">
                <Link
                  href="/services/plant-art-workshops"
                  className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
                >
                  Explore workshops
                </Link>
                <Link
                  href="/consultation"
                  className="rounded-full border border-white/50 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Book a consultation
                </Link>
              </div>
            </div>

            {/* Share / Navigate */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-12 pt-8 border-t border-border-sage">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium uppercase tracking-[0.18em] text-ink-soft/60">
                  Share
                </span>
                <button
                  onClick={copyLink}
                  className="rounded-full border border-border-sage bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage"
                >
                  {copied ? 'Copied' : 'Copy link'}
                </button>
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-sage bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-sage bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage"
                >
                  Facebook
                </a>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-sage hover:text-sage-dark transition-colors font-medium"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-cream-dark py-[clamp(60px,8vw,100px)]">
            <div className="mx-auto max-w-[1320px] px-[clamp(20px,5vw,80px)]">
              <h2
                className="font-serif text-ink mb-10"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
              >
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-border-sage bg-cream transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={related.image}
                        alt={related.alt}
                        title={related.alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-sage font-sans">
                        {related.category}
                      </span>
                      <h3 className="font-serif text-ink leading-snug mt-1 group-hover:text-sage transition-colors">
                        {related.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-ink-soft">
                        {related.excerpt}
                      </p>
                      <p className="font-sans text-xs text-ink-soft/60 mt-3">
                        {related.date} · {related.readTime}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
