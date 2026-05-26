# Rocket Agência — Apresentação Comercial (Slide-Deck)

Apresentação navegável em tela cheia para uso em **reuniões comerciais da Rocket Agência**. Cada seção = um slide. Navegação por teclado, scroll snap e HUD persistente.

Não é uma landing page — é uma ferramenta visual de fechamento de vendas, no estilo Apple Keynote / Pitch.com.

## Stack

- Next.js 14 (App Router) · TypeScript estrito
- Tailwind CSS com tokens de design customizados
- Framer Motion (animações de slide ativo + transições do glow dinâmico)
- Lucide React (ícones)
- Fontes via `next/font/google` (Inter + Instrument Serif)

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. Para experiência completa, pressione **F** para fullscreen.

## Navegação durante a apresentação

| Tecla | Ação |
| --- | --- |
| `→` `↓` `Space` `PageDown` | Próximo slide |
| `←` `↑` `PageUp` | Slide anterior |
| `1` a `8` | Ir direto para o slide N |
| `Home` | Voltar para o slide 01 |
| `End` | Ir para o último slide |
| `F` | Entrar/sair de fullscreen |
| `O` | Abrir/fechar visão geral (grade de 8 slides) |
| `Esc` | Fechar visão geral |

Também funciona com:
- **Scroll do mouse / trackpad** (snap automático)
- **Setas no rodapé** (somem após 3s sem mover o mouse)
- **Pontos indicadores na lateral direita** (clique para ir direto)
- **Touch swipe vertical** em tablet/celular

## Estrutura da apresentação

```
01 · Abertura       → Headline + posicionamento
02 · Diagnóstico    → 4 problemas que travam empresas
03 · Método         → 4 pilares (Conteúdo, Tráfego, Páginas, Otimização)
04 · Processo       → 8 etapas em grade 4×2
05 · Serviços       → Landing Pages · Gestão+Tráfego (★) · Funil Completo
06 · Diferenciais   → Bento grid assimétrico 6 cards
07 · Resultado      → Lista de 5 transformações
08 · Fechamento     → CTA grande "Avançar com a proposta"
```

Tempo total estimado em reunião: **15–20 minutos**.

## Scripts

| Comando | Para quê |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (hot reload) |
| `npm run build` | Build de produção otimizado |
| `npm run start` | Servir o build de produção |
| `npm run typecheck` | Verificação estrita de tipos |

## Estrutura de pastas

```
app/
├── layout.tsx                    # Provider + HUD + DynamicBackground + fontes
├── page.tsx                      # 8 Slides em snap-scroll container
├── globals.css                   # Tokens CSS + tipografia de slide
└── components/
    ├── presentation/
    │   ├── Slide.tsx             # Wrapper h-screen com snap-start
    │   ├── PresentationHUD.tsx   # Logo + progresso + nome + counter + dots
    │   ├── DynamicBackground.tsx # Glow orb que se move por slide
    │   └── OverviewMode.tsx      # Grade de 8 slides (tecla O)
    ├── sections/                 # Hero, Problem, Solution, Process, Services,
    │   │                         #   Differentiators, Results, Close
    └── ui/                       # Button, Card, Eyebrow, GlowOrb,
                                  #   GridBackground, Logo
hooks/
├── usePresentation.tsx           # Context + keyboard listeners + state global
└── useSlideActive.ts             # Detecta se o slide está visível (>= 50%)
lib/
├── motion.ts                     # Easings e variants reutilizáveis
└── utils.ts                      # cn() helper
public/
├── logo-icon.png                 # Foguete roxo (HUD)
├── logo-wordmark.png             # Wordmark "ROCKET"
└── logo-full.png                 # Logo completa
```

## Design system

- **Paleta:** preto profundo + cinzas + acento exclusivo em roxo neon (`#8B5CF6`).
- **Tipografia:** Inter (sans) + Instrument Serif itálico em 3 momentos editoriais:
  - Slide 02 — palavra **"estrutura"** na frase de fechamento
  - Slide 06 — palavra **"estrutura"** na headline
  - Slide 08 — palavra **"despercebida"** na headline final
- **Headlines:** `clamp(4.5rem, 10vw, 9rem)` nos slides 01 e 08; `clamp(2.75rem, 6vw, 5rem)` nos demais.
- **Easing universal:** `[0.22, 1, 0.36, 1]`, duração 0.5–0.85s.

## HUD persistente

Visível em todos os slides:

- **Barra de progresso fina** no topo (gradient roxo proporcional)
- **Logo** discreto no canto superior esquerdo
- **Nome do slide** no canto inferior esquerdo
- **Contador** "03 / 08" no canto inferior direito
- **Setas de navegação** centralizadas no rodapé (auto-hide após 3s)
- **Pontos indicadores** na lateral direita (desktop) / rodapé (mobile)

## Performance

- Rota estática prerenderizada
- First Load JS ≈ 130 kB
- Fontes via `next/font` (sem FOUT)
- Sem WebGL, sem três.js, sem libs pesadas
- Glow background animado com `transform` GPU-accelerated
