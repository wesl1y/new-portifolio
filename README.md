# Weslly Vitor — portfólio imersivo

Portfólio de página única feito com Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger e Lenis. A navegação combina uma abertura fixada ao scroll, movimento com scrub, parallax e um carrossel de projetos em arco 3D, com abertura em tela cheia e galeria vertical curvada. A rolagem vertical percorre os sete projetos no computador e no celular. A seção permanece fixa durante a sequência; depois do último projeto, a página segue para Sobre. Ao subir, a sequência é percorrida em sentido contrário. A preferência do sistema por movimento reduzido desativa essas animações.

O modo claro é o padrão na primeira visita. O botão **Theme / Tema**, no cabeçalho, alterna entre claro e escuro em toda a página, incluindo as artes conceituais, o menu móvel e os controles nativos do navegador. A escolha fica salva no navegador e é restaurada antes da primeira pintura da página. Se o armazenamento estiver bloqueado, a troca continua funcionando durante a visita. As cores são centralizadas nas variáveis de `app/globals.css`.

## Idiomas

O título de apresentação é **Software Development Engineer** nos dois idiomas. O site abre em **inglês** na primeira visita, independentemente do idioma do navegador. O botão de idioma no cabeçalho mostra **PT** para traduzir para português e **EN** para voltar ao inglês. A escolha fica salva no navegador; o atributo `lang`, os rótulos de acessibilidade e a descrição da página acompanham o idioma escolhido.

Os textos de interface ficam em `data/site-copy.ts`, o conteúdo em português em `data/portfolio.ts` e a tradução profissional em inglês em `data/portfolio.en.ts`. Nomes próprios e de projetos são preservados. Os cargos históricos continuam fiéis ao currículo. As versões originais do currículo em inglês e português ficam disponíveis para download, identificadas como **PDF · EN** e **PDF · PT-BR**.

O cursor elástico acompanha o mouse com uma mola amortecida, deforma o contorno na direção do movimento e se expande sobre links e botões. Ele usa as cores do tema ativo. Em telas de toque, movimento reduzido, alto contraste e campos de edição, o cursor nativo é preservado. O efeito pausa quando chega ao repouso e não intercepta cliques. A implementação fica em `components/ElasticCursor.tsx`.

No hero, o laptop ilustrativo exibe um trecho de código fictício. A tampa acompanha o scroll até fechar e reabre quando a rolagem volta. Em movimento reduzido, ela permanece aberta.

Tampa e base compartilham largura, profundidade e eixo de dobradiça nas variáveis `.laptop-device`. O ângulo de fechamento é calculado a partir de `--laptop-base-angle`, mantendo as bordas alinhadas em todos os tamanhos de tela.

## Tipografia e nome

Orbitron é a fonte dos títulos e da identidade; JetBrains Mono aparece nos textos, na navegação e no código ilustrativo. As versões variáveis são servidas pelo próprio site via `next/font/local`, usando os pacotes Fontsource incluídos nas dependências.

O nome principal usa Text Scramble na entrada e ao passar o ponteiro sobre ele: os caracteres se reorganizam até formar Weslly Vitor em cerca de 1,25 segundo. Cada letra mantém seu espaço para evitar saltos no layout. Leitores de tela recebem o nome completo, e a preferência por movimento reduzido mantém o texto estático. A animação fica em `components/ScrambleName.tsx`.

## Conteúdo profissional

A apresentação, os contatos, as quatro experiências profissionais, a formação e as seis categorias de competências foram preenchidos a partir do currículo enviado em 26/11/2026. Os períodos e os resultados numéricos foram preservados; experiências simultâneas continuam com suas datas originais. Node.js permanece identificado como conhecimento.

