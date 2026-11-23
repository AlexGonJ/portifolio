export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lexondigital.com.br'

export const SEO_CONFIG = {
  name: 'Lexon Digital',
  corporateName: 'Lexon Digital — Engenharia de Software, Implantação de Sistemas & Criação de Sites',
  title: 'Lexon Digital — Engenharia de Software, Criação de Sites & Implantação de Sistemas em MG',
  titleTemplate: '%s • Lexon Digital',
  description:
    'Empresa de engenharia de software especializada em desenvolvimento de sistemas sob medida, implantação de sistemas (ERP, CRM, APIs) e criação de sites de alta conversão em Belo Horizonte, Diamantina e Minas Gerais.',
  url: SITE_URL,
  locale: 'pt_BR',
  ogImage: '/og-image.png',
  keywords: [
    // Foco Principal: Engenharia de Software, Sistemas e Sites
    'engenharia de software',
    'desenvolvimento de software',
    'implantação de sistemas',
    'implantacao de sistemas',
    'criação de sistemas',
    'criacao de sistemas',
    'desenvolvimento de sistemas sob medida',
    'criação de sites',
    'criacao de sites',
    'criar site',
    'fábrica de software',
    'software house',
    'software para empresas',
    'sistemas sob medida',
    'criação de sites profissionais',
    'landing pages de alta conversão',
    'desenvolvimento de sites',

    // Foco Regional: Diamantina - MG
    'criar site em diamantina',
    'criação de sites diamantina',
    'criacao de sites diamantina',
    'sistema em diamantina',
    'software em diamantina',
    'criar software em diamantina',
    'implantação de sistemas diamantina',
    'empresa de software diamantina',
    'desenvolvimento de software diamantina',
    'ti em diamantina',
    'informatica em diamantina',
    'agencia de marketing em diamantina',
    'suporte informatica diamantina mg',

    // Foco Regional: Belo Horizonte e Minas Gerais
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
    'sistemas em minas gerais',

    // Serviços Complementares e Tecnologias
    'suporte de ti',
    'suporte de ti belo horizonte',
    'suporte de ti diamantina',
    'serviços de informática bh',
    'agência de marketing belo horizonte',
    'desenvolvedor next.js brasil',
    'desenvolvedor react typescript',
    'chatbots para whatsapp empresas',
    'emissor fiscal em nuvem',
    'sistema erp crm sob medida',
    'sites rápidos com seo'
  ],
  socials: {
    instagram: 'https://www.instagram.com/lexon.digital/',
    linkedin: 'https://www.linkedin.com/company/lexondigital/',
    github: 'https://github.com/lexondigital'
  },
  contact: {
    email: 'contato@lexondigital.com.br',
    commercialEmail: 'comercial@lexondigital.com.br',
    phone: '+55 38 99902-3012',
    whatsapp: '/whatsapp'
  },
  regions: [
    { city: 'Diamantina', state: 'Minas Gerais', country: 'Brasil' },
    { city: 'Belo Horizonte', state: 'Minas Gerais', country: 'Brasil' },
    { state: 'Minas Gerais', country: 'Brasil' }
  ]
}
