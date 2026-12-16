import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogPost, getBlogSlugs } from '@/lib/blog-data'
import { BlogPostContent } from './blog-post-content'

export const dynamic = 'force-static'

export async function generateStaticParams() {
  const slugs = getBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: { absolute: `${post.seoTitle ?? post.title} | Mulin Venture Nepal` },
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      url: `https://www.mulinventure.com/blog/${slug}`,
      siteName: 'Mulin Venture',
      type: 'article',
      locale: 'en_US',
      images: [{ url: post.image, width: 1200, height: 630, alt: post.alt }],
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      images: [post.image],
    },
    other: {
      'publisher': 'Nirvix Technology',
      'article:publisher': 'Nirvix Technology',
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()
  return <BlogPostContent post={post} />
}
