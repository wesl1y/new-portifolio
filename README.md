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

A seção About usa o retrato original fornecido por Weslly em `public/images/weslly-vitor-portrait.png`, com enquadramento vertical responsivo que preserva o rosto e a luz verde. O arquivo é servido localmente, sem edição da fotografia. A seção Focus apresenta agora a animação Tube Text com o nome Weslly Vitor, no espaço anteriormente ocupado pelo monograma WV.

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

## Profundidade no retrato da seção Sobre

O retrato usa a técnica do repositório **Depth Map Effect**, de Christian Ortiz, fornecido pelo autor: leitura de um mapa de profundidade e deslocamento das coordenadas da foto por shader. A adaptação usa o Three.js já instalado, sem adicionar React Three Fiber ou o painel de ajustes do exemplo.

- `components/DepthPortrait.tsx`: foto acessível original, carregamento próximo da seção e preferência de movimento.
- `lib/portrait-depth.ts`: shader, enquadramento responsivo, suavização do mouse, pausa fora da tela e liberação dos recursos gráficos.
- `public/images/weslly-vitor-portrait-depth.png`: mapa auxiliar criado para este retrato com a ferramenta integrada de geração de imagens; é uma estimativa visual de profundidade. A fotografia original não foi modificada.
- O movimento acompanha o mouse e retorna ao centro quando ele sai da foto. Dispositivos apenas com toque, movimento reduzido, falha de carregamento ou indisponibilidade de WebGL mantêm a imagem estática. A animação de rolagem do laptop continua independente.

Prompt utilizado para o mapa auxiliar:

> Use case: precise-object-edit. Asset type: auxiliary grayscale depth texture for a WebGL portrait depth-parallax shader, NOT a replacement photograph. Convert this exact supplied portrait into a smooth monocular inverse-depth map. Output only the depth texture, portrait aspect ratio 2:3, matching the original framing and coordinates precisely: bald man's scalp begins about y=14%, head at x=24%-79%, glasses span x=20%-74%, nose near x=39%, beard down to y=66%, shoulders below. Preserve exact silhouette, head/face/neck/shoulder positions and contours. Solid near-black far background; smooth midgray shoulders and chest; brighter near face, glasses and forehead; nose brightest (nearest camera), ears farther/darker, gentle continuous rounded facial depth gradients. This is geometric depth, not grayscale photographic luminance: ignore green rim light, shadows, skin texture, beard hair and shirt brightness. No photographic detail, no lighting, no text, no visible colors, no invented shapes, no changes of pose, crop or proportions. Maintain accurate alignment with input, softly antialiased boundaries.

## Text Slide nos controles

`components/TextSlide.tsx` aplica a troca vertical do texto aos botões de tema, idioma, seleção de projetos, galeria e downloads, além dos links de navegação. A animação por CSS mantém o espaço do rótulo reservado, preserva os ícones e acompanha as traduções. O texto duplicado é decorativo (`aria-hidden`), para que leitores de tela anunciem o rótulo uma única vez. O efeito responde ao mouse e ao foco visível do teclado; fica desativado com movimento reduzido e não mantém hover artificial em telas de toque. Botões desabilitados não animam.

## Tube Text na seção Foco

