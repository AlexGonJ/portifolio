'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { trackPixelEvent } from '@/lib/pixel'
import IsometricBackdrop from './IsometricBackdrop'

const SOLUTION_OPTIONS = [
  'Site Institucional ou Landing Page de Alta Conversão',
  'E-commerce / Loja Virtual Completa',
  'Atendimento com IA no WhatsApp',
  'Lexon Agendamento Online (Clínicas, Barbearias e Serviços)',
  'Lexon Emissor Fiscal (NF-e / NFS-e / XML)',
  'Sistema Sob Medida (CRM, ERP, Painel ou Integrações)',
  'Marketing & Branding (Logo, Placas, Banners e Tráfego Pago)',
  'Diagnóstico Geral — Quero ajuda para avaliar meu cenário',
] as const

const FAQ_ITEMS = [
  {
    q: 'Onde o site ou sistema fica hospedado?',
    a: 'Hospedagem, domínio e contas ficam em nome do cliente e tem total suporte na primeira implementação. Caso contratado planos de manutenção podem ficar sob os cuidados da Lexon Digital.'
  },
  {
    q: 'Há cobrança de mensalidade nos projetos?',
    a: 'Para Sites, Landing Pages, E-commerces e Sistemas Sob Medida, o desenvolvimento é fechado por projeto. Mensalidades existem apenas se você contratar nossas soluções prontas em nuvem (como Lexon Agendamento, IA no WhatsApp ou Emissor Fiscal) ou um plano opcional de evolução e suporte contínuo.',
  },
  {
    q: 'Quanto tempo leva para colocar tudo no ar?',
    a: 'Soluções prontas como o Lexon Agendamento, Emissor Fiscal e fluxos de IA no WhatsApp entram em operação entre 3 e 10 dias úteis. Sites institucionais e lojas levam em média de 2 a 4 semanas, enquanto sistemas sob medida variam conforme o tamanho da operação.',
  },
  {
    q: 'Vocês integram com o WhatsApp, ERP ou sistema que já usamos hoje?',
    a: 'Sim. Avaliamos suas ferramentas atuais logo na primeira conversa e conectamos formulários, catálogos, bancos de dados, meios de pagamento, WhatsApp e SEFAZ para evitar retrabalho da sua equipe.',
  },
  {
    q: 'E se minha equipe tiver dúvidas depois que o projeto for entregue?',
    a: 'Toda entrega inclui treinamento prático em vídeo ou ao vivo para sua equipe operar com autonomia, além de período de garantia técnica e suporte pelo WhatsApp durante esse periodo.',
  },
]

