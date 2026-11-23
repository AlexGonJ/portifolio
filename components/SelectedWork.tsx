'use client'

import React from 'react'
import StickyContentWrapper, {
  type StickyContentItem,
} from '@/components/ui/sticky-content-wrapper'
import { useLanguage } from '@/i18n/LanguageContext'

const SELECTED_PROJECTS_PT: StickyContentItem[] = [
  {
    eyebrow: 'Sistema ERP · 2025',
    heading: 'Localiza Multas',
    subheading: 'ERP sob medida + plataforma web de alta conversão.',
    paragraph:
      'Um sistema completo para gestão, rastreamento e automação de recursos de infrações, integrado a um portal institucional que capta clientes todos os dias.',
    list: [
      'Painel ERP com dashboards analíticos em tempo real',
      'Automação de contratos, fluxos e status de processos',
      'Segurança, performance e SEO técnico desde a base',
    ],
    tags: ['Next.js', 'Firebase', 'ERP', 'SEO'],
    link: { href: '/work/localiza-multas', text: 'Ver estudo de caso' },
    image: '/projects/localiza.webp',
    alt: 'Localiza Multas - Sistema ERP e Plataforma Web',
  },
  {
    eyebrow: 'E-commerce Full-Stack · 2026',
    heading: 'Vitrine Masculina',
    subheading: 'Loja virtual headless, rápida e pronta para escalar.',
    paragraph:
      'Engenharia de ponta a ponta: catálogo dinâmico, gestão de estoque e pedidos, e uma experiência de compra sem fricção do primeiro clique ao pagamento.',
    list: [
      'Back-end em Medusa v2 com estoque e pedidos',
      'Checkout transparente com a API do Mercado Pago',
      'Front-end em Next.js com carregamento instantâneo',
    ],
    tags: ['Medusa v2', 'Next.js', 'Mercado Pago'],
    link: { href: '/work/vitrine-masculina', text: 'Explorar o projeto' },
    image: '/projects/vitrine-masculina/hero.webp',
    alt: 'Vitrine Masculina - E-commerce Full-Stack em Next.js e Medusa v2',
  },
  {
    eyebrow: 'SaaS Fiscal · ERP em Nuvem',
    heading: 'Sistema Fiscal',
    subheading: 'Notas, estoque e financeiro em um só lugar.',
    paragraph:
      'Software empresarial implantado para automatizar a rotina tributária e financeira de comércios e prestadores de serviço — acessível de qualquer lugar.',
    list: [
      'Emissão de NF-e, NFC-e e NFS-e integrada à SEFAZ',
      'Importação de XML, controle de estoque e fluxo de caixa',
      'DRE e relatórios gerenciais em tempo real',
    ],
    tags: ['SaaS', 'NF-e', 'DRE', 'Cloud'],
    link: { href: '/servicos/sistema-fiscal', text: 'Conhecer o sistema' },
    image: '/projects/fiscal-desk.webp',
    alt: 'Sistema Fiscal em Nuvem e ERP Empresarial',
  },
  {
    eyebrow: 'Plataforma Web · 2024',
    heading: 'Moda Agency',
    subheading: 'Site sob medida com motion e performance máxima.',
    paragraph:
      'Engenharia front-end avançada, sem templates: transições imersivas guiadas por scroll e notas altas no Google Core Web Vitals.',
    list: [
      'Arquitetura própria em Next.js e TypeScript',
      'Coreografia de interface com GSAP ScrollTrigger',
      'Estrutura semântica otimizada para busca orgânica',
    ],
    tags: ['Next.js', 'TypeScript', 'GSAP'],
    link: { href: '/work/moda-agency', text: 'Ver projeto completo' },
    image: '/projects/moda-home.webp',
    alt: 'Moda Agency - Plataforma Web em Next.js e GSAP',
  },
]

const SELECTED_PROJECTS_EN: StickyContentItem[] = [
  {
    eyebrow: 'ERP System · 2025',
    heading: 'Localiza Multas',
    subheading: 'Custom ERP + high-conversion web platform.',
    paragraph:
      'A complete system to manage, track and automate traffic-appeal workflows, connected to a web portal that brings in new clients every day.',
    list: [
      'ERP dashboard with real-time analytics',
      'Automated contracts, pipelines and case tracking',
      'Security, performance and technical SEO built in',
    ],
    tags: ['Next.js', 'Firebase', 'ERP', 'SEO'],
    link: { href: '/work/localiza-multas', text: 'View case study' },
    image: '/projects/localiza.webp',
    alt: 'Localiza Multas - ERP System and Web Platform',
  },
  {
    eyebrow: 'Full-Stack E-commerce · 2026',
    heading: 'Vitrine Masculina',
    subheading: 'Headless store, fast and ready to scale.',
    paragraph:
      'End-to-end engineering: dynamic catalog, inventory and order management, and a frictionless shopping flow from first click to payment.',
    list: [
      'Medusa v2 back-end for inventory and orders',
      'Transparent checkout with the Mercado Pago API',
      'Next.js storefront with instant loading',
    ],
    tags: ['Medusa v2', 'Next.js', 'Mercado Pago'],
    link: { href: '/work/vitrine-masculina', text: 'Explore project' },
    image: '/projects/vitrine-masculina/hero.webp',
    alt: 'Vitrine Masculina - Full-Stack E-commerce',
  },
  {
    eyebrow: 'Tax SaaS · Cloud ERP',
    heading: 'Tax System',
    subheading: 'Invoices, inventory and finance in one place.',
    paragraph:
      'Business software deployed to automate the tax and financial routine of retailers and service providers — accessible from anywhere.',
    list: [
      'NF-e, NFC-e and NFS-e issuance integrated with SEFAZ',
      'XML import, inventory control and cash flow',
      'Real-time P&L and management reports',
    ],
    tags: ['SaaS', 'NF-e', 'P&L', 'Cloud'],
    link: { href: '/servicos/sistema-fiscal', text: 'Explore system' },
    image: '/projects/fiscal-desk.webp',
    alt: 'Cloud Tax and Enterprise ERP System',
  },
  {
    eyebrow: 'Web Platform · 2024',
    heading: 'Moda Agency',
    subheading: 'Bespoke site with motion and peak performance.',
    paragraph:
      'Advanced front-end engineering, no templates: immersive scroll-driven transitions and top Core Web Vitals scores.',
    list: [
      'Custom Next.js and TypeScript architecture',
      'Interface choreography with GSAP ScrollTrigger',
      'Semantic structure tuned for organic search',
    ],
    tags: ['Next.js', 'TypeScript', 'GSAP'],
    link: { href: '/work/moda-agency', text: 'View full project' },
    image: '/projects/moda-home.webp',
    alt: 'Moda Agency - High-Performance Web Platform',
  },
]

export default function SelectedWork() {
  const { lang } = useLanguage()
  const isEn = lang === 'en'
  const items = isEn ? SELECTED_PROJECTS_EN : SELECTED_PROJECTS_PT

  return (
    <div id="work" className="relative w-full bg-white">
      <StickyContentWrapper
        items={items}
        bgColor="#ffffff"
        label={isEn ? 'Selected Works' : 'Projetos Selecionados'}
      />
    </div>
  )
}