`components/TubeName.tsx` adapta o terceiro efeito do tutorial de David Faure, [Creating 3D Scroll-Driven Text Animations with CSS and GSAP](https://tympanus.net/codrops/2025/11/04/creating-3d-scroll-driven-text-animations-with-css-and-gsap/) ([demo Tube](https://tympanus.net/Tutorials/3DTextScroll/index3.html)). O nome Weslly Vitor aparece em oito faces distribuídas com seno/cosseno em torno do eixo vertical. Perspectiva e transformações CSS preservam a profundidade; GSAP/ScrollTrigger vincula uma volta completa ao progresso da seção, com suavização e retorno ao rolar para cima.

A adaptação ocupa o espaço do antigo WV, preserva os textos da seção e usa a tipografia e as cores do portfólio. No celular, entra no fluxo abaixo do título; o raio acompanha a largura disponível. A seção não recebe um novo trecho fixo de rolagem. Não há bibliotecas adicionais. Movimento reduzido ou ausência de JavaScript mostra o nome estático; as repetições são decorativas e não são anunciadas por leitores de tela.

## Text Block Reveal nos títulos

`components/BlockRevealText.tsx` implementa a revelação com faixa sólida verde `#BAFF65`, inspirada na referência visual [Lando Norris](https://landonorris.com/). Foi aplicada aos títulos de Focus/Foco, Projetos, Sobre, Experiência, Formação e Contato, além do texto de apresentação da seção Foco. Esses textos deixam de usar o antigo fade/movimento de entrada; os demais conteúdos mantêm suas animações existentes. O título e a apresentação de Foco disparam em `top 90%`, assim que entram na viewport, evitando uma área vazia enquanto o centro de títulos longos ainda está abaixo da tela. O espaçamento superior foi reduzido e, a partir de 1600px, a descrição ocupa a lateral direita sem empurrar o título. O Tube Text permanece dentro da área da seção.

Cada linha real é medida com DOM Range, preservando o texto original, as quebras, o itálico e as regras tipográficas. Faixas e cópias decorativas recortadas por linha ficam em posição absoluta: nenhuma letra é dividida ou movida e nenhum espaço é adicionado ao layout. A faixa expande em 0,45 s; só quando cobre a linha o texto torna-se visível atrás dela; a faixa então encolhe em 0,55 s pelo lado oposto. As linhas começam com intervalo de 0,16 s e easing `power3.inOut`. O título do Focus tem as três linhas independentes solicitadas.

```tsx
<BlockRevealText
  as="h2"
  id="example-heading"
  animationKey={locale}
  color="#BAFF65"
  duration={{ enter: 0.45, exit: 0.55 }}
  delay={0}
  stagger={0.16}
  direction="left-to-right"
  start="top 88%"
>
  Solutions<br />that connect<br /><em>systems.</em>
</BlockRevealText>
```

`trigger` aceita um seletor, elemento ou ref para outro gatilho; por padrão, o próprio título dispara pelo ScrollTrigger. `direction` também aceita `right-to-left`; `duration` pode ser um número para os dois trechos ou o objeto acima. `as`, `className` e `id` preservam a marcação e os seletores existentes. `animationKey` reinicia a revelação após tradução. `replay` permite repetir após voltar acima do texto, quando ele estiver completamente fora da tela; está habilitado nos dois blocos da seção Foco para que a animação seja vista também em uma nova visita a partir do início. O observer dessa repetição também é desconectado ao desmontar.

Uma inicialização no head evita o flash de texto antes da hidratação. Sem JavaScript ou com movimento reduzido, o texto permanece visível. As cópias e faixas são ocultas para leitores de tela; o título recebe seu nome acessível. Ao concluir, as camadas temporárias são removidas e apenas o texto original permanece. Ao desmontar ou mudar a configuração, timelines, ScrollTriggers, frames e observers são limpos. A medição aguarda as fontes locais e acompanha redimensionamentos; se houver resize durante a execução, o texto é finalizado para evitar recortes desalinhados.

Verificação: as medidas de largura, altura, fonte, tamanho, entrelinha, espaçamento entre letras e margens dos seis títulos coincidiram antes e depois da integração no mesmo viewport.

## Fundo interativo de pontos

`components/AnimatedBackground.tsx` adapta a interação da referência [Dot Grid, React Bits](https://reactbits.dev/backgrounds/dot-grid) com um único Canvas 2D decorativo. Pequenos pontos `#BAFF65`, com opacidade baixa, respondem à proximidade e à velocidade do cursor por uma mola amortecida. Um movimento ambiente lento permanece ativo sem movimento do mouse. Não há ondas de clique nem novas dependências gráficas.

- As propriedades `color`, `gap`, `dotSize`, `opacity` e `proximity` ajustam a aparência e a interação. `contentSelector` e `sectionSelector` permitem reutilização em outro conteúdo.
- ScrollTrigger calcula a participação das seções visíveis e suaviza a intensidade com GSAP. Cada seção configura `data-background-intensity`; projetos e retrato usam valores menores.
- O canvas repinta as cores originais de cada seção por meio de `--dot-section-color`, inclusive durante os trechos fixados de rolagem. Só após o primeiro desenho os fundos dessas seções ficam transparentes. Sem JavaScript, sem contexto 2D ou em cores forçadas, os fundos CSS originais permanecem disponíveis. Nenhuma medida ou regra de tipografia é alterada.
- A camada fica atrás do conteúdo, não recebe eventos e é oculta para leitores de tela. O cursor personalizado, o laptop, a galeria e as demais animações continuam independentes.
- O desenho é limitado a 30 fps e aproximadamente 1.400 pontos; no celular há maior espaçamento, resolução limitada, 15 fps e movimento menor, sem resposta ao toque. Movimento reduzido exibe uma grade estática.
- A animação pausa quando o documento ou conteúdo não está visível, quando o menu está aberto ou quando uma galeria está aberta. Listeners, observers, ScrollTrigger, tween e frames são liberados ao desmontar.

Verificações no navegador: aparência nos temas claro e escuro, versão de 390 × 844 pixels, cliques nos controles de tema, pausa e retomada pelo menu móvel e continuidade das cores nas seções fixadas.

## Trajetória profissional interativa

`components/ExperienceTimeline.tsx` preserva as duas colunas, os textos, os períodos e os estilos tipográficos existentes. A adaptação combina o acompanhamento cronológico da referência [Chrono Rail Timeline](https://gsapvault.com/effects/chrono-rail-timeline), a linha progressiva de [Timeline](https://ui.aceternity.com/components/timeline) e a leitura com coluna fixa de [Sticky Scroll Reveal](https://ui.aceternity.com/components/sticky-scroll-reveal). A implementação usa GSAP/ScrollTrigger já instalados, sem adicionar dependências nem reproduzir o trilho horizontal da referência.

- A coluna esquerda usa `position: sticky` no desktop, mantendo título, descrição e currículos juntos. Não há nova fixação por GSAP, espaço artificial de rolagem ou interceptação da roda do mouse. Abaixo de 900 px, ou quando a coluna não cabe na altura disponível, ela acompanha o fluxo para manter todos os controles acessíveis.
- Um trilho absoluto ocupa o espaço ao lado da coluna direita, sem deslocar os artigos. A altura é medida entre o primeiro e o último ponto; GSAP suaviza o preenchimento verde `#BAFF65` e o indicador horizontal da coluna esquerda a partir da mesma posição de leitura. O ponto da experiência ativa recebe iluminação suave.
- O indicador mostra a posição da experiência e os anos extraídos dos períodos reais, na ordem já cadastrada: `2025 — 2026`, `2025 — 2026`, `2024 — 2025` e `2023 — 2025`. A troca de período tem movimento vertical curto; não são inventados anos intermediários.
- Título principal e cargos reutilizam `BlockRevealText`. Datas, organização, contribuições e tecnologias recebem máscaras, deslocamento vertical curto e stagger. As máscaras são removidas ao terminar para preservar inclusive os marcadores das listas. As animações genéricas anteriores foram retiradas somente desse conteúdo para não disputar suas transformações.
- Os currículos têm atração magnética limitada a 5 px no mouse; foco de teclado retorna os botões ao centro. As tags ganham transições discretas de borda e cor. Toque e movimento reduzido desativam o magnetismo.
- No celular os movimentos e intervalos são menores. Movimento reduzido mantém os conteúdos imediatamente visíveis e atualiza o progresso sem interpolação. Leitores de tela recebem os textos originais, a indicação da etapa atual e um progresso nomeado, sem anúncios contínuos dos anos decorativos.
- A medição é atualizada após fontes, traduções e redimensionamentos; a prioridade de refresh considera primeiro os pins existentes do laptop e dos projetos. MatchMedia, timelines, ScrollTrigger, listeners, observers, tweens magnéticos e frames são limpos ao desmontar.

Verificação no navegador: coluna fixa a 115 px no desktop, avanço e retorno dos indicadores, destaque da experiência e correspondência dos anos, títulos e dados em português/inglês, fluxo estático da coluna esquerda em 390 × 844 px e ausência de overflow horizontal nesse tamanho.

## Inicialização de Knowledge & Skills

`components/KnowledgeSkills.tsx` integra a formação e o grid existentes com GSAP/ScrollTrigger e CSS. As referências são [Spotlight Card](https://reactbits.dev/components/spotlight-card), [Tilted Card](https://reactbits.dev/components/tilted-card), [Glowing Effect](https://ui.aceternity.com/components/glowing-effect) e [Decrypted Text](https://reactbits.dev/text-animations/decrypted-text). A adaptação não adiciona bibliotecas, canvas, escalas de proficiência ou barras de conhecimento.

- O título mantém `BlockRevealText`, com faixas verdes independentes para as linhas de “Knowledge / that delivers.” e sua tradução.
- Um SVG absoluto sobre a borda original da formação desenha o contorno `#BAFF65` por `stroke-dashoffset`. Só após o desenho entram as informações, por máscaras e stagger. O traço se apaga ao concluir, preservando a borda e as cores originais. O SVG acompanha as dimensões reais do card sem entrar no fluxo.
- Os cards são agrupados pelas linhas reais do CSS Grid. Cada linha dispara uma vez ao atingir `top 88%`: deslocamento de 40 px, opacidade inicial zero, stagger de 0,12 s, duração de 0,7 s e `power3.out`. Os nomes das tecnologias entram individualmente com deslocamento horizontal de 7 px e stagger de 0,08 s.
- O spotlight usa verde com opacidade baixa e uma borda iluminada próxima ao ponteiro. A inclinação é limitada a 4 graus, sem zoom. A entrada vertical usa a propriedade CSS `translate`; a inclinação usa variáveis independentes no `transform`, evitando disputa entre hover e rolagem.
- `components/DecryptedText.tsx` acrescenta uma descriptografia de 0,68 s no hover do título, do curso, dos títulos dos grupos e das tecnologias. As palavras originais reservam seu espaço e permanecem no conteúdo acessível. Glifos temporários decorativos respeitam os avanços medidos das letras; são removidos ao concluir ou sair do texto. Não há loop nem descriptografia durante o Block Reveal ou antes de o módulo terminar sua entrada.
- No mobile as entradas têm deslocamentos e intervalos menores; spotlight, inclinação e descriptografia são desativados. Movimento reduzido mantém todas as informações visíveis e desativa as animações. Sem JavaScript, os conteúdos originais continuam disponíveis.
- Redimensionamentos recalculam as linhas e o SVG. Fontes, traduções e pins anteriores são considerados antes da medição final. MatchMedia, timelines, triggers, observers, listeners, frames e tweens são limpos ao desmontar; o hover só trabalha durante a interação e volta ao repouso fora da tela.

Os gatilhos de entrada permanecem registrados até a limpeza do componente, mesmo depois de a animação concluir. Isso evita que a remoção automática modifique a lista de triggers durante o recálculo dos pins em mudanças de breakpoint. O mesmo ajuste foi aplicado aos gatilhos de `BlockRevealText` e às entradas da experiência; o conteúdo continua sendo revelado uma única vez, mantendo a repetição explicitamente configurada na seção Foco.

Verificação: no mesmo viewport desktop, a formação manteve 1019 × 244 px; o grid manteve cards de 328 px de largura, com 258 px na primeira linha e 320 px na segunda. Fontes, padding e conteúdo dos sete cards também coincidiram com a versão anterior. Conferidos ainda a entrada por linhas, os glifos temporários e seu encerramento, spotlight/inclinação, a versão de 390 × 844 px sem overflow horizontal e o retorno ao desktop sem novos erros de ScrollTrigger.

## Controles segmentados da navbar

`components/SegmentedControl.tsx` fornece um grupo de opções com indicador verde deslizante, sem modificar logo, links ou menu. Tema e idioma reutilizam esse componente com fundo escuro, borda discreta, cantos de 3 px, fonte monospace e transições entre 300 e 360 ms. Lua e sol permanecem visíveis e mudam suavemente de rotação/escala; PT e EN permanecem disponíveis lado a lado.

- `ThemeToggle.tsx` mantém a chave `wesley-portfolio-theme`, a inicialização no head e a sincronização entre abas. A transição circular adapta a referência [Animated Theme Toggler, Magic UI](https://magicui.design/docs/components/animated-theme-toggler) com a [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition). A expansão parte do centro da opção acionada e cobre o canto mais distante da viewport em 360 ms. Navegadores sem suporte usam transições convencionais de cores; movimento reduzido aplica o tema diretamente.
- O fundo compartilhado recebe `portfolio-theme-change` e repinta o Canvas sincronamente antes da captura do novo tema. O callback da View Transition não espera frames, evitando o bloqueio causado pela suspensão de pintura nessa etapa. As camadas de snapshots não recebem eventos, mantendo os controles utilizáveis durante a expansão.
- `LanguageToggle.tsx` continua usando `LanguageProvider`, sua persistência e seu tratamento de traduções. Os títulos mantêm `animationKey={locale}` em `BlockRevealText`, reiniciando o Green Block Reveal sem bloquear a navegação.
- Cada seletor usa `radiogroup`, opções `radio`, `aria-checked` e um único ponto de entrada por Tab. Setas escolhem a opção anterior/próxima; Home/End escolhem a primeira/última. Os nomes acessíveis são traduzidos, o idioma de PT/EN é identificado e o foco permanece visível. Enter/Espaço seguem o comportamento nativo de botão.
- Abaixo de 900 px os controles ficam menores; abaixo de 380 px somente os dois seletores são empilhados junto ao menu existente. As opções mantêm áreas de pelo menos 24 px. Movimento reduzido desativa deslizamento/rotação, e cores forçadas usam as cores do sistema.
- Trocas sucessivas cancelam a transição anterior. Desmontagem limpa animações, transições, temporizadores e listeners. Não há dependências adicionais.

Verificações: seleção por clique e setas, troca de idioma com título em estado `playing`, restauração de tema escuro e português após reload, clique no idioma durante a transição de tema, expansão circular observada, viewports de 390 × 844 e 320 × 740 px sem overflow horizontal da página, e retorno às preferências originais da visualização (escuro/inglês).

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


## Contact — Establish Connection

A seção mantém os textos, dados de contato, tipografia, dimensões e downloads existentes. `ContactSection.tsx` integra o encerramento ao Lenis/ScrollTrigger já presente:

- Um estágio com recorte revela o contato sob a borda da seção anterior, sem fixação nem espaço extra no documento. O deslocamento recua de até 180px até zero; no mobile é reduzido.
- `BlockRevealText` mantém a faixa #BAFF65 nas duas linhas do título. A aproximação varia somente de 98,5% a 100%, sem alterar medidas de layout.
- Contatos e elementos do rodapé entram com deslocamento vertical discreto e stagger. E-mail e currículos têm magnetismo limitado a 5px/4px em ponteiros precisos. O e-mail ganha sublinhado; os currículos recebem preenchimento por máscara.
- O Back to Top mantém a âncora e o scroll suave do Lenis, com seta que responde a hover/foco.

`ConnectionOrb.tsx` combina três órbitas CSS com rotações de 64s, 47s e 35s e um Canvas 2D transparente que projeta uma esfera tridimensional de partículas. Não cria outro contexto WebGL nem exige dependências novas. São 340 partículas a aproximadamente 30fps no desktop e 140 a 15fps no mobile, com DPR limitado. Parallax limitado a 8px/6px e expansão das órbitas controlada pelo scroll.

IntersectionObserver e Page Visibility pausam o Canvas e as órbitas fora da viewport ou com a aba oculta. `prefers-reduced-motion` mantém uma representação estática, elimina o magnetismo e as animações de entrada; forced colors oculta a decoração. Triggers, tweens, observadores, quadros e eventos são limpos ao desmontar ou alterar as preferências.

Referências visuais: [Orb](https://reactbits.dev/backgrounds/orb), [Particles](https://reactbits.dev/backgrounds/particles) e [Globe](https://ui.aceternity.com/components/globe). Implementação própria integrada à estrutura atual.
