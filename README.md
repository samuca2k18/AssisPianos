# Assis Pianos

Site institucional da **Assis Pianos**, empresa familiar de Fortaleza (desde 1984) que vende, restaura, afina e transporta pianos.

**No ar:** https://www.assispianos.com.br

## O que o site faz

- Apresenta os serviços (venda, restauração e conserto, afinação, transporte), a história, trabalhos, processo e perguntas frequentes.
- Leva o visitante para o WhatsApp, telefone ou Instagram em qualquer ponto da página (inclusive pelo botão flutuante).
- SEO local: metadados, Open Graph, `sitemap.xml`, `robots.txt` e dados estruturados `LocalBusiness` (endereço, telefone, horário).
- Os "anos de tradição" são calculados a partir de 1984 e a página é regerada uma vez por dia (`revalidate` em `app/page.tsx`).

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 3
- Framer Motion (animações ao rolar a página)
- Hospedagem na Vercel

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Onde editar o conteúdo

| O que | Arquivo |
| --- | --- |
| Telefone, WhatsApp, e-mail, endereço, horário | `data/site.ts` (`businessInfo`) |
| Serviços, perguntas frequentes, etapas do processo | `data/site.ts` |
| Seções da página | `components/sections/` |
| Título, descrição e dados para o Google | `app/layout.tsx` |
| Imagens e vídeos | `public/images/`, `public/videos/` |

## Observação

As pastas `src/`, `index.html` e `vite.config.js` são de uma versão antiga do site em Vite e não são usadas pelo Next.js.
