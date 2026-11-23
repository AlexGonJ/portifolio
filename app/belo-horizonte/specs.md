# Especificações Técnicas e Guia de Implementação: Página Belo Horizonte

Documento de especificação visual, arquitetural e funcional elaborado a partir da análise da imagem de referência de escopo total (`escopo-belo-horizonte.jpg`).

---

## 1. Guia de Estilos (Design System Tokens)

### 1.1 Paleta de Cores

A página adota um conceito visual **Híbrido Dark / Light Dinâmico**, com transições suaves e gradientes de névoa entre seções.

| Token | Código Hex / Valor | Aplicação Principal |
| :--- | :--- | :--- |
| `--bg-dark-base` | `#08080A` | Fundo principal das seções escuras (Hero, Portfólio, Serviços, Footer) |
| `--bg-dark-surface` | `#121316` | Fundo de cards escuros e elementos secundários |
| `--bg-dark-border` | `rgba(255, 255, 255, 0.08)` | Bordas finas de cards e divisórias nas seções escuras |
| `--bg-light-base` | `#FFFFFF` | Fundo das seções claras (Métricas, Depoimentos, Preços) |
| `--bg-light-surface` | `#F8F9FA` | Fundo de cards claros e seções de contraste suave |
| `--bg-light-border` | `#E5E7EB` / `rgba(0,0,0,0.06)` | Bordas de cards e separadores nas seções claras |
| `--text-dark-primary` | `#FFFFFF` | Títulos e textos de alto contraste no modo escuro |
| `--text-dark-muted` | `#9CA3AF` / `#A1A1AA` | Subtítulos e metadados no modo escuro |
| `--text-light-primary` | `#111827` | Títulos e textos de alto contraste no modo claro |
| `--text-light-muted` | `#4B5563` / `#6B7280` | Parágrafos explicativos no modo claro |
| `--accent-gold` | `#C9A84C` | Cor de destaque institucional (Lexon / Belo Horizonte) |
| `--accent-liquid-chrome`| Gradiente cromado iridescente | Textura de fundo orgânica com reflexos metálicos |

### 1.2 Tipografia

- **Família Tipográfica Principal:** Sans-serif geométrica limpa e moderna (`Geist`, `Inter` ou `Plus Jakarta Sans`).
- **Hierarquia Visual:**
  - **Hero Display H1:** `52px – 64px`, `font-weight: 500-600`, `line-height: 1.08`, `letter-spacing: -0.03em`.
  - **Títulos de Seção H2:** `36px – 44px`, `font-weight: 500`, `line-height: 1.15`, `letter-spacing: -0.02em`.
  - **Títulos de Cards & Acordeão H3:** `22px – 28px`, `font-weight: 500`.
  - **Display Numérico (Stats):** `40px – 48px`, `font-weight: 600`.
  - **Corpo de Texto (Body):** `15px – 17px`, `line-height: 1.6`, `color: var(--text-muted)`.
  - **Eyebrow / Badges / Tags:** `12px – 13px`, `font-weight: 500`, `letter-spacing: +0.05em`.
  - **Hero Contact CTA (Footer):** `56px – 72px`, display interativo com sublinhado ou hover de escala.

### 1.3 Espaçamentos & Grid

- **Largura Máxima do Conteúdo (`container`):** `1280px` a `1320px` centralizado.
- **Paddings Laterais:** `20px` (mobile), `40px` (tablet), `80px` (desktop).
- **Ritmo Vertical de Seções:** `96px – 140px` de respiro entre blocos de conteúdo.
- **Transição de Gradiente (Névoa):** `160px – 220px` de altura para o esfumado orgânico entre fundo claro e escuro.
- **Grid Gaps:**
  - Cards de métricas: `16px – 20px`.
  - Cards de projetos: `24px`.
  - Tabela de preços: `24px`.

### 1.4 Raios de Borda (Border Radius)

