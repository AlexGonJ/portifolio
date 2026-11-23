'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function FooterSection() {
  return (
    <footer className="relative w-full overflow-hidden bg-black pt-14 text-white lg:pt-20">
      {/* Subtle Diagonal Iridescent Ribbons in Bottom-Right */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-0 h-[380px] w-[70%] opacity-55">
        <Image
          src="/belo-horizonte/hero-ribbons.webp"
          alt=""
          fill
          sizes="800px"
          className="scale-110 -scale-y-100 object-cover object-right-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Row 1: 3 Navigation Columns (Left) + Large Underlined Email (Right) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
          {/* 3 Link Columns */}
          <div className="grid grid-cols-3 gap-6 sm:gap-10 lg:col-span-6">
            {/* Col 1: Navegação */}
            <div className="flex flex-col gap-1.5 text-[11px] leading-[1.45] lg:text-[12px]">
              <span className="mb-2 text-[10px] font-normal text-white/40 lg:text-[11px]">
                Navegação
              </span>
              <Link href="/belo-horizonte" className="text-white/80 hover:text-white">
                Início
              </Link>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Serviços
              </Link>
              <Link href="#projetos" className="text-white/80 hover:text-white">
                Projetos
              </Link>
              <Link href="#metricas" className="text-white/80 hover:text-white">
                Sobre
              </Link>
              <Link href="#planos" className="text-white/80 hover:text-white">
                Planos
              </Link>
            </div>

            {/* Col 2: Serviços */}
            <div className="flex flex-col gap-1.5 text-[11px] leading-[1.45] lg:text-[12px]">
              <span className="mb-2 text-[10px] font-normal text-white/40 lg:text-[11px]">
                Serviços
              </span>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Estratégia Digital
              </Link>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Criação de Sites BH
              </Link>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Desenvolvimento SEO
              </Link>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Software Sob Medida
              </Link>
              <Link href="#servicos" className="text-white/80 hover:text-white">
                Automação &amp; Analytics
              </Link>
            </div>

            {/* Col 3: Redes Sociais */}
            <div className="flex flex-col gap-1.5 text-[11px] leading-[1.45] lg:text-[12px]">
              <span className="mb-2 text-[10px] font-normal text-white/40 lg:text-[11px]">
                Redes Sociais
              </span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white"
              >
                LinkedIn
              </a>
              <Link href="/whatsapp" className="text-white/80 hover:text-white">
                WhatsApp
              </Link>
              <Link href="/work" className="text-white/80 hover:text-white">
                Portfólio
              </Link>
              <Link href="/#contato" className="text-white/80 hover:text-white">
                Contato
              </Link>
            </div>
          </div>

          {/* Right: Giant Underlined Email CTA */}
          <div className="flex flex-col items-start lg:col-span-6 lg:items-end">
            <div className="w-full lg:max-w-[540px]">
              <span className="mb-2.5 block text-[10px] font-normal text-white/40 lg:text-[11px]">
                Fale Conosco
              </span>
              <a
                href="mailto:lexondigitalbr@gmail.com"
                className="inline-block break-all text-[22px] font-medium leading-[1.12] tracking-[-0.03em] text-white underline decoration-white/60 decoration-2 underline-offset-8 transition-colors hover:text-white/80 sm:text-[32px] lg:text-[38px] xl:text-[42px]"
              >
                lexondigitalbr@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: 3 Horizontal Metadata Blocks */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/5 pt-8 text-[10.5px] leading-[1.45] sm:flex-row sm:items-center lg:mt-24 lg:text-[11.5px]">
          <div>
            <div className="font-medium text-white/85">Belo Horizonte — MG</div>
            <div className="text-white/45">Seg a Sex • 09:00 às 18:00 BRT</div>
          </div>

          <div className="sm:text-center">
            <div className="font-medium text-white/85">Engenharia de Software, Sistemas &amp; Sites</div>
            <div className="uppercase tracking-wider text-white/45">MINAS GERAIS &amp; GLOBAL</div>
          </div>

          <div className="sm:text-right">
            <div className="font-medium text-white/85">Atendimento Comercial Direto</div>
            <div className="text-white/45">Belo Horizonte &amp; Região Metropolitana</div>
          </div>
        </div>

        {/* Row 3: Bottom Display Brand Name & Legal Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 pb-8 sm:flex-row sm:items-end lg:mt-16 lg:pb-12">
          <div>
            <div className="text-[36px] font-semibold leading-none tracking-[-0.035em] text-white sm:text-[46px] lg:text-[56px]">
              Lexon Digital
            </div>
            <p className="mt-3 text-[10.5px] text-white/45">
              © {new Date().getFullYear()} Lexon Digital. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-6 text-[10.5px] text-white/50">
            <Link href="/politica-de-privacidade" className="hover:text-white/80">
              Política de Privacidade
            </Link>
            <Link href="/#contato" className="hover:text-white/80">
              Termos &amp; Condições
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
