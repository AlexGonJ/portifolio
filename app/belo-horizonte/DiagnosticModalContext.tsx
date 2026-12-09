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

export type DiagnosticPillar = 'sites' | 'ia-saas' | 'sistemas' | 'marketing' | 'geral'

export interface OpenDiagnosticOptions {
  pillar?: DiagnosticPillar
  subject?: string
}

interface DiagnosticModalContextValue {
  openDiagnostic: (options?: OpenDiagnosticOptions) => void
  closeDiagnostic: () => void
}

const DiagnosticModalContext = createContext<DiagnosticModalContextValue | null>(null)

export function useDiagnosticModal() {
  const ctx = useContext(DiagnosticModalContext)
  if (!ctx) {
    throw new Error('useDiagnosticModal must be used inside DiagnosticModalProvider')
  }
  return ctx
}

const PILLAR_OPTIONS: Array<{
  id: DiagnosticPillar
  badge: string
  title: string
  desc: string
}> = [
  {
    id: 'sites',
    badge: 'Pilar 01 • Atrair & Converter',
    title: 'Site Profissional, Landing Page ou E-commerce',
    desc: 'Quero posicionar melhor minha marca no Google, transmitir autoridade e gerar vendas todos os dias.',
  },
  {
    id: 'ia-saas',
    badge: 'Pilar 02 • Atender & Automatizar',
    title: 'IA no WhatsApp, Lexon Agendamento ou Emissor Fiscal',
    desc: 'Quero automatizar atendimento 24h, reduzir faltas na agenda ou emitir notas fiscais sem burocracia.',
  },
  {
    id: 'sistemas',
    badge: 'Pilar 03 • Organizar & Escalar',
    title: 'Sistema Sob Medida (CRM, ERP, Painéis & APIs)',
    desc: 'Quero sair das planilhas e ter um software próprio adaptado às regras da minha operação.',
  },
  {
    id: 'marketing',
    badge: 'Pilar 04 • Marca & Divulgação',
    title: 'Marketing & Branding (Logo, Placas, Banners e Tráfego Pago)',
    desc: 'Quero fortalecer minha marca na cidade com identidade visual, comunicação visual e anúncios que tragam clientes.',
  },
  {
    id: 'geral',
    badge: 'Consultoria Estratégica',
    title: 'Diagnóstico Completo (Ainda estou avaliando)',
    desc: 'Quero conversar sobre meu cenário atual e entender qual solução traz retorno mais rápido.',
  },
]

const STAGE_OPTIONS = [
  {
    id: 'crescimento',
    title: 'Empresa ativa buscando vender mais e organizar processos',
    desc: 'Já temos clientes e operação rodando, mas nossa estrutura digital atual trava o crescimento.',
  },
  {
    id: 'consolidada',
    title: 'Operação consolidada buscando automação e escala',
    desc: 'Temos equipe e demanda constante; precisamos eliminar retrabalho manual e integrar áreas.',
  },
  {
    id: 'iniciando',
    title: 'Novo projeto ou reposicionamento de marca',
    desc: 'Queremos lançar do jeito certo com presença profissional desde o primeiro dia.',
  },
] as const

type StageId = (typeof STAGE_OPTIONS)[number]['id']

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