- **Botões & Pills:** `9999px` (estilo pílula / `rounded-full`).
- **Cards de Métricas e Preço:** `16px – 20px` (`rounded-2xl`).
- **Molduras de Imagens / Mockups:** `16px – 24px` (`rounded-2xl` a `rounded-3xl`).
- **Item de Acordeão Ativo:** `9999px` (formato pílula destacada).

---

## 2. Divisão da Página em Seções Lógicas (Ordem de Leitura)

```mermaid
flowchart TD
    A["1. Navbar Flutuante (Header)"] --> B["2. Hero Section com Metal Líquido"]
    B --> C["3. Barra de Logotipos de Clientes (Proof)"]
    C --> D["4. Manifesto & 4 Cards de Métricas (Light Mode)"]
    D --> E["5. Vitrine de Projetos / Portfólio (Dark Mode)"]
    E --> F["6. Acordeão de Serviços Integrados com Mockups Flutuantes"]
    F --> G["7. Depoimento de Cliente & Prova Social (Light Mode)"]
    G --> H["8. Planos de Contratação & Tiers de Preço"]
    H --> I["9. Footer de Conversão com E-mail em Destaque (Deep Dark)"]
```

### Seção 1: Navbar Flutuante
- Logo institucional à esquerda (`Lexon Digital` / `North Strategy`).
- Menu central em estilo pílula sutil: *Casos de Estudo*, *Serviços*, *Sobre*, *Preços*, *Blog*, *Contato*.
- Botão CTA de ação rápida à direita: *"Falar com Especialista"* / *"Agendar Reunião"*.

### Seção 2: Hero Section (Dark & Liquid Metal)
- Fundo dark com elemento visual 3D / textura de metal líquido iridescente com ondulações cromadas.
- Eyebrow com ícone da marca e data/localizador (`Belo Horizonte, MG`).
- Título principal: *"Helping Brands Grow With Strategy, Creativity, and Performance"* (adaptado ao posicionamento de software e sites de alto padrão em BH).
- Parágrafo de posicionamento conciso.
- Composição visual à direita: fotografia/mockup de mãos interagindo com dispositivos (smartphone e wearable).

### Seção 3: Clientes & Confiança (Logos Ticker)
- Faixa horizontal com logotipos em escala de cinza e opacidade balanceada (estilo GitHub, Notion, Webflow, parceiros locais de MG).

### Seção 4: Manifesto de Posicionamento & Métricas (Transição para Fundo Claro)
- Esfumado suave de transição de preto para branco puro.
- Título institucional: *"We partner with startups, growing companies, and established organizations..."*.
- Parágrafo explicativo sobre execução estratégica e retorno tangível.
- **Grade 4 Cards de Métricas:**
  1. `120+` — Projetos e sistemas entregues (com miniatura ilustrativa).
  2. `40+` — Empresas e indústrias atendidas (com textura fluida).
  3. `98%` — Taxa de retenção e NPS (com avatares de equipe/clientes).
  4. `15M+` — Faturamento/eficiência gerada para clientes (com selos de reconhecimento).

### Seção 5: Casos de Estudo Selecionados (Transição para Fundo Escuro)
- Esfumado suave de retorno para o fundo dark.
- Lista/linha de tags de competências: `Branding / Desenvolvimento Web / Engenharia de Software / Otimização & Performance`.
- **Grade de 3 Projetos em Destaque:**
  - Card 1: Dispositivo inteligente / Smart interface.
  - Card 2: *AIFI - The Deep Tech AI Partner* (cartão inteligente/hardware).
  - Card 3: *FRIO - Crypto Community Web App* (app mobile em mão).
- Botão centralizado: `[ Ver Todos os Casos de Estudo → ]`.

### Seção 6: Serviços Integrados com Acordeão Interativo
- Subtítulo: *"Integrated Services Designed to Move Your Business Forward"*.
- Menu interativo com itens em grande escala tipográfica:
  - `Brand Strategy`
  - `Digital Marketing`
  - `Website Design` (Estado ativo com fundo em pílula branca, tipografia escura e mockups flutuantes de laptop e mobile).
  - `SEO Development`
  - `Analytics & Optimization`