Educ+Saúde, Escola 10, Pequenos Passos e o sistema de passagem de turno 24×7 têm descrições baseadas no documento. “Passagem de turno” é um título descritivo da solução da residência BRISA/UFAL, sem atribuir um nome comercial ao sistema. CondoTech e SisHOSP foram completados com os textos enviados pelo autor em 27/11/2026. AVALIES tem um resumo das funcionalidades visíveis nas telas fornecidas; sua stack e participação técnica não foram presumidas. Projetos sem capturas fornecidas continuam com artes identificadas como conceituais.

CondoTech e SisHOSP apresentam um resumo e a stack principal no cartão, com o botão **Explore project / Explorar projeto** para abrir a apresentação e **Project details / Detalhes do projeto** para consultar os três parágrafos completos e todos os conceitos fornecidos. O conteúdo integral está disponível nos dois idiomas, em um diálogo com rolagem própria, fechamento por botão ou Escape e pausa da rolagem do portfólio. Não foram criadas imagens de interface para esses projetos. No CondoTech, a arquitetura está descrita como multiusuário; no SisHOSP, o cliente C++ é identificado como a aplicação que envia JSON para a API.

Os currículos originais em português (`public/curriculo-weslly-vitor.pdf`) e inglês (`public/curriculo-weslly-vitor-en.pdf`) podem ser baixados nas seções About/Sobre, Experience/Experiência e Contact/Contato. Os dois idiomas ficam disponíveis, com a versão correspondente ao idioma do site em primeiro lugar e identificação do idioma e formato PDF em cada botão. O arquivo em inglês foi fornecido pelo autor em 27/11/2026 e preservado sem alterações. LinkedIn e GitHub seguem sem links até que sejam fornecidos.

A seção About usa o retrato original fornecido por Weslly em `public/images/weslly-vitor-portrait.png`, com enquadramento vertical responsivo que preserva o rosto e a luz verde. O arquivo é servido localmente, sem edição da fotografia. O monograma WV com os três círculos foi movido para a seção Focus, substituindo o sinal de mais.

## Capturas do Educ+Saúde

O cartão do Educ+Saúde abre uma galeria com quatro capturas reais enviadas em 27/11/2026. Há navegação vertical curvada, seleção de telas, ampliação para o tamanho original e fechamento por botão ou Escape. O foco permanece no diálogo e a rolagem do portfólio pausa durante a consulta. Os controles e as descrições acompanham o idioma; a interface capturada permanece em português.

Os únicos arquivos de capturas incluídos em `public/images/educ-saude/` são:

| Arquivo | Captura original | Conteúdo selecionado |
| --- | --- | --- |
| `coverage-dashboard.png` | `08-23-48` | Mapa de cobertura e indicadores consolidados no nível estadual, sem seleção de cidade nem registros individuais. |
| `bmi-prevalence-map.png` | `08-23-57` | Mapa de prevalência de IMC por município, sem município selecionado e sem registros individuais, incluído a pedido expresso do usuário. |
| `school-filters.png` | `08-26-56` | Filtros por gerência regional e município, sem registros de estudantes. |
| `data-export.png` | `08-25-07` | Seleção de instituições para exportação, sem conteúdo de planilhas. |

Os arquivos preservam os pixels originais. Os metadados PNG foram inspecionados: somente data de criação e identificação do aplicativo de captura. O cadastro de estudantes com IMC por turma, as telas de turmas/escolas com contagens locais e as telas com saudação da conta não foram copiados para os arquivos públicos nem para o pacote do projeto.

A seleção prioriza a minimização de dados prevista no art. 6º da LGPD e evita a exposição de informações de saúde de grupos pequenos. Trata-se de revisão visual limitada, não de certificação de anonimização ou parecer jurídico. A autorização institucional para divulgar telas internas deve ser confirmada antes de uma publicação externa. Referência: [LGPD, arts. 5º, 6º, 12 e 14](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm).

## Captura do Escola 10

O Escola 10 apresenta somente a tela de acesso fornecida em 27/11/2026, conforme solicitado pelo autor. Ela é a capa do cartão e pode ser ampliada na resolução original de 1845 × 991 pixels. As legendas e descrições alternativas estão disponíveis nos dois idiomas do portfólio. Como há apenas uma imagem, não há seleção entre telas.

