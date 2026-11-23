import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Engenharia de Software, Implantação de Sistemas & Criação de Sites • Lexon Digital',
  description:
    'Desenvolvimento de software sob medida, criação e implantação de sistemas (ERP, CRM, APIs) e criação de sites profissionais em Belo Horizonte, Diamantina e Minas Gerais.',
  keywords: [
    'engenharia de software',
    'desenvolvimento de software sob medida',
    'implantação de sistemas',
    'implantacao de sistemas bh',
    'criação de sistemas',
    'fábrica de software',
    'software house',
    'criação de sites',
    'criação de sites profissionais',
    'desenvolvimento de software belo horizonte',
    'implantação de sistemas belo horizonte',
    'criação de sites belo horizonte',
    'software diamantina',
    'sistema em diamantina',
    'criar site em diamantina',
    'desenvolvedor next.js',
    'erp sob medida',
    'crm personalizado',
  ],
  alternates: {
    canonical: '/servicos/desenvolvimento',
  },
  openGraph: {
    title: 'Engenharia de Software, Implantação de Sistemas & Sites • Lexon Digital',
    description:
      'Engenharia de software personalizada, implantação ágil de sistemas e criação de sites de alta conversão para empresas em Belo Horizonte, Diamantina e Minas Gerais.',
    url: '/servicos/desenvolvimento',
  },
}

export default function DesenvolvimentoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
