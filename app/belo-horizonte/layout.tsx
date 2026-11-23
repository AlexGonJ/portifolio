import type { Metadata } from 'next'
import { SITE_URL, SEO_CONFIG } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Desenvolvimento de Software, Implantação de Sistemas e Criação de Sites em BH | Lexon Digital',
  description:
    'Engenharia de software sob medida, criação e implantação de sistemas web (ERP, CRM, APIs) e criação de sites profissionais em Belo Horizonte e Minas Gerais.',
  keywords: [
    'desenvolvimento de software belo horizonte',
    'desenvolvimento de software bh',
    'engenharia de software belo horizonte',
    'engenharia de software bh',
    'implantação de sistemas belo horizonte',
    'implantacao de sistemas bh',
    'criação de sistemas bh',
    'criar site em belo horizonte',
    'criação de sites belo horizonte',
    'criacao de sites bh',
    'software em belo horizonte',
    'sistema em belo horizonte',
    'desenvolvimento de software minas gerais',
    'criação de sites minas gerais',
    'fábrica de software bh',
    'software house belo horizonte',
    'ti em belo horizonte',
    'informatica em belo horizonte',
  ],
  alternates: {
    canonical: '/belo-horizonte',
  },
  openGraph: {
    title: 'Desenvolvimento de Software, Sistemas e Sites em Belo Horizonte | Lexon Digital',
    description:
      'Engenharia de software personalizada, implantação ágil de sistemas e criação de sites de alta conversão para empresas e indústrias em Belo Horizonte e Minas Gerais.',
    url: '/belo-horizonte',
    type: 'website',
  },
}

export default function BeloHorizonteLayout({ children }: { children: React.ReactNode }) {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/belo-horizonte/#localbusiness`,
    name: 'Lexon Digital — Belo Horizonte e Minas Gerais',
    url: `${SITE_URL}/belo-horizonte`,
    telephone: SEO_CONFIG.contact.phone,
    email: SEO_CONFIG.contact.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Belo Horizonte',
      addressRegion: 'MG',
      addressCountry: 'BR',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Belo Horizonte',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Região Metropolitana de Belo Horizonte',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Minas Gerais',
      },
    ],
    knowsAbout: [
      'Desenvolvimento de Software em Belo Horizonte',
      'Engenharia de Software em BH',
      'Implantação de Sistemas em Belo Horizonte',
      'Criação de Sites em Belo Horizonte',
      'Desenvolvimento de Sistemas Web, E-commerce e APIs',
      'Arquitetura em Nuvem e Plataformas Escaláveis',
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
