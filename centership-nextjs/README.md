# CenterShip — Next.js + TypeScript

Landing page da CenterShip migrada para Next.js 14 (App Router) com TypeScript.

## Estrutura do projeto

```
centership-nextjs/
├── app/
│   ├── layout.tsx          # Root layout + metadata SEO
│   └── page.tsx            # Composição de todas as seções
├── components/
│   ├── Navbar.tsx           # Barra de navegação fixa
│   ├── Navbar.module.css
│   ├── ScrollProgress.tsx   # Barra de progresso de scroll
│   ├── FloatingCTA.tsx      # Botão flutuante WhatsApp
│   └── FloatingCTA.module.css
├── sections/
│   ├── Hero.tsx / .module.css
│   ├── Ticker.tsx / .module.css
│   ├── About.tsx / .module.css
│   ├── Services.tsx / .module.css
│   ├── Process.tsx / .module.css
│   ├── Differentials.tsx / .module.css
│   ├── Portfolio.tsx / .module.css
│   ├── Testimonials.tsx / .module.css
│   ├── FAQ.tsx / .module.css       ← 'use client' (accordion)
│   ├── CTABand.tsx / .module.css
│   ├── Contact.tsx / .module.css   ← 'use client' (form state)
│   └── Footer.tsx / .module.css
├── hooks/
│   ├── useScrollProgress.ts
│   └── useScrollReveal.ts
├── lib/
│   └── cn.ts
├── types/
│   └── index.ts            # Todos os tipos TypeScript
├── data/
│   └── index.ts            # Todo o conteúdo estático centralizado
├── styles/
│   └── globals.css         # Design tokens + reset + helpers
├── public/                 # Imagens/assets estáticos
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

## Convenções

- **CSS Modules** para cada componente (zero conflito de classes)
- **Design tokens** centralizados em `styles/globals.css` via `--variáveis` CSS
- **Data layer** centralizado em `data/index.ts` — edite o conteúdo em um só lugar
- **`'use client'`** apenas onde necessário (FAQ accordion, Contact form, ScrollProgress)
- **Server Components** para todo o restante — performance máxima

## Próximas etapas (Etapas 2–N)

- [ ] Etapa 2: Responsividade mobile completa
- [ ] Etapa 3: Animações com Framer Motion
- [ ] Etapa 4: Integração de formulário (Resend / EmailJS / API Route)
- [ ] Etapa 5: Imagens reais no Portfolio (next/image)
- [ ] Etapa 6: Deploy Vercel + domínio