O único arquivo de imagem deste projeto é `public/images/escola-10/login-portal.png`. A captura preserva os pixels originais e mostra o formulário de autenticação sem credenciais preenchidas. As três capturas anteriores do dashboard foram retiradas dos arquivos públicos, da exportação estática e do pacote do projeto.

Os metadados da imagem contêm somente data de criação e identificação do aplicativo de captura. A imagem ilustra a interface; a participação profissional no projeto continua descrita a partir do currículo.

## Captura da Passagem de Turno

O projeto Passagem de Turno usa a captura `09-37-31` enviada em 27/11/2026 como capa e imagem ampliável. O arquivo original está em `public/images/passagem-de-turno/shift-receipt.png`, com resolução de 1845 × 991 pixels. A tela apresenta o recebimento de um turno, com relatório geral, seleção de ocorrências pendentes e observações do recebimento. As descrições estão nos dois idiomas; os textos da captura permanecem em português.

A imagem preserva os pixels originais e tem somente os metadados de criação e do aplicativo de captura. Como há uma única captura, a visualização não mostra controles de seleção entre telas.

## Capturas do AVALIES

O AVALIES apresenta quatro capturas fornecidas em 27/11/2026, com o painel inicial como capa e uma galeria com ampliação. Todos os arquivos têm resolução de 1845 × 991 pixels e ficam em `public/images/avalies/`. As descrições estão em português e inglês.

| Arquivo | Conteúdo |
| --- | --- |
| `overview-dashboard.png` | Painel inicial, com seções de avaliações em andamento e próximas avaliações. |
| `assessment-instruments.png` | Instrumentos avaliativos, busca, filtros e ações sobre os registros. |
| `institutions.png` | Cadastro de instituições, abreviações, cidades e ações de gestão. |
| `users-demo.png` | Gestão de usuários com nomes, CPFs e matrículas fictícios, conforme confirmação explícita do autor. |

A captura de usuários é identificada como **dados fictícios** no seletor, na descrição alternativa e na legenda da galeria. Essa confirmação é específica dos dados pessoais da tela de usuários; ela não foi ampliada para declarar fictícios os nomes das instituições nas demais telas. Os arquivos preservam os pixels originais e contêm somente metadados de criação e do aplicativo de captura.

## Telas do Pequenos Passos

As 12 telas enviadas pelo autor substituem a arte conceitual do Pequenos Passos. O autor confirmou que todos os dados são fictícios; a indicação aparece na capa, no cabeçalho e no rodapé da galeria, em português e inglês. Os arquivos originais permanecem sem alterações em `public/images/pequenos-passos/`, e não contêm metadados textuais ou EXIF.

A capa apresenta três telas verticais em molduras de celular. A galeria preserva a proporção original, permite escolher qualquer tela por um seletor e oferece anterior/próxima com indicação de posição. A ampliação usa a largura nativa de cada arquivo, incluindo as capturas de 749 e 764 pixels, e permite rolar a imagem. As imagens do app continuam em português; controles e descrições acompanham o idioma do portfólio.

| Arquivo | Imagem fornecida | Tela |
| --- | --- | --- |
| `welcome-sign-in.png` | `image12.png` | Boas-vindas e acesso |
| `platform-administration.png` | `image14.png` | Administração geral |
| `school-management.png` | `image17.png` | Gestão da escola |
| `quick-actions.png` | `image6.png` | Ações rápidas e turmas |
| `class-overview.png` | `image5.png` | Visão da turma |
| `school-metrics.png` | `image4.png` | Métricas de avaliação |
| `student-assessment.png` | `image7.png` | Avaliação do aluno |
| `assessment-history.png` | `image8.png` | Histórico de avaliações |
| `assessment-details.png` | `image16.png` | Detalhes da avaliação |
| `edit-assessment.png` | `image15.png` | Editar avaliação |
| `report-builder.png` | `image9.png` | Configurar relatórios |
| `individual-report.png` | `image2.png` | Relatório individual |

