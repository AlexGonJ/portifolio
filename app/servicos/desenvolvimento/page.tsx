'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePixelCustomEvent } from '@/hooks/usePixelCustomEvent'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Loader from '@/components/Loader'
import styles from '@/styles/project-page.module.scss'

export default function DesenvolvimentoPage() {
  const [isLoading, setIsLoading] = useState(true)

  usePixelCustomEvent('ViewDesenvolvimento')

  useEffect(() => {
    if (isLoading) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-animate',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
      )
    })

    setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      ctx.revert()
    }
  }, [isLoading])

  return (
    <>
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      <div className="smooth-wrapper" style={{ opacity: isLoading ? 0 : 1 }}>
        <main style={{ backgroundColor: '#fbfbfd', position: 'relative', zIndex: 1 }}>
          <Navbar isProjectPage={true} />

          <div className={styles.projectPage}>

            {/* ── HERO ── */}
            <section className={styles.heroWrapper} style={{ backgroundColor: '#1a1a1a' }}>
              <div className={styles.heroBackground}>
                <Image src="/projects/work1.webp" alt="Engenharia de Software e Criação de Sites" layout="fill" className={styles.bgImage} />
                <div className={styles.heroOverlay} style={{
                  background: 'linear-gradient(to bottom, rgba(26, 26, 26, 0.4) 0%, rgba(26, 26, 26, 1) 100%)'
                }}></div>
              </div>

              <header className={styles.hero}>
                <div className={`${styles.heroInner} project-animate`}>
                  <p className={styles.eyebrow}>Engenharia de Software, Sistemas & Sites</p>
                  <h1 className={styles.title}>Engenharia de Software, Criação de Sites & <br /><span style={{ color: '#c9a84c' }}>Sistemas Sob Medida</span></h1>
                  <p className={styles.subtitle}>
                    Desenvolvimento de software sob medida, criação de sites profissionais e implantação de sistemas escaláveis. Soluções completas para empresas em Belo Horizonte, Diamantina e Minas Gerais que buscam automação operacional e crescimento em vendas.
                  </p>
                  <a href="/#contato" className={styles.cta}>
                    Solicitar Orçamento
                    <svg viewBox="0 0 24 24">
                      <path d="M7 17 17 7M8.5 7H17v8.5" />
                    </svg>
                  </a>
                </div>
              </header>
            </section>

            {/* ── ERP E CRM (SISTEMAS SOB MEDIDA) ── */}
            <section id="sistemas" className={`${styles.splitSection} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Gestão e Automação</span>
                <h2>Sistemas de Gestão Sob Medida<br />(ERP, CRM e Plataformas Web)</h2>
                <p>
                  Desenvolvemos sistemas completos e seguros para gerenciar clientes, finanças, estoque e processos internos da sua empresa. Sem as limitações de ferramentas de prateleira, o sistema é construído <strong>exatamente para o fluxo da sua operação</strong>.
                </p>
                <p>
                  Tenha dashboards personalizados com os dados que realmente importam para o seu negócio, automatize tarefas manuais e tome decisões com base em dados reais, na palma da mão.
                </p>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  {/* Dashboard / CRM Image */}
                  <Image src="/projects/mockup.webp" width={800} height={600} alt="Dashboard de Sistema ERP e CRM Sob Medida" />
                </div>
              </div>
            </section>

            {/* ── IMPLANTAÇÃO DE SISTEMAS & ARQUITETURA ── */}
            <section id="implantacao" className={`${styles.splitSection} ${styles.splitReverse} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Engenharia & Processos</span>
                <h2>Implantação de Sistemas<br />e Integrações Corporativas</h2>
                <p>
                  Construir o software é apenas o primeiro passo. Realizamos a <strong>implantação completa de sistemas</strong> na sua empresa: desde o mapeamento de processos até a migração de planilhas e dados legados com segurança e sem interrupção da rotina.
                </p>
                <p>
                  Conectamos sua operação através de integrações via APIs robustas (WhatsApp, bancos, notas fiscais SEFAZ/MG e meios de pagamento), além de treinamento presencial ou remoto para capacitar sua equipe com suporte contínuo em <strong>Belo Horizonte, Diamantina e todo o estado de Minas Gerais</strong>.
                </p>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  {/* Lumina Agendamento Image / Architecture */}
                  <Image src="/projects/work1.webp" width={800} height={600} alt="Implantação de Sistemas e Integrações" />
                </div>
              </div>
            </section>

            {/* ── E-COMMERCE & APPS ── */}
            <section id="ecommerce" className={`${styles.splitSection} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Vendas em Escala</span>
                <h2>E-commerces Premium<br />e Lojas Virtuais</h2>
                <p>
                  Lojas virtuais que vão além do básico. Criamos experiências de compra sob medida, integradas com seus meios de pagamento e logística, totalmente focadas em conversão.
                </p>
                <p>
                  Para o E-commerce <strong>Vitrine Masculina</strong>, por exemplo, unimos identidade visual moderna com performance técnica: carregamento em milissegundos e checkout otimizado para evitar abandono de carrinho.
                </p>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  {/* Vitrine Masculina Image */}
                  <Image src="/projects/vitrine-masculina/hero.webp" width={800} height={600} alt="E-commerce Vitrine Masculina" />
                </div>
              </div>
            </section>

            {/* ── FULL WIDTH SHOWCASE (AGENDAMENTO) ── */}
            <section className={`${styles.showcase} project-animate`}>
              {/* Lumina Agendamento Image */}
              <Image src="/lumina.png" width={1400} height={700} alt="Sistema de Agendamento em Nuvem Lumina" />
            </section>

            {/* ── CRIAÇÃO DE SITES & SEO ── */}
            <section id="sites" className={`${styles.splitSection} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Criação de Sites & SEO</span>
                <h2>Criação de Sites Rápidos<br />e Tráfego Orgânico no Google</h2>
                <p>
                  Criação de sites institucionais e landing pages de alta conversão estruturados com arquitetura moderna para carregar instantaneamente e liderar os resultados do Google. Estar na primeira página significa receber contatos qualificados todos os dias sem pagar por anúncios a cada clique.
                </p>
                <p>
                  Implementamos as melhores práticas técnicas de <strong>SEO On-Page, Core Web Vitals e Schema.org</strong>, garantindo que sua empresa seja encontrada com máxima autoridade tanto em buscas locais quanto nacionais.
                </p>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.laptopStage}>
                  <div className={styles.laptopAssembly}>
                    <div className={styles.laptopLid}>
                      <div className={styles.lidBack}><div className={styles.appleLogo}></div></div>
                      <div className={styles.lidScreen}>
                        <div className={styles.laptopScreenInner}>
                          {/* Hinelna Busca Image */}
                          <Image src="/projects/work2.webp" width={800} height={600} alt="Criação de Sites e Plataforma Web" className={styles.scrollingImage} />
                        </div>
                      </div>
                    </div>
                    <div className={styles.laptopBase}>
                      <div className={styles.baseTop}></div>
                      <div className={styles.baseBottom}></div>
                      <div className={styles.baseFront}></div>
                      <div className={styles.baseBack}></div>
                      <div className={styles.baseLeft}></div>
                      <div className={styles.baseRight}></div>
                      <div className={styles.keyboard}></div>
                      <div className={styles.trackpad}></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── PÁGINAS REGIONAIS ── */}
            <section className={`${styles.splitSection} ${styles.splitReverse} project-animate`} style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Atendimento Regional Estratégico</span>
                <h2>Presença em Diamantina<br />e Belo Horizonte - MG</h2>
                <p>
                  Com presença consolidada em Minas Gerais, desenvolvemos soluções adaptadas tanto para a demanda de comércio, turismo e serviços de Diamantina quanto para a alta complexidade corporativa e industrial da Grande Belo Horizonte.
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                  <Link href="/diamantina" className={styles.cta} style={{ display: 'inline-flex' }}>
                    Software & Sites em Diamantina
                  </Link>
                  <Link href="/belo-horizonte" className={styles.cta} style={{ display: 'inline-flex', backgroundColor: '#333' }}>
                    Software & Sistemas em BH
                  </Link>
                </div>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  <Image src="/projects/work2.webp" width={800} height={600} alt="Desenvolvimento em Diamantina e Belo Horizonte" />
                </div>
              </div>
            </section>

            {/* ── NEXT PROJECT ── */}
            <section className={styles.nextProject}>
              <span className={styles.nextLabel}>Conheça na prática</span>
              <Link href="/work" className={styles.nextLink}>
                Veja nossos Projetos
              </Link>
            </section>

          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
