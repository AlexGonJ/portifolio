'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import AnimatedContent from '@/components/AnimatedContent'
import { trackPixelEvent } from '@/lib/pixel'

const OPTIONS = [
  'Site ou Landing Page',
  'E-commerce / Loja Online',
  'IA no WhatsApp & Agenda',
  'Emissor Fiscal (NF-e / NFS-e)',
  'Sistema Sob Medida (CRM / ERP)',
  'Ainda estou avaliando',
] as const

const FAQS = [
  {
    q: 'O site e o código ficam em nome da minha empresa?',
    a: 'Sim, 100%. Domínio, contas, banco de dados e código-fonte são propriedade da sua empresa, sem fidelidade forçada.',
  },
  {
    q: 'Existe cobrança de mensalidade?',
    a: 'Sites, lojas e sistemas sob medida têm valor fechado de projeto (sem taxa por usuário). Mensalidades existem apenas nas soluções prontas em nuvem (IA no WhatsApp, Agendamento e Fiscal) ou manutenção opcional.',
  },
  {
    q: 'Qual é o prazo médio de entrega?',
    a: 'Soluções prontas (Agendamento, IA e Fiscal) entram no ar em 3 a 10 dias úteis. Sites e lojas levam de 2 a 4 semanas.',
  },
  {
    q: 'Como funciona o suporte após a entrega?',
    a: 'Entregamos treinamento prático para sua equipe, garantia técnica integral e atendimento direto pelo WhatsApp.',
  },
]