function formatBrPhone(value: string): string {
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('55') && digits.length >= 12) {
    digits = digits.slice(2)
  }
  digits = digits.slice(0, 11)
  if (digits.length === 0) return ''
  if (digits.length <= 2) return `(${digits}`
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export default function DirectContactSection() {
  const [selectedSolution, setSelectedSolution] = useState<string>(SOLUTION_OPTIONS[0])
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [waLink, setWaLink] = useState('')
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')

    const waText = [
      'Olá Alex! Preenchi o formulário direto no site da Lexon Digital:',
      `• Nome: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`,
      `• Solução de interesse: ${selectedSolution}`,
      ...(message.trim() ? [`• Contexto: ${message.trim()}`] : []),
    ].join('\n')

    const generatedWa = `https://wa.me/5538999023012?text=${encodeURIComponent(waText)}`
    setWaLink(generatedWa)

    trackPixelEvent(
      'Lead',
      {
        content_name: selectedSolution,
        content_category: 'DirectContactSection',
        currency: 'BRL',
      },
      false
    )

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: company.trim() ? `${name.trim()} — ${company.trim()}` : name.trim(),
          email: email.trim() || 'contato-direto@lexondigital.com.br',
          phone: `+55 ${phone.trim()}`,
          service: selectedSolution,
          message: message.trim() || 'Solicitação enviada pela seção de contato direto.',
        }),
      })
    } catch {
      // Silent fallback
    }

    setStatus('success')
  }

  return (
    <section
      id="contato-direto"
      className="relative w-full overflow-hidden border-t border-black/[0.06] py-20 font-[var(--font-sans)] text-[#0D0D0D] lg:py-28"
      style={{
        background: 'linear-gradient(180deg, #EFEFF2 0%, #F5F5F7 56%, #FAFAFA 100%)',
      }}
    >
      {/* 3D Isometric Cube Wireframe Backdrop */}
      <IsometricBackdrop variant="light" motif="swiss-blueprint" position="bottom-left" flipX />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* TOP BLOCK: Direct Contact Formulary */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-[#0F1117]/55">
              <span className="h-1.5 w-1.5 rounded-none bg-[#9F7625]" />
              Contato Direto
            </span>

            <h2 className="mt-3 font-[var(--font-display)] text-[28px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0D0D0D] sm:text-[36px] lg:text-[44px]">
              Vamos estruturar o
              <br />
              <span className="font-normal text-[#0D0D0D]/52">próximo passo da sua empresa.</span>
            </h2>

            <p className="mt-5 max-w-[430px] text-[15.5px] leading-[1.68] text-[#0D0D0D]/70">
              Preencha ao lado em menos de um minuto para registrarmos seu escopo, ou chame
              diretamente no WhatsApp se preferir mandar um áudio.
            </p>

            <div className="mt-10 border-l-2 border-[#9F7625]/55 pl-5">
              <div className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#8A641B]">
                Atendimento Direto no WhatsApp
              </div>
              <p className="mt-1.5 text-[14.5px] text-[#0F1117]/72">
                Resposta rápida em horário comercial por quem realmente executa o projeto.
              </p>
              <a
                href="https://wa.me/5538999023012?text=Ol%C3%A1%20Alex!%20Vim%20pelo%20site%20da%20Lexon%20Digital%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex min-h-[44px] h-[44px] items-center gap-3 rounded-[2px] bg-[#0F1117] pl-4 pr-1.5 text-[14px] font-medium text-white transition-all hover:bg-[#1B202C]"
              >
                <span>Conversar no WhatsApp</span>
                <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[1px] bg-white text-[#0F1117] transition-transform duration-200 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="rounded-[4px] bg-white p-6 shadow-[0_24px_60px_rgba(17,19,30,0.06)] ring-1 ring-black/[0.06] sm:p-9 lg:col-span-7 lg:p-11">
            {status === 'success' ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-[20px] text-[#0F1117]">
                  ✓
                </div>
                <h3 className="mt-4 font-[var(--font-display)] text-[24px] font-medium tracking-[-0.02em] text-[#0F1117]">
                  Solicitação registrada com sucesso.
                </h3>
                <p className="mx-auto mt-2 max-w-[440px] text-[15px] leading-[1.65] text-[#0F1117]/68">
                  Recebemos seus dados. Se quiser agilizar nossa conversa agora mesmo, clique abaixo
                  para abrir seu resumo direto no WhatsApp.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] h-[46px] items-center gap-2 rounded-[2px] bg-[#0F1117] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1B202C]"
                  >
                    <span>Adiantar Conversa no WhatsApp →</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle')
                      setMessage('')
                    }}
                    className="inline-flex min-h-[46px] h-[46px] cursor-pointer items-center rounded-[2px] border border-black/15 px-4 text-[14px] font-medium text-[#0F1117]/80 hover:bg-black/5 hover:text-[#0F1117]"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label
                    htmlFor="direct-solution"
                    className="mb-2 block text-[13.5px] font-medium text-[#0F1117]/80"
                  >
                    Qual solução você busca para sua empresa?
                  </label>
                  <div className="relative">
                    <select
                      id="direct-solution"
                      value={selectedSolution}
                      onChange={(e) => setSelectedSolution(e.target.value)}
                      className="h-12 w-full appearance-none rounded-[2px] border border-black/15 bg-[#FAFAFC] pl-4 pr-10 text-[16px] text-[#0F1117] transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                    >
                      {SOLUTION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-white text-[#0D0D0D]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/55"
                    >
                      ▾
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="direct-name"
                      className="mb-2 block text-[13.5px] font-medium text-[#0D0D0D]/80"
                    >
                      Seu nome *
                    </label>
                    <input
                      id="direct-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Ricardo Almeida"
                      className="h-12 w-full rounded-[2px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0F1117] placeholder:text-[#0F1117]/35 transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="direct-company"
                      className="mb-2 block text-[13.5px] font-medium text-[#0F1117]/80"
                    >
                      Empresa ou segmento
                    </label>
                    <input
                      id="direct-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nome da empresa"
                      className="h-12 w-full rounded-[2px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0F1117] placeholder:text-[#0F1117]/35 transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="direct-phone"
                      className="mb-2 block text-[13.5px] font-medium text-[#0F1117]/80"
                    >
                      WhatsApp com DDD *
                    </label>
                    <input
                      id="direct-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatBrPhone(e.target.value))}
                      placeholder="(31) 99999-9999"
                      className="h-12 w-full rounded-[2px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0F1117] placeholder:text-[#0F1117]/35 transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="direct-email"
                      className="mb-2 block text-[13.5px] font-medium text-[#0F1117]/80"
                    >
                      E-mail (opcional)
                    </label>
                    <input
                      id="direct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="h-12 w-full rounded-[2px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0F1117] placeholder:text-[#0F1117]/35 transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="direct-message"
                    className="mb-2 block text-[13.5px] font-medium text-[#0F1117]/80"
                  >
                    Descreva brevemente o que você precisa hoje
                  </label>
                  <textarea
                    id="direct-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte em poucas linhas seu objetivo ou gargalo atual..."
                    className="w-full rounded-[2px] border border-black/15 bg-[#FAFAFC] p-4 text-[16px] text-[#0F1117] placeholder:text-[#0F1117]/35 transition-colors focus:border-[#0F1117] focus:outline-none sm:text-[15px]"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-[13px] text-[#0F1117]/55">
                    Ao enviar, você concorda com nossa{' '}
                    <Link
                      href="/politica-de-privacidade"
                      className="underline decoration-black/25 underline-offset-4 hover:text-[#0F1117]"
                    >
                      Política de Privacidade
                    </Link>
                    .
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex min-h-[46px] h-[46px] w-full shrink-0 cursor-pointer items-center justify-between gap-3 rounded-[2px] bg-[#0F1117] pl-5 pr-1.5 text-[14px] font-medium text-white transition-all hover:bg-[#1B202C] sm:w-auto"
                  >
                    <span>Enviar Solicitação</span>
                    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[1px] bg-white text-[#0F1117] transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* BOTTOM BLOCK: FAQ */}
        <div id="duvidas" className="mt-24 grid grid-cols-1 items-start gap-10 lg:mt-32 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-[#0F1117]/55">
              <span className="h-1.5 w-1.5 rounded-none bg-[#9F7625]" />
              Perguntas Frequentes
            </span>

            <h2 className="mt-3 font-[var(--font-display)] text-[28px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0D0D0D] sm:text-[36px] lg:text-[42px]">
              Respostas diretas
              <br />
              <span className="font-normal text-[#0D0D0D]/52">antes de avançarmos.</span>
            </h2>

            <p className="mt-4 max-w-[420px] text-[15px] leading-[1.68] text-[#0D0D0D]/68 sm:text-[15.5px]">
              Transparência total sobre prazos, propriedade do código, integrações e suporte
              pós-entrega.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08] bg-white/70 px-4 backdrop-blur-sm sm:px-6 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div key={item.q} className="py-5 lg:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-6 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-[var(--font-display)] tabular-nums text-[13px] font-medium text-[#8A641B]">
                        0{idx + 1}
                      </span>
                      <span className="font-[var(--font-display)] text-[17px] font-medium leading-[1.35] text-[#0F1117] transition-colors group-hover:text-[#0F1117]/75 sm:text-[18.5px]">
                        {item.q}
                      </span>
                    </div>

                    <span
                      className={`text-[20px] font-light leading-none text-[#0F1117]/60 transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#9F7625]' : 'group-hover:text-[#0F1117]'
                        }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pl-8 pr-4 text-[15px] leading-[1.68] text-[#0D0D0D]/72 sm:pr-10 sm:text-[15.5px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
