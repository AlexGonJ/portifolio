'use client'

import AnimatedContent from '@/components/AnimatedContent'

const CORE_VALUES = [
  {
    num: '01',
    title: 'Clareza comercial antes de qualquer linha de código',
    description:
      'Design e tecnologia não servem como vitrine de ego. Cada página, fluxo ou automação só entra no escopo se ajudar sua empresa a vender melhor ou economizar tempo real.',
  },
  {
    num: '02',
    title: 'Trato direto com quem projeta e constrói',
    description:
      'Sem camadas de vendedores prometendo o que a técnica não entrega. Você conversa do primeiro diagnóstico à publicação direto com a engenharia responsável pelo projeto.',
  },
  {
    num: '03',
    title: 'Autonomia total para a sua empresa',
    description:
      'Domínio, contas, servidores e código-fonte ficam no nome do seu negócio. Construímos ativos sólidos para você crescer sem ficar refém de licenças por usuário.',
  },
  {
    num: '04',
    title: 'Simplicidade para quem opera no dia a dia',
    description:
      'Sistemas complexos por trás, mas diretos na tela. Se sua recepção, equipe comercial ou cliente precisar de manual longo para usar, nós simplificamos mais.',
  },
]

export default function CoreValuesSection() {
  return (
    <section
      id="principios"
      className="relative w-full border-t border-white/10 bg-black py-20 font-[var(--font-sans)] text-white lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Top Asymmetric Editorial Header (Pure Text — Altar.io Philosophy) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-white/65">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Nossos Princípios
            </span>

            <h2 className="mt-3 font-[var(--font-display)] text-[28px] font-medium leading-[1.12] tracking-[-0.032em] text-white sm:text-[36px] lg:text-[42px]">
              O que guia cada entrega
              <br />
              <span className="font-normal text-white/55">dentro da Lexon Digital.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pb-1">
            <p className="max-w-[540px] text-[16px] leading-[1.65] text-white/70">
              Mais do que entregar arquivos ou telas, assumimos o compromisso técnico de construir
              estrutura séria para empresas que valorizam transparência e longo prazo.
            </p>
          </div>
        </div>

        {/* Pure Linear Hairline Principles Grid (Zero Icons, Zero Images, Pure Conviction) */}
        <AnimatedContent
          distance={48}
          duration={1.3}
          stagger={0.14}
          ease="power3.out"
          threshold={0.12}
          className="mt-14 grid grid-cols-1 gap-y-10 border-t border-white/12 pt-12 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14 lg:mt-18 lg:pt-16"
        >
          {CORE_VALUES.map((val) => (
            <div key={val.num} className="flex flex-col justify-start">
              <span className="font-[var(--font-display)] text-[13px] font-medium tracking-[0.06em] text-white/40">
                {val.num}
              </span>
              <h3 className="mt-2.5 max-w-[460px] font-[var(--font-display)] text-[21px] font-medium leading-[1.24] tracking-[-0.022em] text-white sm:text-[23px]">
                {val.title}
              </h3>
              <p className="mt-3 max-w-[490px] text-[15px] leading-[1.68] text-white/65 sm:text-[15.5px]">
                {val.description}
              </p>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
