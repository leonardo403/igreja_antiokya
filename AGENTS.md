# Diretrizes do site da Igreja Antiokya

## Objetivo

Criar um site institucional para a Igreja Antiokya que ajude pessoas a conhecer a comunidade, encontrar informações práticas e participar das atividades. O site deve parecer feito para esta igreja e para sua comunidade local — não um tema genérico de igreja nem uma composição automática de interface.

## Antes de implementar

- Examine o código, as dependências e os padrões já existentes antes de escolher ferramentas ou alterar a estrutura.
- Procure primeiro por identidade visual, logotipo, fotografias, textos e informações oficiais da Igreja Antiokya. Reutilize esses materiais com cuidado; não invente endereço, horários, ministérios, crenças, nomes ou contatos.
- Se faltarem informações essenciais, use conteúdo provisório claramente identificado ou peça os dados necessários. Não publique texto fictício como se fosse oficial.
- Confirme com a igreja a grafia e o significado de “Antiokya”, bem como a pronúncia, se isso for aparecer no conteúdo.

## Direção visual

Busque uma identidade própria, calorosa e editorial, com personalidade derivada da história, das pessoas e dos materiais reais da Antiokya. Dê prioridade a fotografias autênticas da comunidade, hierarquia tipográfica intencional e composição que varie conforme a importância do conteúdo. Use cor, fontes e elementos gráficos somente quando fizerem sentido para a marca existente; não invente uma identidade visual sem evidências.

Evite deliberadamente a aparência de layout gerado por IA ou de template pronto:

- Não use como fórmula um hero centralizado com título enorme sobre foto escurecida, seguido por fileiras repetidas de cards.
- Evite gradientes decorativos, formas abstratas sem função, ícones aleatórios, botões em formato de pílula por padrão, sombras e animações gratuitas.
- Não dependa de fotos de banco ou imagens geradas para representar pessoas e cultos da igreja. Prefira material autorizado e real; use placeholders neutros quando ele não existir.
- Não preencha lacunas com slogans genéricos, números inventados, testemunhos fictícios ou textos religiosos vagos.
- Não replique o visual, a ordem das seções, os textos, os nomes de ministérios ou os ativos da Igreja Sal da Terra.
- Utilizar logo que tem no Instagram da Antiokya, mas não use a marca como se fosse um logotipo oficial. A marca oficial deve ser confirmada com a igreja antes de ser usada.https://www.instagram.com/igrejaantiokya

Uma escolha visual só deve entrar se melhorar compreensão, navegação ou expressão da identidade da Antiokya. Prefira poucos elementos bem resolvidos a muitos efeitos decorativos.

## Referência analisada: Igreja Sal da Terra

Foi analisada a página inicial de [igrejasaldaterra.com](https://www.igrejasaldaterra.com/), apresentada como Igreja Sal da Terra em Uberlândia, São Paulo e Goiânia. O frontend observado combina navegação compacta com logotipo e menu; uma abertura com fotografia, apresentação da igreja e atalhos para visitantes e horários; acesso a mensagens; visão e história; notícias; ministérios; ações sociais; pequenos grupos; e rodapé com navegação e redes sociais.

Pontos úteis como referência de conteúdo e experiência:

- Dar destaque rápido a “sou novo/primeira visita” e a informações de culto.
- Apresentar claramente visão, história, mensagens e formas de participar.
- Organizar notícias, ministérios e ações comunitárias com caminhos para saber mais.
- Manter navegação, redes sociais e informações institucionais fáceis de encontrar.

Use esses aprendizados funcionais, não a solução visual. A Antiokya precisa de identidade, conteúdo, fotografia, estrutura e ritmo próprios. O site [saldaterra.org.br](https://saldaterra.org.br/) também foi consultado; ele se apresenta como Ministério Sal da Terra, com foco em igrejas aliançadas, princípios e iniciativas do ministério, e não deve ser confundido com o site local acima.

## Conteúdo e experiência

- Escreva em português brasileiro, com linguagem acolhedora, direta e coerente com a forma como a própria igreja se comunica.
- Organize a página inicial pelas necessidades reais de quem chega: entender quem é a Antiokya, decidir como visitar e encontrar atividades ou mensagens. Defina a ordem com base no conteúdo confirmado, sem copiar a referência.
- Trate horários, endereço, contato, acessibilidade do local e canais oficiais como informação prioritária quando estiver disponível e validada.
- Use títulos descritivos, links com rótulos claros e chamadas para ação específicas. Evite carrosséis automáticos e menus difíceis de usar.
- Cada imagem informativa deve ter texto alternativo adequado; imagens decorativas devem ser ignoradas por leitores de tela.

## Requisitos de implementação

- Siga a stack e os padrões já presentes no projeto; não adicione dependências sem necessidade.
- Garanta layout responsivo, navegação por teclado, foco visível, contraste legível e respeito a `prefers-reduced-motion`.
- Use HTML semântico e hierarquia correta de títulos. Não use elementos interativos sem rótulo acessível.
- Otimize imagens e carregamento, especialmente no celular; evite animações pesadas e conteúdo que dependa apenas de scripts para ser compreendido.
- Verifique as páginas e estados alterados em tamanhos móveis e desktop. Rode os testes, lint ou build pertinentes ao projeto e informe claramente qualquer validação não executada.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
