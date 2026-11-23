import { TranslatorProps } from './en'

export const pt: TranslatorProps = {
  nav: {
    about: 'Sobre',
    services: 'Serviços',
    projects: 'Projetos',
    contact: 'Contato',
    menu: 'Menu',
    socials: 'Redes Sociais',
  },
  hero: {
    eyebrow: 'Engenharia de Software, Sistemas & Criação de Sites — Lexon Digital',
    title1: 'Marcas que vendem mais começam com',
    title2: 'decisões que convertem',
    description:
      'Engenharia de software sob medida, criação e implantação de sistemas empresariais e criação de sites de alta conversão para empresas em Belo Horizonte, Diamantina e Minas Gerais.',
    ctaEyebrow: 'Próximo passo',
    ctaLabel: 'Solicitar orçamento',
    ctaSecondaryLabel: 'Ver projetos',
    hint: 'Mova o cursor pela forma',
    hintTouch: 'Toque na forma',
    scrollText: 'Scroll',
    whatsappTooltip: 'Fale conosco',
  },
  about: {
    title:
      'Engenharia de software sob medida, implantação de sistemas e criação de sites profissionais para empresas que buscam liderança e escala.',
    description:
      'A Lexon Digital é uma empresa de engenharia de software que desenvolve e implanta sistemas web personalizados (ERP, CRM, SaaS), integrações de APIs e sites rápidos otimizados para o Google. Com atuação estratégica em Belo Horizonte, Diamantina e todo o estado de Minas Gerais, também oferecemos suporte de TI e posicionamento digital como apoio completo à sua operação.',
    ctaText: 'Conheça nosso processo',
    availableText: 'Estrutura de Agência',
  },
  services: {
    label: 'Serviços & Soluções',
    title: 'O que construímos para sua empresa.',
    description:
      'Soluções completas em engenharia de software, criação de sistemas, desenvolvimento de sites e tecnologia focadas em eficiência operacional e vendas.',
    items: [
      {
        title: 'Engenharia de Software & Criação de Sistemas',
        description:
          'Desenvolvimento de software sob medida, sistemas web corporativos, ERP, CRM e plataformas escaláveis projetadas para os fluxos exclusivos da sua empresa.',
        details: ['Sistemas Web & Software Sob Medida', 'Implantação de Sistemas e APIs', 'Arquitetura Escalável e Segura', 'Atendimento em BH, Diamantina e MG'],
        link: '/servicos/desenvolvimento',
        isExternal: false
      },
      {
        title: 'Criação de Sites & E-commerce de Alta Conversão',
        description:
          'Websites institucionais de alta velocidade, lojas virtuais e landing pages projetadas para converter visitantes em clientes e ranquear no Google.',
        details: ['Criação de Sites Profissionais', 'Otimização Avançada para SEO Google', 'E-commerces & Lojas Virtuais', 'Landing Pages de Alta Conversão'],
        link: '/servicos/desenvolvimento#sites',
        isExternal: false
      },
      {
        title: 'Sistema Fiscal de Emissão de Notas',
        description:
          'Emissor de notas fiscais prático e seguro, integrado com as secretarias da fazenda para agilizar o faturamento do seu negócio.',
        details: ['Emissão simplificada', 'Armazenamento seguro em nuvem', 'Integração contábil'],
        link: '/servicos/sistema-fiscal',
        isExternal: false
      },
      {
        title: 'Lexon Agendamento',
        description:
          'Plataforma completa de agendamento online para clínicas, salões e profissionais autônomos. Reduza faltas e organize sua agenda.',
        details: ['Lembretes automáticos (WhatsApp)', 'Gestão de equipe e horários', 'Pagamento antecipado'],
        link: 'https://lexonagendamento.vercel.app/',
        isExternal: true
      },
      {
        title: 'Automações & Chatbots Inteligentes',
        description:
          'Atendimento automatizado 24h via WhatsApp e site. Responda clientes, qualifique leads e venda no piloto automático.',
        details: ['Atendimento simultâneo', 'Integração com sistemas', 'Scripts focados em vendas'],
        link: '/servicos/chatbots',
        isExternal: false
      },
      {
        title: 'Suporte de TI & Sustentação de Sistemas',
        description:
          'Acompanhamento técnico especializado, sustentação contínua de software, consultoria em informática e manutenção para infraestruturas empresariais.',
        details: ['Sustentação de Sistemas & Servidores', 'Suporte de TI Corporativo', 'Atendimento em Diamantina, BH e Brasil'],
        link: '/servicos/suporte-ti',
        isExternal: false
      },
      {
        title: 'Marketing & Posicionamento Digital',
        description:
          'Soluções completas de design estratégico, identidade visual, branding e produção de conteúdo visual para fortalecer marcas e impulsionar vendas.',
        details: ['Branding & Identidade Visual', 'Design Estratégico & Redes', 'Comunicação Visual Integrada'],
        link: '/servicos/marketing-imagem',
        isExternal: false
      },
    ],
    ctaText: 'Solicitar orçamento',
  },
  selectedWork: {
    label: 'Projetos Selecionados',
    moreWork: 'Ver mais',
    view: 'VER',
    projects: [
      { title: 'Plataforma Web', meta: 'Website e Sistema ERP — 2025' },
      { title: 'Identidade de Marca', meta: 'Branding e Design — 2024' },
      { title: 'Plataforma Web Editorial', meta: 'Website e Animações GSAP — 2024' },
    ],
  },
  motionShowcase: {
    meta1: 'Estratégia & execução',
    meta2: '03 Pilares — 05 Cases Reais',
    kicker: 'O que eu faço por você • Projetos Selecionados',
    heading: 'Entrega estratégica provada por projetos reais.',
    subhead:
      'Alterne entre os projetos de cada pilar para visualizar a execução ao vivo ou clique para abrir o estudo de caso completo.',
    casesLabel: 'Projetos selecionados neste pilar',
    viewCase: 'Ver case',
    viewCursor: 'VER',
    moreWork: 'Ver todos os 05 projetos',
    bottomNote:
      'Web, branding e marketing digital alinhados a um único objetivo: mais receita para o seu negócio.',
    slides: [
      {
        id: '01',
        eyebrow: 'Webdesign, Sistemas & E-commerce',
        title: 'Sites, lojas e sistemas feitos para converter.',
        description:
          'Arquitetura rápida, SEO e experiência de alto padrão para transformar cliques em clientes.',
        accent: 'Performance, SEO e conversão',
        cases: [
          {
            title: 'Localiza Multas',
            role: 'Plataforma Web & ERP',
            year: '2025',
            tags: ['Next.js', 'ERP', 'SEO'],
            href: '/work/localiza-multas',
          },
          {
            title: 'Vitrine Masculina',
            role: 'E-commerce Full-Stack',
            year: '2026',
            tags: ['Medusa v2', 'Checkout', 'Next.js'],
            href: '/work/vitrine-masculina',
          },
        ],
      },
      {
        id: '02',
        eyebrow: 'Branding & Identidade Visual',
        title: 'Marcas que vendem antes da primeira palavra.',
        description:
          'Identidade visual, tipografia e fachada comercial construídas para transmitir valor premium.',
        accent: 'Marca, posicionamento e valor',
        cases: [
          {
            title: 'Dra. Aline Gonçalves',
            role: 'Identidade de Marca',
            year: '2026',
            tags: ['Branding', 'Identidade', 'Estratégia'],
            href: '/work/aline-goncalves',
          },
          {
            title: 'Rebranding Via Bike',
            role: 'Marca & Fachada 3D',
            year: '2026',
            tags: ['Rebranding', 'Fachada', 'Sinalização'],
            href: '/work/via-bike',
          },
        ],
      },
      {
        id: '03',
        eyebrow: 'Direção Criativa & Marketing Visual',
        title: 'Direção visual que transforma atenção em receita.',
        description:
          'Plataformas editoriais imersivas, audiovisual e campanhas pensadas para despertar desejo.',
        accent: 'Motion, conteúdo e vendas',
        cases: [
          {
            title: 'Moda Agency',
            role: 'Plataforma Editorial & GSAP',
            year: '2026',
            tags: ['Editorial', 'GSAP', 'Next.js'],
            href: '/work/moda-agency',
          },
          {
            title: 'Via Bike — Campanha',
            role: 'Audiovisual & Campanha',
            year: '2026',
            tags: ['Vídeo', 'Campanha', 'Direção'],
            href: '/work/via-bike',
          },
        ],
      },
    ],
  },
  editorialBreak: {
    label: 'Nossa filosofia',
    track1: 'DESIGN QUE VENDE • ',
    track2: 'MARCAS QUE CRESCEM • ',
    track3: 'RESULTADOS REAIS • ',
    statement1: 'Não é só bonito.',
    statement2: 'É lucrativo.',
    support:
      'Antes de qualquer pixel, eu avalio o seu negócio. Cada projeto nasce de uma análise estratégica, do posicionamento da marca à operação da equipe. O resultado é uma solução sob medida: design que vende, sistemas que organizam e ferramentas que fazem sua empresa funcionar melhor.',
  },
  contact: {
    label: 'Próximo passo',
    title1: 'Seu crescimento',
    title2: 'começa aqui',
    asideLead:
      'Pronto para ter um site que converte, uma marca que vende e um posicionamento digital que gera resultado? Vamos conversar.',
    asideMeta1: 'Brasil / Remoto',
    asideMeta2: 'Resposta em até 24h',
  },
  resultCards: {
    cards: [
      { number: '60+', label: 'Projetos que geraram resultado' },
      { number: '+32%', label: 'Crescimento médio com design estratégico' },
      { number: '3x', label: 'Média de aumento em conversão' },
      { number: '5+', label: 'Anos transformando negócios' },
    ],
  },
  contactForm: {
    namePlaceholder: 'Qual o seu nome?',
    emailPlaceholder: 'Seu endereço de e-mail',
    phonePlaceholder: 'Telefone / WhatsApp com DDD',
    serviceLabel: 'Qual serviço você precisa?',
    serviceWebsite: 'Website / Sistema',
    serviceBranding: 'Branding',
    serviceMarketing: 'Marketing',
    serviceOther: 'Outro',
    messagePlaceholder: 'Qual desafio do seu negócio posso resolver?',
    submit: 'Enviar mensagem',
    sending: 'Enviando...',
    success: 'Mensagem enviada com sucesso!',
    error: 'Ocorreu um erro. Tente novamente.',
    trust24h: 'Resposta em até 24h',
    orWhatsapp: 'ou converse direto',
    phoneOrWhatsappLabel: 'Telefone & WhatsApp direto',
    whatsappLabel: 'Chamar no WhatsApp',
  },
  faq: {
    label: 'Detalhes',
    title: 'Perguntas frequentes.',
    questions: [
      {
        q: 'Como funciona o desenvolvimento de software sob medida e implantação de sistemas?',
        a: 'Desenvolvemos sistemas empresariais personalizados (ERP, CRM, SaaS, plataformas de gestão e integrações de APIs) e realizamos toda a implantação: diagnóstico da sua rotina, migração de dados de planilhas/legados, parametrização e treinamento completo da equipe.',
      },
      {
        q: 'Por que investir em software sob medida e criação de sites profissionais?',
        a: 'Sistemas e sites sob medida não possuem restrições de ferramentas prontas e são desenvolvidos exatamente para a sua regra de negócio. Além de evitar mensalidades por usuário, garantem carregamento instantâneo, alto posicionamento no Google (SEO) e taxas superiores de conversão.',
      },
      {
        q: 'A Lexon Digital atende empresas em Belo Horizonte e Diamantina - MG?',
        a: 'Sim! Atuamos com presença estratégica em Belo Horizonte (BH), Diamantina e em todo o estado de Minas Gerais no desenvolvimento de software, criação de sites e implantação de sistemas, além de atendimento a clientes em todo o Brasil.',
      },
      {
        q: 'A Lexon Digital desenvolve software e também faz sites e suporte de TI?',
        a: 'Sim. Nosso core business é a Engenharia de Software, Implantação de Sistemas e Criação de Sites de Alta Performance. Como suporte complementar à sua operação, fornecemos sustentação contínua de TI, infraestrutura em nuvem e soluções de posicionamento visual.',
      },
      {
        q: 'Qual é o prazo médio de entrega de um projeto com a Lexon Digital?',
        a: 'Projetos costumam durar entre 2 e 8 semanas, divididos em fases estruturadas: Discovery (imersão no negócio), Arquitetura e Protótipo funcional, Build (engenharia de software e SEO) e Homologação com suporte contínuo.',
      },
    ],
    ctaText: 'Dúvidas resolvidas? Vamos conversar',
  },
  testimonials: {
    label: 'Depoimentos',
    title: 'O que dizem sobre o trabalho.',
    ctaText: 'Quer resultados assim?',
    items: [
      {
        quote: 'A Lexon Digital entregou muito mais do que um site — entregou uma ferramenta de vendas. Nosso tráfego orgânico triplicou e a taxa de conversão subiu 47% no primeiro mês.',
        name: 'Joanna Dias',
        role: 'Advogada — Escritório Joanna Dias',
      },
      {
        quote: 'Nosso site antigo era genérico e não transmitia confiança. Depois do rebranding e do novo site, começamos a fechar clientes maiores e a cobrar mais pelo nosso serviço.',
        name: 'Rafael Martins',
        role: 'CEO — De Olho Multas',
      },
      {
        quote: 'Profissionalismo e visão estratégica. A equipe da Lexon não só entende de tecnologia e design, entende de negócio. Cada decisão técnica e visual foi justificada com lógica de conversão.',
        name: 'Camila Souza',
        role: 'Diretora de Marketing — VIA Express',
      },
    ],
  },
  footer: {
    topLine1: 'Engenharia de software, sistemas e sites de alta performance',
    topLine2: 'Disponível em Belo Horizonte, Diamantina e todo o Brasil',
    kicker: 'Último passo',
    title1: 'SEU RESULTADO',
    title2: 'COMEÇA NA PRÓXIMA',
    title3: 'CONVERSA',
    copy:
      'Enquanto você pensa, seu concorrente já está investindo em tecnologia e presença digital. Engenharia de software e sites otimizados são a diferença entre crescer ou ficar para trás.',
    orbOrbit: 'SOLICITE UM ORÇAMENTO • SOLICITE UM ORÇAMENTO •',
    orbEyebrow: 'Começar um projeto',
    orbLabel: 'Fale conosco',
    orbMeta: 'Resposta em até 24h',
    localTime: 'Hora local',
    privacyPolicy: 'Política de Privacidade',
    cookieSettings: 'Preferências de Cookies',
  },
  socialLinks: [
    { label: 'Instagram', url: 'https://www.instagram.com/lexon.digital/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/lexondigital/' },
    { label: 'WhatsApp', url: '/whatsapp' },
  ],
  cookieConsent: {
    title: 'Valorizamos sua privacidade',
    description:
      'Utilizamos cookies essenciais para o funcionamento do site e, com seu consentimento, cookies de marketing e análise (como o Pixel da Meta) para personalizar sua experiência e mensurar anúncios, em conformidade com a LGPD.',
    acceptAll: 'Aceitar Todos',
    rejectNonEssential: 'Rejeitar Opcionais',
    customize: 'Personalizar',
    savePreferences: 'Salvar Preferências',
    privacyLinkText: 'Saiba mais na nossa Política de Privacidade',
    preferencesTitle: 'Central de Preferências de Cookies',
    preferencesDesc:
      'Gerencie suas escolhas de privacidade. Scripts e pixels de terceiros (Pixel da Meta) permanecem desativados até que você forneça seu consentimento.',
    essentialTitle: 'Estritamente Necessários',
    essentialDesc:
      'Indispensáveis para a navegação, segurança, integridade e armazenamento das suas preferências. Não podem ser desativados.',
    analyticsTitle: 'Análise & Desempenho',
    analyticsDesc:
      'Ajudam a entender como os visitantes navegam no site para aprimorarmos a experiência de uso de forma anônima.',
    marketingTitle: 'Marketing & Pixels de Terceiros (Meta)',
    marketingDesc:
      'Ativa o Pixel da Meta (Facebook/Instagram) para mensurar conversões de campanhas, registrar interações (como cliques para o WhatsApp) e exibir anúncios personalizados.',
    alwaysActive: 'Sempre Ativo',
    close: 'Fechar',
  },
}