## Carrossel 3D e galeria curvada

Adaptação implementada em 02/12/2026 a partir do artigo [Mathias Adolfsson ’26: A Curved Carousel, a Barrel Gallery and Motion with a Life of Its Own](https://tympanus.net/codrops/2026/11/05/mathias-adolfsson-portfolio/). Os trechos do artigo orientam a posição dos painéis em um arco oval, a interpolação do movimento e a deformação relacionada à velocidade. A implementação foi adaptada ao React/Next.js existente usando Three.js, shaders GLSL e GSAP. Usa somente as imagens locais aprovadas para cada projeto.

- O carrossel acompanha o progresso da rolagem vertical, do primeiro ao último projeto, usando ScrollTrigger. A seção permanece fixa por um trecho finito e é liberada ao final; a rolagem inversa retorna pela mesma sequência. Anterior/próximo, seleção nominal e teclado continuam disponíveis como alternativas e sincronizam a posição da página. Não é necessário arrastar nem clicar para percorrer os projetos.
- A capa escolhida sai do arco, amplia e se achata antes da entrada da galeria vertical. Ao fechar, volta ao carrossel. Um único canvas é movido entre a seção e o diálogo.
- A galeria aceita rolagem, arraste vertical, seletor de telas e anterior/próxima. Título, descrição alternativa, legenda e posição acompanham a imagem central. Os detalhes do projeto continuam acessíveis no painel de informações.
- A ampliação exibe o arquivo original na largura nativa. O enquadramento normal reserva espaço para cabeçalho, legenda e controles, inclusive no celular.
- Pequenos Passos mantém a identificação de dados fictícios. AVALIES mantém a indicação específica da captura de usuários. Escola 10 continua exclusivamente com a tela de acesso. CondoTech e SisHOSP usam capas conceituais identificadas e abrem seus textos completos.
- A biblioteca 3D é carregada perto da seção. O desenho pausa fora da tela e quando o movimento termina. Texturas são reutilizadas e liberadas no encerramento. Movimento reduzido ou indisponibilidade de WebGL usa uma apresentação plana com os mesmos conteúdos e controles.

Arquivos principais: `components/ProjectShowcase.tsx` (interface, acessibilidade e diálogo) e `lib/project-scene.ts` (geometria, shaders, gestos e transições). As legendas continuam em `data/project-media.ts`; traduções dos controles, em `data/site-copy.ts`.

Verificações no navegador: progressão dos projetos pela rolagem vertical, liberação da seção Sobre ao final, retorno ao rolar para cima, troca por scroll em 390 × 844 pixels, seleção de projetos, abertura da galeria, troca de imagens e legendas, seletor das 12 telas de Pequenos Passos, ampliação de 720 × 1600 pixels, descrição integral do CondoTech, fechamento por Escape, temas claro/escuro e interface em inglês/português. O enquadramento da galeria foi conferido também em 390 × 844 pixels.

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
- Cadastre capturas em `data/project-media.ts`. Educ+Saúde, Escola 10, Passagem de Turno, AVALIES e Pequenos Passos têm capturas fornecidas pelo autor; o campo `demo` identifica os dados fictícios do Pequenos Passos. CondoTech e SisHOSP seguem com artes identificadas como **visual conceitual**.
- Acrescente as tecnologias e a participação técnica em AVALIES quando os detalhes forem fornecidos. CondoTech e SisHOSP já têm conteúdo confirmado pelo autor.
- Ajuste cores, fontes e ritmo no arquivo `app/globals.css`.
- Ajuste o código ilustrativo e a estrutura do laptop em `components/Portfolio.tsx`; a profundidade visual fica em `app/globals.css`.

O projeto usa `output: "export"` em `next.config.ts`, portanto não depende de um servidor Next.js em produção. Se adicionar recursos de servidor mais tarde, revise essa configuração.
