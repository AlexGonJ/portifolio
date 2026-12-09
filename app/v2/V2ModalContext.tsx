'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { trackPixelEvent } from '@/lib/pixel'

export type V2Pillar = 'sites' | 'ia-agenda' | 'sistemas' | 'geral'

interface OpenModalOptions {
  pillar?: V2Pillar
  subject?: string
}

interface V2ModalContextValue {
  openModal: (opts?: OpenModalOptions) => void
  closeModal: () => void
}

const V2ModalContext = createContext<V2ModalContextValue | null>(null)

export function useV2Modal() {
  const ctx = useContext(V2ModalContext)
  if (!ctx) throw new Error('useV2Modal must be used inside V2ModalProvider')
  return ctx
}

const PILLARS: Array<{ id: V2Pillar; title: string; subtitle: string }> = [
  {
    id: 'sites',
    title: 'Site Profissional ou E-commerce',
    subtitle: 'Posicionar minha marca, aparecer no Google e vender todos os dias.',
  },
  {
    id: 'ia-agenda',
    title: 'IA no WhatsApp, Agendamento ou Fiscal',
    subtitle: 'Responder clientes na hora, organizar agenda 24h ou emitir notas.',
  },
  {
    id: 'sistemas',
    title: 'Sistema Sob Medida (CRM / ERP)',
    subtitle: 'Sair das planilhas com um painel único feito para minha operação.',
  },
  {
    id: 'geral',
    title: 'Diagnóstico Geral do Negócio',
    subtitle: 'Quero avaliar com a Lexon qual frente traz retorno mais rápido.',
  },
]

const STAGES = [
  'Empresa em operação buscando vender mais',
  'Operação consolidada buscando automação e escala',
  'Novo projeto ou reposicionamento de marca',
] as const

