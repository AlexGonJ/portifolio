import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lexon Digital — Design, Sites, IA & Sistemas Sob Medida',
  description:
    'Estúdio de engenharia web, design estratégico, automação com IA no WhatsApp e sistemas sob medida para empresas em crescimento.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