function maskPhone(val: string): string {
  let d = val.replace(/\D/g, '')
  if (d.startsWith('55') && d.length >= 12) d = d.slice(2)
  d = d.slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export default function V2ClosingSection() {
  const [solution, setSolution] = useState<string>(OPTIONS[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)
  const [waHref, setWaHref] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const msg = [
      'Olá Alex! Preenchi o contato rápido na página da Lexon Digital:',
      `• Nome: ${name.trim()}`,
      `• Interesse: ${solution}`,
      ...(notes.trim() ? [`• Resumo: ${notes.trim()}`] : []),
    ].join('\n')

    const url = `https://wa.me/5538999023012?text=${encodeURIComponent(msg)}`
    setWaHref(url)

    trackPixelEvent('Lead', { content_name: solution, currency: 'BRL' }, false)

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        email: 'contato-v2@lexondigital.com.br',
        phone: `+55 ${phone.trim()}`,
        service: solution,
        message: notes.trim() || 'Contato enviado pela página V2.',
      }),
    }).catch(() => {})

    setSent(true)
  }

  return (
    <section
      id="contato"
      className="w-full border-t border-black/[0.07] bg-white pt-24 pb-14 font-[var(--font-sans)] text-[#0A0A0C] lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* TOP: Clean Direct Contact Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimatedContent
            distance={36}
            duration={0.8}
            ease="power3.out"
            threshold={0.12}
            className="lg:col-span-5"
          >
            <h2 className="font-[var(--font-display)] text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0A0A0C] sm:text-[50px]">
              Vamos conversar sobre sua empresa?
            </h2>
            <p className="mt-4 max-w-[420px] text-[17.5px] leading-[1.58] text-[#52525B]">
              Envie seus dados ao lado ou chame direto no WhatsApp para um diagnóstico sem
              compromisso.
            </p>

            <div className="mt-8">
              <a
                href="https://wa.me/5538999023012?text=Ol%C3%A1%20Alex!%20Vim%20pelo%20site%20da%20Lexon%20Digital%20e%20quero%20conversar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 text-[16px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
              >
                <span>Chamar direto no WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </AnimatedContent>

          {/* Borderless Architectural Form */}
          <AnimatedContent
            distance={44}
            duration={0.85}
            delay={0.08}
            ease="power3.out"
            threshold={0.12}
            className="rounded-[24px] bg-[#F7F7F8] p-6 sm:rounded-[28px] sm:p-9 lg:col-span-7 lg:p-11"
          >
            {sent ? (
              <div className="py-8 text-center">
                <h3 className="font-[var(--font-display)] text-[26px] font-semibold text-[#0A0A0C]">
                  Mensagem recebida!
                </h3>
                <p className="mx-auto mt-2 max-w-[420px] text-[16.5px] text-[#52525B]">
                  Clique abaixo se quiser adiantar a conversa direto no WhatsApp.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center rounded-full bg-[#0A0A0C] px-7 text-[15.5px] font-medium text-white"
                  >
                    Abrir no WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="inline-flex h-12 cursor-pointer items-center rounded-full border border-black/15 bg-white px-6 text-[15.5px] font-medium text-[#0A0A0C]"
                  >
                    Novo envio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="v2-solution"
                    className="mb-2 block text-[14.5px] font-medium text-[#27272A]"
                  >
                    O que você busca estruturar?
                  </label>
                  <div className="relative">
                    <select
                      id="v2-solution"
                      value={solution}
                      onChange={(e) => setSolution(e.target.value)}
                      className="h-12 w-full appearance-none rounded-2xl border border-black/10 bg-white pl-4 pr-10 text-[16px] text-[#0A0A0C] focus:border-[#0A0A0C] focus:outline-none"
                    >
                      {OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#52525B]"
                    >
                      ▾
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="v2-name"
                      className="mb-2 block text-[14.5px] font-medium text-[#27272A]"
                    >
                      Seu nome *
                    </label>
                    <input
                      id="v2-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome e empresa"
                      className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[16px] text-[#0A0A0C] placeholder:text-[#A1A1AA] focus:border-[#0A0A0C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="v2-phone"
                      className="mb-2 block text-[14.5px] font-medium text-[#27272A]"
                    >
                      WhatsApp com DDD *
                    </label>
                    <input
                      id="v2-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => setPhone(maskPhone(e.target.value))}
                      placeholder="(31) 99999-9999"
                      className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[16px] text-[#0A0A0C] placeholder:text-[#A1A1AA] focus:border-[#0A0A0C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="v2-notes"
                    className="mb-2 block text-[14.5px] font-medium text-[#27272A]"
                  >
                    Resumo rápido (opcional)
                  </label>
                  <textarea
                    id="v2-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Conte brevemente seu objetivo..."
                    className="w-full rounded-2xl border border-black/10 bg-white p-4 text-[16px] text-[#0A0A0C] placeholder:text-[#A1A1AA] focus:border-[#0A0A0C] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <span className="text-[13.5px] text-[#71717A]">
                    Ao enviar, você concorda com a{' '}
                    <Link href="/politica-de-privacidade" className="underline hover:text-[#0A0A0C]">
                      Política de Privacidade
                    </Link>
                    .
                  </span>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0C] px-8 text-[15.5px] font-medium text-white transition-transform hover:scale-[1.01] sm:w-auto"
                  >
                    <span>Enviar Solicitação</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </AnimatedContent>
        </div>

        {/* MIDDLE: Collapsed-by-Default Clean Accordion FAQs */}
        <div className="mt-24 grid grid-cols-1 items-start gap-10 lg:mt-32 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="font-[var(--font-display)] text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0A0A0C] sm:text-[38px]">
              Dúvidas frequentes.
            </h3>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-7">
            {FAQS.map((f, i) => {
              const open = openFaq === i
              return (
                <div key={f.q} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-6 text-left"
                  >
                    <span className="font-[var(--font-display)] text-[18px] font-semibold leading-[1.3] text-[#0A0A0C] sm:text-[20px]">
                      {f.q}
                    </span>
                    <span
                      className={`text-[24px] font-light leading-none text-[#52525B] transition-transform duration-200 ${
                        open ? 'rotate-45 text-[#0A0A0C]' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-[16.5px] leading-[1.6] text-[#52525B]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        {/* BOTTOM: Clean Editorial Footer */}
        <footer className="mt-24 border-t border-black/10 pt-12 lg:mt-32">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="font-[var(--font-display)] text-[32px] font-semibold tracking-[-0.035em] text-[#0A0A0C] sm:text-[40px]">
                Lexon Digital
              </div>
              <p className="mt-2 text-[16px] text-[#52525B]">
                Belo Horizonte &amp; Minas Gerais · Atendimento em todo o Brasil
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <a
                href="mailto:lexondigitalbr@gmail.com"
                className="font-[var(--font-display)] text-[20px] font-semibold text-[#0A0A0C] underline decoration-black/25 underline-offset-6 hover:decoration-[#0A0A0C] sm:text-[24px]"
              >
                lexondigitalbr@gmail.com
              </a>

              <div className="flex flex-wrap items-center gap-6 text-[15px] font-medium text-[#52525B]">
                <a
                  href="https://www.instagram.com/lexon.digital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A0A0C]"
                >
                  @lexon.digital
                </a>
                <a
                  href="https://www.instagram.com/oalex.goncalves/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A0A0C]"
                >
                  @oalex.goncalves
                </a>
                <a
                  href="https://www.linkedin.com/company/lexondigital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A0A0C]"
                >
                  LinkedIn
                </a>
                <Link href="/politica-de-privacidade" className="hover:text-[#0A0A0C]">
                  Privacidade
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 text-[14px] text-[#71717A]">
            © {new Date().getFullYear()} Lexon Digital. Todos os direitos reservados.
          </div>
        </footer>
      </div>
    </section>
  )
}
