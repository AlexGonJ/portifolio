'use client'

import Link from 'next/link'
import { useDiagnosticModal } from './DiagnosticModalContext'
import IsometricBackdrop from './IsometricBackdrop'

export default function FooterSection() {
  const { openDiagnostic } = useDiagnosticModal()

  return (
    <footer
      id="contato-bh"
      className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#11131E] pt-14 font-[var(--font-sans)] text-white lg:pt-20"
    >
      {/* 3D Isometric Cube Wireframe Backdrop */}
      <IsometricBackdrop variant="dark" motif="monolith-beams" position="bottom-right" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Row 1: 3 Navigation Columns (Left) + Direct Diagnostic CTA & Email (Right) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
          {/* 3 Link Columns (Responsive 2-col on small iPhone, 3-col from 420px+) */}
          <div className="grid grid-cols-2 gap-8 min-[420px]:grid-cols-3 sm:gap-10 lg:col-span-6">
            {/* Col 1: Navegação */}
            <div className="flex flex-col gap-2.5 text-[14px] leading-[1.5]">
              <span className="mb-1 text-[12px] font-medium uppercase tracking-wider text-white/50">
                Navegação
              </span>
              <Link href="/" className="py-0.5 text-white/85 hover:text-white">
                Início
              </Link>
              <Link href="/sobre" className="py-0.5 text-white/85 hover:text-white">
                Sobre a Lexon
              </Link>
              <Link href="#servicos" className="py-0.5 text-white/85 hover:text-white">
                Soluções
              </Link>
              <Link href="#projetos" className="py-0.5 text-white/85 hover:text-white">
                Cases Reais
              </Link>
              <Link href="#planos" className="py-0.5 text-white/85 hover:text-white">
                Como Contratar
              </Link>
              <Link href="#duvidas" className="py-0.5 text-white/85 hover:text-white">
                Dúvidas (FAQ)
              </Link>
            </div>

            {/* Col 2: Soluções */}
            <div className="flex flex-col gap-2.5 text-[14px] leading-[1.5]">
              <span className="mb-1 text-[12px] font-medium uppercase tracking-wider text-white/50">
                Soluções
              </span>
              <Link href="/servicos/desenvolvimento" className="py-0.5 text-white/85 hover:text-white">
                Sites &amp; Sistemas Sob Medida
              </Link>
              <Link href="/servicos/chatbots" className="py-0.5 text-white/85 hover:text-white">
                IA &amp; Chatbots WhatsApp
              </Link>
              <Link href="/servicos/sistema-fiscal" className="py-0.5 text-white/85 hover:text-white">
                Emissor Fiscal (NF-e / NFS-e)
              </Link>
              <Link href="/servicos/suporte-ti" className="py-0.5 text-white/85 hover:text-white">
                Suporte de TI Empresarial
              </Link>
              <Link href="/servicos/marketing-imagem" className="py-0.5 text-white/85 hover:text-white">
                Marketing &amp; Branding
              </Link>
            </div>

            {/* Col 3: Canais Oficiais */}
            <div className="col-span-2 flex flex-col gap-2.5 text-[14px] leading-[1.5] min-[420px]:col-span-1">
              <span className="mb-1 text-[12px] font-medium uppercase tracking-wider text-white/50">
                Canais Oficiais
              </span>
              <a
                href="https://www.instagram.com/lexon.digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-0.5 text-white/85 hover:text-white"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/company/lexondigital/"
                target="_blank"
                rel="noopener noreferrer"
                className="py-0.5 text-white/85 hover:text-white"
              >
                LinkedIn
              </a>
              <Link href="/work" className="py-0.5 text-white/85 hover:text-white">
                Portfólio Completo
              </Link>
              <Link href="/diamantina" className="py-0.5 text-white/85 hover:text-white">
                Diamantina - MG
              </Link>
            </div>
          </div>

          {/* Right: Direct Diagnostic CTA + Maintained Official Email */}
          <div className="flex flex-col items-start lg:col-span-6 lg:items-end">
            <div className="w-full lg:max-w-[540px]">
              <span className="mb-2.5 block text-[12px] font-medium uppercase tracking-wider text-white/55">
                Pronto para destravar o próximo nível?
              </span>

              <button
                type="button"
                onClick={() =>
                  openDiagnostic({
                    pillar: 'geral',
                    subject: 'Diagnóstico Comercial via Rodapé',
                  })
                }
                className="group mb-7 inline-flex min-h-[46px] h-[46px] cursor-pointer items-center gap-3 rounded-[2px] bg-white pl-4 pr-1.5 text-[14px] font-medium text-[#11131E] transition-all hover:bg-[#EFEFF2]"
              >
                <span>Iniciar Diagnóstico no WhatsApp</span>
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[1px] bg-[#11131E] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </button>

              <span className="mb-1.5 block text-[13px] font-normal text-white/55">
                Ou envie um e-mail direto:
              </span>
              <a
                href="mailto:contato@lexondigital.com.br"
                className="inline-block break-all font-[var(--font-display)] text-[21px] font-medium leading-[1.15] tracking-[-0.03em] text-white underline decoration-[#D4A243]/60 decoration-2 underline-offset-8 transition-colors hover:text-white/80 sm:text-[28px] lg:text-[34px]"
              >
                contato@lexondigital.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: 3 Horizontal Metadata Blocks */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-[13px] leading-[1.5] sm:flex-row sm:items-center lg:mt-20 lg:text-[13.5px]">
          <div>
            <div className="font-medium text-white/90">Belo Horizonte &amp; Minas Gerais</div>
            <div className="text-white/55">Seg a Sex • 09:00 às 18:00 BRT</div>
          </div>

          <div className="sm:text-center">
            <div className="font-medium text-white/90">
              Sites de Alta Conversão · IA no WhatsApp · Sistemas Sob Medida · Marketing &amp; Branding
            </div>
            <div className="text-[12px] uppercase tracking-wider text-white/50">
              ATENDIMENTO EM TODO O BRASIL
            </div>
          </div>

          <div className="sm:text-right">
            <div className="font-medium text-white/90">Consultoria &amp; Engenharia Direta</div>
            <div className="text-white/55">Projetos sob escopo &amp; soluções recorrentes</div>
          </div>
        </div>

        {/* Row 3: Bottom Display Brand Name & Legal Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 pb-10 sm:flex-row sm:items-end lg:mt-16 lg:pb-12">
          <div>
            <div className="font-[var(--font-display)] text-[36px] font-semibold leading-none tracking-[-0.035em] text-white sm:text-[46px] lg:text-[56px]">
              Lexon Digital
            </div>
            <p className="mt-3 text-[13px] text-white/55">
              © {new Date().getFullYear()} Lexon Digital. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-6 text-[13px] text-white/60">
            <Link href="/politica-de-privacidade" className="py-1 hover:text-white">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