function maskPhone(value: string): string {
  let d = value.replace(/\D/g, '')
  if (d.startsWith('55') && d.length >= 12) d = d.slice(2)
  d = d.slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function V2ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [pillar, setPillar] = useState<V2Pillar>('geral')
  const [subject, setSubject] = useState<string | undefined>()
  const [stage, setStage] = useState<string>('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [waUrl, setWaUrl] = useState('')

  const openModal = useCallback((opts?: OpenModalOptions) => {
    const p = opts?.pillar ?? 'geral'
    setPillar(p)
    setSubject(opts?.subject)
    setStep(opts?.pillar && opts.pillar !== 'geral' ? 2 : 1)
    setIsOpen(true)
    trackPixelEvent('OpenV2Diagnostic', { pillar: p, subject: opts?.subject || 'Geral' }, true)
  }, [])

  const closeModal = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeModal])

  const selectedPillar = PILLARS.find((p) => p.id === pillar) ?? PILLARS[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const focusLabel = subject || selectedPillar.title
    const msg = [
      'Olá Alex! Fiz o diagnóstico rápido no site da Lexon Digital:',
      `• Nome: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`,
      `• O que busco: ${focusLabel}`,
      `• Momento: ${stage || 'Em avaliação'}`,
    ].join('\n')

    const url = `https://wa.me/5538999023012?text=${encodeURIComponent(msg)}`
    setWaUrl(url)

    trackPixelEvent('Lead', { content_name: focusLabel, currency: 'BRL' }, false)

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: company.trim() ? `${name.trim()} — ${company.trim()}` : name.trim(),
        email: 'diagnostico-v2@lexondigital.com.br',
        phone: `+55 ${phone.trim()}`,
        service: focusLabel,
        message: `Momento: ${stage}`,
      }),
    }).catch(() => {})

    window.open(url, '_blank', 'noopener,noreferrer')
    setStep(4)
  }

  return (
    <V2ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[560px] overflow-hidden rounded-[24px] border border-black/10 bg-white font-[var(--font-sans)] text-[#0A0A0C] shadow-[0_32px_90px_rgba(0,0,0,0.22)]"
            >
              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-[#F1F1F4]">
                <div
                  className="h-full bg-[#0A0A0C] transition-all duration-300"
                  style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
                />
              </div>

              <div className="flex items-start justify-between gap-4 px-7 pt-6 pb-4 sm:px-8">
                <div>
                  <span className="text-[13px] font-medium text-[#71717A]">
                    {step < 4 ? `Passo ${step} de 3` : 'Concluído'}
                  </span>
                  <h3 className="mt-1 font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[25px]">
                    {step === 1 && 'O que você quer estruturar?'}
                    {step === 2 && 'Qual é o momento da sua empresa?'}
                    {step === 3 && 'Para quem enviamos a proposta?'}
                    {step === 4 && 'Abrimos sua conversa no WhatsApp'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Fechar"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F7] text-[16px] text-[#52525B] transition-colors hover:bg-[#E8E8ED] hover:text-[#0A0A0C]"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[78vh] overflow-y-auto px-7 pb-7 sm:px-8 sm:pb-8">
                {step === 1 && (
                  <div className="flex flex-col gap-3">
                    {PILLARS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPillar(opt.id)
                          setStep(2)
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[16px] border border-black/[0.08] bg-[#FAFAFC] p-4.5 text-left transition-all hover:border-[#0A0A0C] hover:bg-white"
                      >
                        <div>
                          <div className="font-[var(--font-display)] text-[17px] font-semibold text-[#0A0A0C]">
                            {opt.title}
                          </div>
                          <div className="mt-1 text-[14.5px] leading-[1.45] text-[#52525B]">
                            {opt.subtitle}
                          </div>
                        </div>
                        <span className="text-[18px] text-[#71717A] transition-transform group-hover:translate-x-1 group-hover:text-[#0A0A0C]">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-3">
                    <div className="mb-1 flex items-center justify-between rounded-[12px] bg-[#F5F5F7] px-4 py-2.5 text-[14px]">
                      <span className="truncate font-medium text-[#0A0A0C]">
                        {subject || selectedPillar.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSubject(undefined)
                          setStep(1)
                        }}
                        className="shrink-0 cursor-pointer text-[13px] text-[#52525B] underline hover:text-[#0A0A0C]"
                      >
                        Trocar
                      </button>
                    </div>

                    {STAGES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setStage(st)
                          setStep(3)
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[16px] border border-black/[0.08] bg-[#FAFAFC] p-4.5 text-left transition-all hover:border-[#0A0A0C] hover:bg-white"
                      >
                        <span className="font-[var(--font-display)] text-[16.5px] font-medium text-[#0A0A0C]">
                          {st}
                        </span>
                        <span className="text-[18px] text-[#71717A] transition-transform group-hover:translate-x-1 group-hover:text-[#0A0A0C]">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[14px] font-medium text-[#27272A]">
                          Seu nome *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Seu nome"
                          className="h-12 w-full rounded-[12px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0A0A0C] focus:border-[#0A0A0C] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[14px] font-medium text-[#27272A]">
                          Empresa
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Nome da empresa"
                          className="h-12 w-full rounded-[12px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0A0A0C] focus:border-[#0A0A0C] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[14px] font-medium text-[#27272A]">
                        WhatsApp com DDD *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        required
                        value={phone}
                        onChange={(e) => setPhone(maskPhone(e.target.value))}
                        placeholder="(31) 99999-9999"
                        className="h-12 w-full rounded-[12px] border border-black/15 bg-[#FAFAFC] px-4 text-[16px] text-[#0A0A0C] focus:border-[#0A0A0C] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0C] px-6 text-[15.5px] font-medium text-white transition-transform hover:scale-[1.01]"
                    >
                      <span>Continuar no WhatsApp →</span>
                    </button>

                    <p className="text-center text-[13px] text-[#71717A]">
                      Respeitamos sua{' '}
                      <Link href="/politica-de-privacidade" className="underline">
                        Política de Privacidade
                      </Link>
                      .
                    </p>
                  </form>
                )}

                {step === 4 && (
                  <div className="py-4 text-center">
                    <p className="text-[16px] leading-[1.6] text-[#52525B]">
                      Seu diagnóstico já está pronto para envio no WhatsApp.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center rounded-full bg-[#0A0A0C] px-6 text-[15px] font-medium text-white"
                      >
                        Abrir WhatsApp →
                      </a>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="inline-flex h-12 cursor-pointer items-center rounded-full border border-black/15 px-6 text-[15px] font-medium text-[#0A0A0C]"
                      >
                        Fechar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </V2ModalContext.Provider>
  )
}