- Botão de ação: `[ Explorar Todos os Serviços → ]`.

### Seção 7: Depoimento & Autoridade (Transição para Fundo Claro)
- Esfumado suave para fundo claro.
- Eyebrow: *"Trusted for the Thinking Behind the Work"*.
- Citação de cliente em tamanho de destaque com aspas estilizadas.
- Foto de retrato do executivo à direita.
- Informações do cliente, cargo, estrelas e setas `< >` para navegar por outros depoimentos.

### Seção 8: Planos & Modelos de Engajamento
- Título: *"Flexible Engagements Built Around Your Next Stage of Growth"*.
- Grade de 3 cartões de contratação:
  - **Tier 1 (Strategy Foundation):** Cartão claro, preço base, lista de entregáveis com ícones de check e botão *"Iniciar com este Plano →"*.
  - **Tier 2 (Growth Partnership - Em Destaque):** Cartão escuro com fundo de metal líquido texturizado, pacote completo de aceleração e botão contrastante.
  - **Tier 3 (Scale & Performance):** Cartão claro voltado a demandas corporativas e personalizadas com botão de contato.

### Seção 9: Footer de Alto Impacto (Fundo Preto Profundo)
- Transição para fundo preto absoluto (`#050505`).
- E-mail gigante de conversão em destaque: `contato@lexondigital.com.br` com microinteração de hover.
- Colunas de navegação: Páginas, Serviços, Redes Sociais.
- Bloco de geolocalização e atendimento: *Belo Horizonte - Minas Gerais & Operações Globais*.
- Barra de copyright, termos de uso e política de privacidade.

---

## 3. Lista de Componentes Reutilizáveis a Criar

| Componente | Função | Props Principais |
| :--- | :--- | :--- |
| `FluidCanvasBackground` | Renderiza a camada visual de textura de metal líquido iridescente com overlay e blur | `intensity`, `className`, `interactive` |
| `SectionTransition` | Gerencia o esfumado e a máscara de gradiente entre seções claras e escuras | `from: 'dark' \| 'light'`, `to: 'dark' \| 'light'` |
| `PillButton` | Botão arredondado reutilizável com variantes de estilo e ícone de seta embutido | `variant: 'primary' \| 'secondary' \| 'outline'`, `href`, `children` |
| `LogosTicker` | Barra animada de logotipos monocromáticos com controle de opacidade | `logos: { name, src }[]` |
| `MetricStatCard` | Card de métrica para estatísticas com número grande, label e elemento visual | `value`, `label`, `visualType`, `visualSrc` |
| `ProjectCard` | Card de vitrine de caso de estudo com mockup em moldura arredondada | `title`, `category`, `image`, `href`, `badge` |
| `ServiceAccordion` | Lista interativa de serviços com visual de pílula no item ativo e mockups flutuantes | `services: ServiceItem[]`, `activeId`, `onChange` |
| `TestimonialBlock` | Bloco de citação de prova social com foto de perfil e controles de navegação | `quote`, `author`, `role`, `company`, `avatarUrl` |
| `PricingTierCard` | Cartão de precificação com suporte a modo claro e modo destaque dark metálico | `name`, `price`, `period`, `features`, `isFeatured`, `cta` |

---

## 4. Recomendações de Implementação e Performance

1. **Otimização de Mídias:** Exportar ou carregar os backgrounds metálicos fluidos em `.webp` com compressão adequada ou utilizar canvas/CSS gradient layers para garantir carregamento instantâneo.
2. **Next.js & Server Components:** Isolar apenas as partes interativas (`ServiceAccordion`, `TestimonialBlock`) como Client Components (`'use client'`), mantendo o restante estático e otimizado para Core Web Vitals e SEO local de Belo Horizonte.
3. **Animações Fluidas:** Utilizar GSAP e ScrollTrigger já instalados no projeto para disparar o fade-in e stagger das seções à medida que o usuário faz scroll.
