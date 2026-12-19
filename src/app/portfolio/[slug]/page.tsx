import { notFound } from 'next/navigation'
import { getProjectBySlug, getAdjacentProjects } from '@/lib/db/portfolio'
import { generateProjectSchema, generateProjectMetadata } from '@/lib/seo/schema-generator'
import ProjectDetail from '@/components/portfolio/ProjectDetail'
import ProjectNav from '@/components/portfolio/ProjectNav'
import ScrollProgress from '@/components/portfolio/motion/ScrollProgress'
import Link from 'next/link'
import { cityPageFor } from '@/lib/seo/city-links'

// ── ISR — rebuild each project page every 24 hours ────────────
// On-demand revalidation via: fetch('/api/revalidate?slug=...')
export const revalidate    = 86400
// Allow slugs that weren't known at build time (new projects go live
// on first visit without needing a redeploy)
export const dynamicParams = true

// Return empty array so Next.js doesn't try to pre-build every project
// page at deploy time. At 1,000+ projects that would time out Railway.
// Pages are built on first request and cached as static HTML from then on.
export async function generateStaticParams() {
  return []
}

// ── Pull SEO fields from DB on the first byte ──────────────────
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug }  = await params
  const project   = await getProjectBySlug(slug)
  if (!project) return {}
  return generateProjectMetadata(project)
}

// ── Page ───────────────────────────────────────────────────────
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project  = await getProjectBySlug(slug)

  if (!project || project.status !== 'published') notFound()

  const { prev, next } = await getAdjacentProjects(slug)

  // Full nested @graph JSON-LD: VisualArtwork + Event + Place + Organization + BreadcrumbList
  const jsonLd = generateProjectSchema(project)

  return (
    <>
      {/*
        JSON-LD injected directly into the document — Next.js App Router
        renders this in the HTML <body> but Google reads it from anywhere.
        The script tag appears in the server-rendered HTML on the first byte.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ScrollProgress />
      <ProjectDetail project={project} />
      {/* Every case study links to its city page and the core service, with
          descriptive anchors: these are the pages that rank 8-20 for the
          money keywords and need the internal links most. */}
      <RelatedLinks city={project.city ?? project.exhibition?.city ?? null} />
      <ProjectNav prev={prev} next={next} />
    </>
  )
}

function RelatedLinks({ city }: { city: string | null }) {
  const page = cityPageFor(city)
  const overseas = page?.path.includes('-agency-')
  return (
    <section className="pfx-wrap mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-slate-400">
      Planning a stand like this?{' '}
      {page && (
        <>
          See our{' '}
          <Link href={page.path} className="text-brand-green underline underline-offset-4 hover:text-brand-green-glow">
            {overseas ? `exhibition stall design in ${page.label}` : `exhibition stall designer in ${page.label}`}
          </Link>{' '}
          page, or read about our{' '}
        </>
      )}
      {!page && 'Read about our '}
      <Link href="/services/exhibition-stall-design" className="text-brand-green underline underline-offset-4 hover:text-brand-green-glow">
        exhibition stall design company
      </Link>{' '}
      service and{' '}
      <Link href="/contact" className="text-brand-green underline underline-offset-4 hover:text-brand-green-glow">
        share your brief
      </Link>.
    </section>
  )
}
