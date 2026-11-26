# Wesley Vitor — portfólio imersivo

Portfólio de página única feito com Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger e Lenis. A navegação combina uma abertura fixada ao scroll, movimento com scrub, parallax e uma galeria horizontal de projetos em telas grandes. Em telas menores, os projetos aparecem em uma sequência vertical. A preferência do sistema por movimento reduzido desativa essas animações.

## Executar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Para verificar a versão de produção e gerar os arquivos estáticos em `out/`:

```bash
npm run typecheck
npm run build
```

## Personalizar

- Ajuste os nomes dos projetos e acrescente informações verificadas em `data/portfolio.ts`.
- Preencha `profile.email`, `profile.linkedin` e `profile.github` no mesmo arquivo. Os links só aparecem quando houver valores reais.
- Substitua as artes abstratas em `components/Portfolio.tsx` por imagens ou vídeos autorizados. Cada arte atual está identificada na interface como **visual conceitual**.
- Substitua os textos pendentes das seções Sobre e Experiência quando tiver a biografia, cargos, organizações e períodos confirmados.
- Ajuste cores, fontes e ritmo no arquivo `app/globals.css`.

O projeto usa `output: "export"` em `next.config.ts`, portanto não depende de um servidor Next.js em produção. Se adicionar recursos de servidor mais tarde, revise essa configuração.
