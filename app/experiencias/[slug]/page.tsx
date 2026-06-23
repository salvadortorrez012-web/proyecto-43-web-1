import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { experiences } from '@/lib/experiences'
import { BUSINESS, SITE_URL } from '@/lib/constants'
import ExperienceDetail from './ExperienceDetail'

// Pre-render estático de las páginas de actividad (mejor para SEO/velocidad)
export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = experiences.find((x) => x.slug === params.slug)
  if (!e) return {}

  const url = `${SITE_URL}/experiencias/${e.slug}`
  const title = `${e.title} — ${e.duration} | desde ${e.price}€`
  const description = `${e.subtitle} ${e.description}`.replace(/\s+/g, ' ').trim().slice(0, 158)
  const image = e.image.startsWith('http') ? e.image : `${SITE_URL}${e.image}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: 'Tenerife Dream Excursions',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default function ExperiencePage({ params }: { params: { slug: string } }) {
  const e = experiences.find((x) => x.slug === params.slug)
  if (!e) notFound()

  const url = `${SITE_URL}/experiencias/${e.slug}`
  const prices = e.pricingTiers && e.pricingTiers.length > 0 ? e.pricingTiers.map((t) => t.price) : [e.price]
  const images = (e.gallery && e.gallery.length > 0 ? e.gallery : [e.image]).map((src) =>
    src.startsWith('http') ? src : `${SITE_URL}${src}`,
  )

  // Datos estructurados → resultados enriquecidos en Google (precio + estrellas)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: e.title,
      description: e.description,
      image: images,
      brand: { '@type': 'Brand', name: BUSINESS.name },
      ...(e.reviewCount > 0
        ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: e.rating,
              reviewCount: e.reviewCount,
            },
          }
        : {}),
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'EUR',
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        offerCount: prices.length,
        availability: 'https://schema.org/InStock',
        url,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: e.title, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ExperienceDetail params={params} />
    </>
  )
}
