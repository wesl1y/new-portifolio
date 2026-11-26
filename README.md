# Weslly Vitor — portfólio imersivo

Portfólio de página única feito com Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger e Lenis. A navegação combina uma abertura fixada ao scroll, movimento com scrub, parallax e uma galeria horizontal de projetos em telas grandes. Em telas menores, os projetos aparecem em uma sequência vertical. A preferência do sistema por movimento reduzido desativa essas animações.

O modo claro é o padrão na primeira visita. O botão **Theme / Tema**, no cabeçalho, alterna entre claro e escuro em toda a página, incluindo as artes conceituais, o menu móvel e os controles nativos do navegador. A escolha fica salva no navegador e é restaurada antes da primeira pintura da página. Se o armazenamento estiver bloqueado, a troca continua funcionando durante a visita. As cores são centralizadas nas variáveis de `app/globals.css`.

## Idiomas

O título de apresentação é **Software Development Engineer** nos dois idiomas. O site abre em **inglês** na primeira visita, independentemente do idioma do navegador. O botão de idioma no cabeçalho mostra **PT** para traduzir para português e **EN** para voltar ao inglês. A escolha fica salva no navegador; o atributo `lang`, os rótulos de acessibilidade e a descrição da página acompanham o idioma escolhido.

Os textos de interface ficam em `data/site-copy.ts`, o conteúdo em português em `data/portfolio.ts` e a tradução profissional em inglês em `data/portfolio.en.ts`. Nomes próprios e de projetos são preservados. Os cargos históricos continuam fiéis ao currículo. O PDF original continua em português e o botão o identifica como **PDF · PT-BR**.

O cursor elástico acompanha o mouse com uma mola amortecida, deforma o contorno na direção do movimento e se expande sobre links e botões. Ele usa as cores do tema ativo. Em telas de toque, movimento reduzido, alto contraste e campos de edição, o cursor nativo é preservado. O efeito pausa quando chega ao repouso e não intercepta cliques. A implementação fica em `components/ElasticCursor.tsx`.

No hero, o laptop ilustrativo exibe um trecho de código fictício. A tampa acompanha o scroll até fechar e reabre quando a rolagem volta. Em movimento reduzido, ela permanece aberta.

Tampa e base compartilham largura, profundidade e eixo de dobradiça nas variáveis `.laptop-device`. O ângulo de fechamento é calculado a partir de `--laptop-base-angle`, mantendo as bordas alinhadas em todos os tamanhos de tela.

## Tipografia e nome

Orbitron é a fonte dos títulos e da identidade; JetBrains Mono aparece nos textos, na navegação e no código ilustrativo. As versões variáveis são servidas pelo próprio site via `next/font/local`, usando os pacotes Fontsource incluídos nas dependências.

O nome principal usa Text Scramble na entrada e ao passar o ponteiro sobre ele: os caracteres se reorganizam até formar Weslly Vitor em cerca de 1,25 segundo. Cada letra mantém seu espaço para evitar saltos no layout. Leitores de tela recebem o nome completo, e a preferência por movimento reduzido mantém o texto estático. A animação fica em `components/ScrambleName.tsx`.

## Conteúdo profissional

A apresentação, os contatos, as quatro experiências profissionais, a formação e as seis categorias de competências foram preenchidos a partir do currículo enviado em 26/11/2026. Os períodos e os resultados numéricos foram preservados; experiências simultâneas continuam com suas datas originais. Node.js permanece identificado como conhecimento.

Educ+Saúde, Escola 10, Pequenos Passos e o sistema de passagem de turno 24×7 têm descrições baseadas no documento. “Passagem de turno” é um título descritivo da solução da residência BRISA/UFAL, sem atribuir um nome comercial ao sistema. CondoTech, SisHOSP e AVALIES continuam com conteúdo em preparação, conforme solicitado. As artes continuam identificadas como conceituais.

O currículo original está em `public/curriculo-weslly-vitor.pdf` e pode ser baixado pelo site. LinkedIn e GitHub seguem sem links até que sejam fornecidos.

A seção About usa o retrato original fornecido por Weslly em `public/images/weslly-vitor-portrait.png`, com enquadramento vertical responsivo que preserva o rosto e a luz verde. O arquivo é servido localmente, sem edição da fotografia. O monograma WV com os três círculos foi movido para a seção Focus, substituindo o sinal de mais.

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
- Atualize o perfil, as experiências, a formação e as competências em `data/portfolio.ts`.
- Preencha `profile.linkedin` e `profile.github` quando os links forem fornecidos. Eles só aparecem quando houver valores reais.
- Substitua as artes abstratas em `components/Portfolio.tsx` por imagens ou vídeos autorizados. Cada arte atual está identificada na interface como **visual conceitual**.
- Complete as descrições de CondoTech, SisHOSP e AVALIES quando os detalhes forem fornecidos.
- Ajuste cores, fontes e ritmo no arquivo `app/globals.css`.
- Ajuste o código ilustrativo e a estrutura do laptop em `components/Portfolio.tsx`; a profundidade visual fica em `app/globals.css`.

O projeto usa `output: "export"` em `next.config.ts`, portanto não depende de um servidor Next.js em produção. Se adicionar recursos de servidor mais tarde, revise essa configuração.
