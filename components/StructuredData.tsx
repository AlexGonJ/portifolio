import { SITE_URL, SEO_CONFIG } from '@/lib/seo'

export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SEO_CONFIG.name,
    alternateName: [
      'Lexon Digital — Engenharia de Software, Implantação de Sistemas & Sites',
      'Lexon Digital Software House',
      'Lexon Digital Diamantina e BH',
    ],
    url: SITE_URL,
    logo: `${SITE_URL}/lexon-logo-512.png`,
    image: `${SITE_URL}/og-image.png`,
    description: SEO_CONFIG.description,
    email: SEO_CONFIG.contact.email,
    telephone: SEO_CONFIG.contact.phone,
    priceRange: '$$',
    sameAs: [
      SEO_CONFIG.socials.instagram,
      SEO_CONFIG.socials.linkedin,
      SEO_CONFIG.socials.github,
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Diamantina',
      addressRegion: 'MG',
      postalCode: '39100-000',
      addressCountry: 'BR',
      description: 'Atendimento corporativo e projetos em Diamantina, Belo Horizonte e todo o estado de Minas Gerais',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Diamantina',
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: 'Minas Gerais',
        },
      },
      {
        '@type': 'City',
        name: 'Belo Horizonte',
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: 'Minas Gerais',
        },
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Minas Gerais',
      },
      {
        '@type': 'Country',
        name: 'Brasil',
      },
    ],
    knowsAbout: [
      'Engenharia de Software e Arquitetura de Sistemas',
      'Desenvolvimento de Software Sob Medida',
      'Criação e Implantação de Sistemas Web, ERP e CRM',
      'Criação de Sites Profissionais e Landing Pages de Alta Performance',
      'Desenvolvimento de Software e Sistemas em Belo Horizonte',
      'Criação de Sites e Sistemas em Diamantina',
      'Desenvolvimento de Software em Minas Gerais',
      'Implantação de Sistemas e Integração de APIs',
      'Fábrica de Software e Sistemas Web',
      'Next.js, React e TypeScript',
      'Search Engine Optimization (SEO)',
      'Sistemas Fiscais e Emissão de Notas em Nuvem',
      'Chatbots WhatsApp e Automação de Processos',
      'Suporte de TI e Sustentação de Sistemas',
      'Informática Corporativa para Empresas',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Catálogo de Soluções em Engenharia de Software, Sistemas e Sites',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Engenharia de Software & Desenvolvimento de Sistemas Sob Medida',
            description:
              'Engenharia de software personalizada, sistemas ERP, CRM e plataformas corporativas desenvolvidas sob medida com alta escalabilidade e segurança.',
            url: `${SITE_URL}/servicos/desenvolvimento`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Implantação de Sistemas, Integração de APIs & Automação',
            description:
              'Diagnóstico de processos, modelagem de dados, implantação ágil de sistemas, treinamento de equipe e integrações completas via API em MG.',
            url: `${SITE_URL}/servicos/desenvolvimento#implantacao`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Criação de Sites Profissionais & Landing Pages de Alta Conversão',
            description:
              'Criação de websites institucionais rápidos, responsivos e otimizados para SEO e conversão de clientes em Belo Horizonte, Diamantina e todo o Brasil.',
            url: `${SITE_URL}/servicos/desenvolvimento#sites`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sistema Fiscal de Emissão de Notas em Nuvem',
            description:
              'Emissor de notas fiscais (NF-e, NFS-e) seguro, prático e integrado às secretarias da fazenda para automação de faturamento.',
            url: `${SITE_URL}/servicos/sistema-fiscal`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Automações & Chatbots Inteligentes para WhatsApp',
            description:
              'Atendimento automatizado 24h via WhatsApp para qualificação de leads, agendamentos e suporte integrado a sistemas.',
            url: `${SITE_URL}/servicos/chatbots`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Suporte de TI & Gestão de Informática Empresarial',
            description:
              'Acompanhamento técnico contínuo, manutenção preventiva, infraestrutura e sustentação de sistemas e informática para empresas.',
            url: `${SITE_URL}/servicos/suporte-ti`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Marketing & Imagem (Branding e Design Estratégico)',
            description:
              'Identidade visual de alto padrão, posicionamento de marca, design comercial e estratégias para apoiar marcas e plataformas desenvolvidas.',
            url: `${SITE_URL}/servicos/marketing-imagem`,
          },
        },
      ],
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SEO_CONFIG.name,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: ['pt-BR', 'en'],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Como funciona o desenvolvimento de software sob medida e implantação de sistemas pela Lexon Digital?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Desenvolvemos softwares e sistemas corporativos sob medida (ERP, CRM, plataformas web e SaaS) e realizamos a implantação completa, incluindo diagnóstico de processos, migração segura de dados, integração de APIs e treinamento da sua equipe em Belo Horizonte, Diamantina e todo o Brasil.',
        },
      },
      {
        '@type': 'Question',
        name: 'A Lexon Digital atua com criação de sites e sistemas em Diamantina - MG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. Atendemos empresas, comércios e profissionais em Diamantina e no Vale do Jequitinhonha com criação de sites rápidos, desenvolvimento de software, implantação de sistemas de gestão e fiscal, além de suporte de TI e soluções de marketing digital.',
        },
      },
      {
        '@type': 'Question',
        name: 'Como contratar engenharia de software, sistemas e criação de sites em Belo Horizonte e Minas Gerais?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A Lexon Digital atende empresas em Belo Horizonte e em todo o estado de Minas Gerais com engenharia de software de ponta, desenvolvimento de sistemas sob medida, criação de sites profissionais focados em SEO e implantação ágil com metodologia sob medida.',
        },
      },
      {
        '@type': 'Question',
        name: 'Como funciona a criação de sites profissionais pela Lexon Digital?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Criamos sites institucionais e landing pages de alta conversão arquitetados com Next.js, SEO avançado para ranqueamento no Google, carregamento instantâneo em milissegundos e design responsivo premium.',
        },
      },
      {
        '@type': 'Question',
        name: 'Qual o prazo médio de entrega de um projeto com a Lexon Digital?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O ciclo típico dura entre 2 e 8 semanas, passando pelas etapas de Discovery (imersão no negócio), Arquitetura e Protótipo, Build (engenharia de software e SEO) e Validação/Homologação.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