export function DiagnosticModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [pillar, setPillar] = useState<DiagnosticPillar>('geral')
  const [subject, setSubject] = useState<string | undefined>(undefined)
  const [stage, setStage] = useState<StageId | null>(null)

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [whatsAppUrl, setWhatsAppUrl] = useState('')

  const openDiagnostic = useCallback((options?: OpenDiagnosticOptions) => {
    const chosenPillar = options?.pillar ?? 'geral'
    setPillar(chosenPillar)
    setSubject(options?.subject)
    setStage(null)
    setIsSubmitting(false)
    // Se já veio de um card/solução específica, avança direto ao Passo 2 mantendo opção de trocar
    setStep(options?.pillar && options.pillar !== 'geral' ? 2 : 1)
    setIsOpen(true)

    trackPixelEvent(
      'OpenDiagnosticModal',
      {
        pillar: chosenPillar,
        subject: options?.subject || 'CTA Geral',
      },
      true
    )
  }, [])

  const closeDiagnostic = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDiagnostic()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeDiagnostic])

  const selectedPillarObj =
    PILLAR_OPTIONS.find((p) => p.id === pillar) ?? PILLAR_OPTIONS[0]
  const selectedStageObj = STAGE_OPTIONS.find((s) => s.id === stage)

  const handleSelectPillar = (id: DiagnosticPillar) => {
    setPillar(id)
    setStep(2)
  }

  const handleSelectStage = (id: StageId) => {
    setStage(id)
    setStep(3)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)

    const interestLabel = subject
      ? `${subject} (${selectedPillarObj.title})`
      : selectedPillarObj.title
    const stageLabel = selectedStageObj?.title ?? 'Não informado'

    const lines = [
      'Olá Alex! Vim pela página da Lexon Digital e preenchi o diagnóstico rápido:',
      `• Nome: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`,
      `• Solução de interesse: ${interestLabel}`,
      `• Momento atual: ${stageLabel}`,
      ...(notes.trim() ? [`• Contexto: ${notes.trim()}`] : []),
      '',
      'Podemos conversar sobre como aplicar isso na minha empresa?',
    ]

    const targetUrl = `https://wa.me/5538999023012?text=${encodeURIComponent(lines.join('\n'))}`
    setWhatsAppUrl(targetUrl)

    trackPixelEvent(
      'Lead',
      {
        content_name: interestLabel,
        content_category: stageLabel,
        currency: 'BRL',
      },
      false
    )

    // Envia em background para a planilha/API sem travar a abertura do WhatsApp
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: company.trim() ? `${name.trim()} — ${company.trim()}` : name.trim(),
        email: 'diagnostico-site@lexondigital.com.br',
        phone: `+55 ${phone.trim()}`,
        service: interestLabel,
        message: `[Momento: ${stageLabel}] ${notes.trim() || 'Solicitou diagnóstico via modal BH.'}`,
      }),
    }).catch(() => {
      // Silencioso caso GOOGLE_SCRIPT_URL não esteja ativo localmente
    })

    window.open(targetUrl, '_blank', 'noopener,noreferrer')
    setIsSubmitting(false)
    setStep(4)
  }

  return (
    <DiagnosticModalContext.Provider value={{ openDiagnostic, closeDiagnostic }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="diagnostic-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDiagnostic}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[580px] overflow-hidden rounded-[4px] border border-white/15 bg-[#090A0D] text-white shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Top Progress Bar */}
              <div className="h-[2px] w-full bg-white/10">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{
                    width:
                      step === 1
                        ? '33%'
                        : step === 2
                          ? '66%'
                          : '100%',
                  }}
                />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4 sm:px-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/50">
                      {step < 4 ? `Diagnóstico Rápido • Passo ${step} de 3` : 'Diagnóstico Pronto'}
                    </span>
                    {subject && step < 4 && (
                      <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/90">
                        {subject}
                      </span>
                    )}
                  </div>
                  <h3
                    id="diagnostic-modal-title"
                    className="mt-1 text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-[21px]"
                  >
                    {step === 1 && 'Qual frente você quer destravar primeiro?'}
                    {step === 2 && 'Qual é o momento atual da sua empresa?'}
                    {step === 3 && 'Para quem preparamos essa análise?'}
                    {step === 4 && 'Tudo pronto para nossa conversa!'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeDiagnostic}
                  aria-label="Fechar janela de diagnóstico"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="max-h-[78vh] overflow-y-auto px-6 py-5 sm:px-7 sm:py-6">
                {/* STEP 1: Choose Pillar */}
                {step === 1 && (
                  <div className="flex flex-col gap-2.5">
                    {PILLAR_OPTIONS.map((opt) => {
                      const active = pillar === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectPillar(opt.id)}
                          className={`group flex w-full flex-col items-start rounded-[3px] border p-4 text-left transition-all ${
                            active
                              ? 'border-white/40 bg-white/[0.09]'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="text-[10px] font-medium uppercase tracking-[0.06em] text-white/50">
                            {opt.badge}
                          </span>
                          <div className="mt-1 flex w-full items-center justify-between gap-3">
                            <span className="text-[14px] font-medium text-white sm:text-[15px]">
                              {opt.title}
                            </span>
                            <span className="text-white/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                              →
                            </span>
                          </div>
                          <p className="mt-1 text-[12px] leading-[1.45] text-white/60">
                            {opt.desc}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* STEP 2: Choose Business Stage */}
                {step === 2 && (
                  <div>
                    {/* Summary chip of Step 1 with quick change button */}
                    <div className="mb-4 flex items-center justify-between gap-2 rounded-[3px] border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11.5px]">
                      <span className="truncate text-white/75">
                        <strong className="font-medium text-white">Foco:</strong>{' '}
                        {subject || selectedPillarObj.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSubject(undefined)
                          setStep(1)
                        }}
                        className="shrink-0 text-[11px] font-medium text-white/60 underline underline-offset-2 hover:text-white"
                      >
                        Alterar
                      </button>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {STAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectStage(opt.id)}
                          className="group flex w-full flex-col items-start rounded-[3px] border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:border-white/30 hover:bg-white/[0.07]"
                        >
                          <div className="flex w-full items-center justify-between gap-3">
                            <span className="text-[14px] font-medium text-white sm:text-[15px]">
                              {opt.title}
                            </span>
                            <span className="text-white/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                              →
                            </span>
                          </div>
                          <p className="mt-1 text-[12px] leading-[1.45] text-white/60">
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: Lead Contact Details */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2 rounded-[3px] border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11.5px]">
                      <span className="truncate text-white/75">
                        {subject || selectedPillarObj.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="shrink-0 text-[11px] font-medium text-white/60 underline underline-offset-2 hover:text-white"
                      >
                        Voltar
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="diag-name"
                          className="mb-1.5 block text-[11px] font-medium text-white/75"
                        >
                          Seu nome *
                        </label>
                        <input
                          id="diag-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex.: Carlos Andrade"
                          className="h-11 w-full rounded-[3px] border border-white/15 bg-white/[0.04] px-3.5 text-[16px] text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none sm:text-[14px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-company"
                          className="mb-1.5 block text-[11px] font-medium text-white/75"
                        >
                          Empresa ou segmento
                        </label>
                        <input
                          id="diag-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Ex.: Clínica / Distribuidora"
                          className="h-11 w-full rounded-[3px] border border-white/15 bg-white/[0.04] px-3.5 text-[16px] text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none sm:text-[14px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="diag-phone"
                        className="mb-1.5 block text-[11px] font-medium text-white/75"
                      >
                        Seu WhatsApp com DDD *
                      </label>
                      <input
                        id="diag-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={phone}
                        onChange={(e) => setPhone(formatBrPhone(e.target.value))}
                        placeholder="(31) 99999-9999"
                        className="h-11 w-full rounded-[3px] border border-white/15 bg-white/[0.04] px-3.5 text-[16px] text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none sm:text-[14px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="diag-notes"
                        className="mb-1.5 block text-[11px] font-medium text-white/75"
                      >
                        Resumo rápido do que busca (opcional)
                      </label>
                      <textarea
                        id="diag-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ex.: Precisamos renovar nosso site e automatizar os agendamentos pelo WhatsApp."
                        className="w-full rounded-[3px] border border-white/15 bg-white/[0.04] p-3.5 text-[16px] text-white placeholder:text-white/35 focus:border-white/50 focus:outline-none sm:text-[14px]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group mt-1 flex h-[42px] w-full items-center justify-between rounded-[2px] bg-[#F7F8FA] pl-4 pr-1.5 text-[13px] font-medium text-[#090A0D] transition-all hover:bg-white disabled:opacity-60"
                    >
                      <span>
                        {isSubmitting
                          ? 'Preparando atendimento...'
                          : 'Falar Direto com Especialista no WhatsApp'}
                      </span>
                      <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[1px] bg-[#090A0D] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>

                    <p className="text-center text-[10.5px] text-white/45">
                      Atendimento consultivo e sem compromisso. Respeitamos a{' '}
                      <Link
                        href="/politica-de-privacidade"
                        onClick={closeDiagnostic}
                        className="underline hover:text-white/75"
                      >
                        Política de Privacidade
                      </Link>
                      .
                    </p>
                  </form>
                )}

                {/* STEP 4: Confirmation & Fallback Link */}
                {step === 4 && (
                  <div className="py-3 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[20px]">
                      ✓
                    </div>
                    <p className="mt-4 text-[14px] leading-[1.55] text-white/80">
                      Abrimos o WhatsApp com o resumo do seu diagnóstico pronto para enviarmos uma
                      proposta direcionada ao seu cenário.
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-[2px] bg-[#F7F8FA] px-5 text-[12.5px] font-medium text-[#090A0D] transition-colors hover:bg-white"
                      >
                        Abrir WhatsApp Novamente →
                      </a>
                      <button
                        type="button"
                        onClick={closeDiagnostic}
                        className="inline-flex h-10 items-center justify-center rounded-[2px] border border-white/15 px-5 text-[12.5px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        Voltar para a página
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DiagnosticModalContext.Provider>
  )
}
