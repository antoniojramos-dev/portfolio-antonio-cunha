# Portfólio — Antônio José Ramos Cunha

Site pessoal de **Antônio José Ramos Cunha**, estudante de Engenharia da Computação na Universidade CEUMA (São Luís, MA), com foco em **UI/UX Design** e **desenvolvimento front-end**.

O visual segue a direção "Caderno Técnico": papel off-white, tipografia editorial, linhas finas de grade e um vermelho de caneta como cor de destaque. O site é uma página única, com navegação por âncoras, tema claro/escuro e conteúdo em português.

## Seções

Hero com apresentação e disponibilidade para estágio, Sobre, Competências (com níveis), Certificações, Formação e Contato.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion e Lucide Icons. Tipografia com Instrument Serif (títulos), Inter (texto) e JetBrains Mono (rótulos).

## Como rodar

```bash
pnpm install
pnpm dev:static     # desenvolvimento em http://localhost:3000
pnpm build:static   # build estático em dist/public
pnpm check          # verificação de tipos
```

## Como editar o conteúdo

Todo o texto do site está em [`client/src/data/content.ts`](client/src/data/content.ts): nome, bio, competências, certificações, formação e links de contato.

- **GitHub:** ajuste `profile.github` com o endereço do seu perfil.
- **Imagem de compartilhamento:** gere novamente com `python3 scripts/make-og-image.py` (requer Pillow e as fontes indicadas no script).
- **Nova seção:** crie o componente em `client/src/components`, inclua-o em `client/src/pages/Home.tsx` e registre o item em `navigation` (mesmo `id` da âncora).

## Estrutura

```
client/
  index.html          metadados, SEO e fontes
  public/             favicon, imagem Open Graph e manifesto de rotas
  src/
    components/       seções e componentes reutilizáveis
    data/content.ts   todo o conteúdo editável
    pages/Home.tsx    composição da página
    index.css         tokens de cor, tipografia e utilitários
scripts/
  make-og-image.py    geração da imagem de compartilhamento
```

## Publicação

O build estático fica em `dist/public` e pode ser publicado em qualquer hospedagem estática, como GitHub Pages, Vercel ou Netlify.
