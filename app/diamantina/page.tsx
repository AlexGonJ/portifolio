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

export default function DiamantinaPage() {
  const [isLoading, setIsLoading] = useState(true)

  usePixelCustomEvent('ViewDiamantina')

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
                <Image src="/projects/work1.webp" alt="Criação de Sites e Sistemas em Diamantina" layout="fill" className={styles.bgImage} />
                <div className={styles.heroOverlay} style={{
                  background: 'linear-gradient(to bottom, rgba(26, 26, 26, 0.4) 0%, rgba(26, 26, 26, 1) 100%)'
                }}></div>
              </div>

              <header className={styles.hero}>
                <div className={`${styles.heroInner} project-animate`}>
                  <p className={styles.eyebrow}>Tecnologia, Sites & Sistemas em Diamantina - MG</p>
                  <h1 className={styles.title}>
                    Desenvolvimento de Software, Sistemas & <br />
                    <span style={{ color: '#c9a84c' }}>Criação de Sites em Diamantina</span>
                  </h1>
                  <p className={styles.subtitle}>
                    Sua empresa no topo do Google e com processos automatizados. Desenvolvemos softwares sob medida, implantamos sistemas de gestão (ERP/CRM) e criamos sites profissionais de alta velocidade para empresas, clínicas, pousadas e o comércio de Diamantina e todo o Vale do Jequitinhonha.
                  </p>
                  <a href="/#contato" className={styles.cta}>
                    Solicitar Orçamento em Diamantina
                    <svg viewBox="0 0 24 24">
                      <path d="M7 17 17 7M8.5 7H17v8.5" />
                    </svg>
                  </a>
                </div>
              </header>
            </section>

            {/* ── SEÇÃO 1: CRIAÇÃO DE SITES ── */}
            <section className={`${styles.splitSection} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Presença Digital Local</span>
                <h2>Criação de Sites Profissionais<br />em Diamantina - MG</h2>
                <p>
                  Se você precisa <strong>criar site em Diamantina</strong> que realmente traga clientes, o segredo é aliar design refinado com alta velocidade e posicionamento orgânico no Google.
                </p>
                <p>
                  Construímos sites institucionais, páginas de vendas (landing pages) e lojas virtuais de alta velocidade. Seja para atrair turistas para pousadas, clientes para clínicas e escritórios ou compradores para o comércio local, sua marca ganha máxima credibilidade e carrega em milissegundos no celular.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#555' }}>
                  <li>✔ Otimização completa para aparecer no topo do Google em Diamantina</li>
                  <li>✔ Botão de WhatsApp integrado para atendimento imediato</li>
                  <li>✔ Design responsivo adaptado para celulares e tablets</li>
                </ul>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  <Image src="/projects/work2.webp" width={800} height={600} alt="Criação de Sites em Diamantina" />
                </div>
              </div>
            </section>

            {/* ── SEÇÃO 2: SISTEMAS & SOFTWARE ── */}
            <section className={`${styles.splitSection} ${styles.splitReverse} project-animate`}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Gestão & Automação Sob Medida</span>
                <h2>Desenvolvimento de Software<br />e Implantação de Sistemas em Diamantina</h2>
                <p>
                  Cansado de sistemas de prateleira que cobram mensalidades abusivas e não atendem à rotina da sua empresa? Desenvolvemos <strong>software em Diamantina</strong> sob medida para suas regras de negócio.
                </p>
                <p>
                  Criamos e realizamos a <strong>implantação de sistemas comerciais e ERPs</strong> para controle financeiro, controle de estoque, painéis administrativos e integração com emissor de notas fiscais (NF-e/NFS-e de Minas Gerais), além de plataformas de agendamento online para consultórios e prestadores de serviços.
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <Link href="/servicos/desenvolvimento" className={styles.cta} style={{ display: 'inline-flex' }}>
                    Conhecer Engenharia de Sistemas
                  </Link>
                </div>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  <Image src="/projects/mockup.webp" width={800} height={600} alt="Software e Sistema em Diamantina" />
                </div>
              </div>
            </section>

            {/* ── SEÇÃO 3 (SECUNDÁRIA): SUPORTE DE TI & MARKETING ── */}
            <section className={`${styles.splitSection} project-animate`} style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
              <div className={styles.splitText}>
                <span className={styles.sectionTag}>Apoio Complementar ao Seu Negócio</span>
                <h2>Suporte de TI, Informática<br />e Marketing em Diamantina</h2>
                <p>
                  Além do desenvolvimento de software e sites, oferecemos sustentação contínua para empresas que buscam <strong>TI em Diamantina</strong> e soluções em <strong>informática corporativa</strong>: manutenção preventiva, servidores em nuvem, segurança de dados e rotinas de backup.
                </p>
                <p>
                  Para empresas que também precisam de uma <strong>agência de marketing em Diamantina</strong>, nossa divisão de posicionamento cuida da sua identidade de marca, branding, comunicação visual comercial e materiais para redes sociais, garantindo padrão visual alinhado ao seu novo site e sistema.
                </p>
              </div>
              <div className={styles.splitMedia}>
                <div className={styles.imageFrame}>
                  <Image src="/projects/work1.webp" width={800} height={600} alt="Suporte de TI e Marketing em Diamantina" />
                </div>
              </div>
            </section>

            {/* ── NEXT / CTA ── */}
            <section className={styles.nextProject}>
              <span className={styles.nextLabel}>Pronto para acelerar seu negócio?</span>
              <a href="/#contato" className={styles.nextLink}>
                Fale com a Lexon Digital em Diamantina
              </a>
            </section>

          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
