import type { Metadata } from 'next'
import { SITE_URL, SEO_CONFIG } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Criação de Sites, Sistemas e Software em Diamantina - MG | Lexon Digital',
  description:
    'Precisa criar site em Diamantina ou implantar um sistema para sua empresa? Desenvolvimento de software sob medida, criação de sites profissionais, sistemas, TI e informática em Diamantina - MG.',
  keywords: [
    'criar site em diamantina',
    'criação de sites diamantina',
    'criacao de sites diamantina',
    'sistema em diamantina',
    'software em diamantina',
    'criar software em diamantina',
    'implantação de sistemas diamantina',
    'empresa de software diamantina',
    'agencia de marketing em diamantina',
    'ti em diamantina',
    'informatica em diamantina',
    'desenvolvedor web diamantina',
    'sistema para loja diamantina',
    'sistema fiscal diamantina',
  ],
  alternates: {
    canonical: '/diamantina',
  },
  openGraph: {
    title: 'Criação de Sites, Sistemas e Software em Diamantina - MG | Lexon Digital',
    description:
      'Soluções completas em criação de sites rápidos, desenvolvimento de sistemas sob medida, software e suporte empresarial em Diamantina e Vale do Jequitinhonha.',
    url: '/diamantina',
    type: 'website',
  },
}

export default function DiamantinaLayout({ children }: { children: React.ReactNode }) {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/diamantina/#localbusiness`,
    name: 'Lexon Digital — Diamantina - MG',
    url: `${SITE_URL}/diamantina`,
    telephone: SEO_CONFIG.contact.phone,
    email: SEO_CONFIG.contact.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Diamantina',
      addressRegion: 'MG',
      postalCode: '39100-000',
      addressCountry: 'BR',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Diamantina',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Vale do Jequitinhonha',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Minas Gerais',
      },
    ],
    knowsAbout: [
      'Criação de Sites em Diamantina',
      'Desenvolvimento de Software em Diamantina',
      'Implantação de Sistemas em Diamantina',
      'Sistemas de Gestão e Automação Comercial',
      'Suporte de TI e Informática em Diamantina',
      'Agência de Marketing e Branding em Diamantina',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
      />
      {children}
    </>
  )
}
