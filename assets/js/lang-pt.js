'use strict';

// Brazilian Portuguese strings for the static page.
// English is the default and lives in index.html; each element tagged with
// data-i18n="key" (innerHTML) or data-i18n-attr="attr:key" (attributes) gets the
// value below when the visitor picks PT. Strings created by JS use I18N.L(en, pt).
window.LANG_PT = {
  "prefs.group": "Preferências de exibição",
  "egg.star": "Uma estrela no canto do céu",
  "egg.term": "Abrir terminal",
  "egg.fossil": "Fóssil escondido",
  "egg.clap": "Claquete escondida",

  "side.more": "Mostrar contatos",
  "side.university": "Universidade",
  "side.age": "Idade",
  "side.location": "Local",

  "nav.about": "Sobre mim",
  "nav.resume": "Currículo",
  "nav.projects": "Projetos",
  "nav.contact": "Contato",

  "about.title": "Sobre mim",
  "about.p1a": "Sou João Pedro, tenho ",
  "about.p1b": " anos e estudo na UFABC. Atualmente moro em Santo André (SP), mas venho de Patos de Minas (MG) e já morei em diversas cidades e estados diferentes, então me adapto facilmente a novas condições. Adoro passar meu tempo com a minha namorada, assistindo a documentários variados e aprendendo receitas novas. Tenho grande facilidade em aprender e reconhecer padrões e, ao mesmo tempo, sou uma pessoa crítica.",
  "about.p2a": "Sou uma pessoa pragmática e curiosa. Gosto de aprender as coisas por mim mesmo e tenho um fascínio genuíno por explorar as mais diversas áreas do conhecimento, que vão desde computação até paleontologia.",
  "about.p2b": " Essa paixão por aprender continuamente me dá criatividade para resolver problemas de forma eficiente e analítica. Fundamentalmente, gosto de identificar e resolver problemas complexos de forma simples e elegante.",
  "about.doing": "O que estou fazendo",
  "svc.cloud.title": "Cloud &amp; Certificações",
  "svc.cloud.text": "Aprofundando meus conhecimentos em infraestrutura em nuvem, com foco na emissão de novas certificações na área.",
  "svc.cs.title": "Ciência da Computação",
  "svc.cs.text": "Cursando o Bacharelado em Ciência e Tecnologia na UFABC, com foco em Ciência da Computação.",
  "svc.zh.title": "Estudando Mandarim",
  "svc.zh.text": "Buscando expandir minhas fronteiras e habilidades de comunicação global. Meu objetivo é, até o final de 2027, ser capaz de manter uma conversa no idioma.",
  "svc.zh.hanzi": "xué wú zhǐ jìng · o aprendizado não tem fim",
  "svc.fin.title": "Mercado Financeiro &amp; Análise Quantitativa",
  "svc.fin.text": "Estudo o mercado de capitais com uma abordagem analítica: séries históricas, risco e retorno, e como construir carteiras diversificadas de longo prazo.",
  "about.certs": "Certificações",
  "side.photo": "Foto de perfil de João Pedro",
  "about.cert1": "Selo AWS Educate Cloud Computing 101",
  "about.cert2": "Certificado freeCodeCamp JavaScript Algorithms and Data Structures",
  "about.cert3": "Certificado do curso de PHP e Laravel da Rocketseat",
  "about.tech": "Tecnologias",

  "resume.title": "Currículo",
  "resume.edu": "Educação",
  "resume.edu.school": "Universidade Federal do ABC (UFABC)",
  "resume.edu.date": "Jun 2023 — Atual",
  "resume.edu.text":
    "<strong>Bacharelado em Ciência e Tecnologia, com foco em Ciência da Computação</strong><br><br>" +
    "• <strong>Disciplinas de computação:</strong> algoritmos e estruturas de dados, programação paralela (OpenMP, Pthreads, MPI e CUDA), shaders para computação gráfica, e segurança da informação e criptografia.<br>" +
    "• <strong>Base interdisciplinar:</strong> matemática, física, química e engenharias, além de economia e ciências sociais, como parte do bacharelado interdisciplinar da UFABC.",
  "resume.exp": "Experiência",
  "resume.exp.role": "Estagiário em Eficiência Operacional — Shopper.com.br",
  "resume.exp.date": "Ago 2025 — Jul 2026",
  "resume.exp.text":
    "Dados, simulação e automação para a operação de galpões.<br><br>" +
    "• Criei o simulador de endereçamento usado para desenhar o layout do novo Fulfillment Center em Brasília, com ganho projetado de <strong>cerca de 20%</strong> em eficiência.<br>" +
    "• Criei um simulador de eventos discretos para dimensionar a equipe de recebimento por turno, equilibrando o tempo de fila dos fornecedores e a ociosidade dos operadores.<br>" +
    "• Automatizei os pipelines diários de dados (Google Sheets, Apps Script, GitHub Actions, Metabase e Web App) que tratam, integram e visualizam bases operacionais em rápido crescimento.<br>" +
    "• Desenvolvi ferramentas de planejamento para alocação de equipes, previsão de demanda, dimensionamento de equipes e controle de estoque, usadas por operadores da linha de frente em vários galpões.<br>" +
    "• Usei assistentes de IA (Claude e Codex) para entregar ferramentas internas mais rápido.<br>" +
    "• Conduzi ciclos de melhoria contínua (PDCA) nesses projetos.",
  "resume.langs": "Idiomas",
  "resume.langs.text":
    "🇧🇷 <strong>Português</strong> - Nativo <br>" +
    "🇺🇸 <strong>Inglês</strong> - Fluente<br>" +
    "🇪🇸 <strong>Espanhol</strong> - Intermediário <br>" +
    "🇨🇳 <strong>Mandarim</strong> - Iniciante <br>" +
    "🇫🇷 <strong>Francês</strong> - Iniciante",
  "resume.skills": "Habilidades",
  "resume.skills.parallel": "Computação Paralela",
  "resume.skills.data": "Dados &amp; Automação",
  "resume.skills.cicd": "Ferramentas &amp; Práticas",
  "resume.skills.ai": "Desenvolvimento com IA",

  "projects.title": "Projetos",
  "filter.all": "Todos",
  "filter.uni": "Universidade",
  "filter.personal": "Pessoal",
  "filter.clear": "Limpar tags",
  "cat.uni": "Universidade",
  "cat.personal": "Pessoal",
  "cat.retired": "Pessoal · Aposentado",
  "projects.empty": "Nenhum projeto com essa combinação de filtros. Nem escavando fundo achei esse fóssil 🦴",
  "proj.mini.title": "Mini Projetos Web",
  "proj.bolao.title": "Bolão da Copa 2026",

  "contact.title": "Contato",
  "contact.form": "Formulário de contato",
  "contact.name": "Nome completo",
  "contact.email": "Endereço de e-mail",
  "contact.message": "Sua mensagem",
  "contact.send": "Enviar mensagem",

  "modal.close": "Fechar",
  "modal.site": "Acessar o site",
  "modal.repo": "Ver repositório no GitHub",
  "card.site": "Vitrine 3D",
  "card.featured": "Destaque"
};

// Project descriptions (modal text), kept verbatim from the original Portuguese.
Object.assign(window.LANG_PT, {
  "proj.slotting.desc": "Motor em Python que decide onde cada produto fica num galpão. Num galpão de exemplo com dados sintéticos, reduz em 42,9% a caminhada média por pedido, e uma demo 3D ao vivo refaz os percursos com uma frota de robôs.",
  "proj.slotting.details": "O projeto responde a uma pergunta clássica de logística: onde cada produto deve ficar num galpão para que separar um pedido dê menos passos? Em muitos centros de distribuição, o picking é a operação mais cara e a maior parte do tempo é gasta andando entre prateleiras. Com milhares de SKUs e pedidos, o número de arranjos possíveis passa de 10⁶⁰.<br><br>O motor (Python, numpy, pandas) modela o galpão como um grafo sob um schema único e congelado (picking-graph 2.0), validado da mesma forma em Python e TypeScript para recusar layouts impossíveis. A partir de três entradas simples — catálogo de SKUs, histórico de pedidos e layout em JSON — ele otimiza o endereçamento com busca local, um modo guloso e um otimizador em dois níveis que combina co-ocorrência de SKUs com Simulated Annealing incremental (exato, 0 mm de divergência frente à avaliação completa), respeitando capacidade e classe de cada estante. Cada pedido é medido pelo menor percurso real no grafo (exato por Held-Karp até 10 paradas; vizinho mais próximo + 2-opt acima disso), incluindo coleta intra-rua (meias-voltas e divisão pelo maior vão) num layout com corredor transversal. Os resultados são validados num split temporal 70/30 sem vazamento, contra um baseline aleatório real por SKU (até −58,96% de caminhada). Um validador com erros JSON estruturados (--validar --json) permite que uma IA converta plantas e planilhas brutas em entradas verificadas.<br><br>A vitrine 3D estática (TypeScript, Vite, Three.js — sem servidor ou backend) anima 5 robôs refazendo pedidos de amostra da doca até a esteira, com o contador de metros batendo em milímetros com o motor. Dá para comparar o arranjo ingênuo × otimizado lado a lado no mesmo pedido, ativar o mapa de calor de procura nas estantes, seguir robôs individuais, mudar a velocidade (1×, 4×, 16×), alternar entre cenários, carregar seu próprio layout JSON no navegador, clicar nas estantes para inspecioná-las, alternar entre PT e EN e ajustar perfis de qualidade visual.<br><br>Ressalva importante: todos os números vêm de dados 100% sintéticos (3.000 SKUs, 20.000 pedidos gerados com curva ABC e coocorrência, e um galpão de exemplo com medidas inventadas) — o projeto é deliberadamente agnóstico e não foi medido em operação real. O código conta com mais de 460 testes automatizados (Python e TypeScript) (cálculo à mão, força bruta sobre todas as 1.024 travessias de 10 ruas, testes de propriedade e regressão).",
  "proj.supergravity.desc": "App de terminal para o Antigravity CLI do Google: rode vários agentes de IA de programação em paralelo, acompanhe a cota e o contexto ao vivo e recupere sessões após falhas. Feito com TypeScript, React e Ink, com mais de 800 testes automatizados em Linux, macOS e Windows.",
  "proj.supergravity.details": "Os agentes de IA que escrevem código estão saindo da janela de chat e indo para o terminal, e o Antigravity CLI (agy) do Google é um deles. O Supergravity, que roda com o comando sgy, dá a esse agente uma casa muito melhor: um app de terminal rápido, em tela cheia e usado inteiramente pelo teclado, feito para quem quer rodar vários agentes ao mesmo tempo e enxergar tudo o que está acontecendo. Tecnicamente, ele é um cliente puro do Agent Client Protocol (ACP). Ele inicia o processo agy acp sem modificações e conversa com ele em JSON-RPC por stdin e stdout, então trocar o modelo, o nível de raciocínio ou o modo de permissão, responder às perguntas do agente e aprovar chamadas de ferramentas passam todos por chamadas nativas do protocolo, os prompts que você digita são enviados exatamente como foram escritos e as credenciais do agy nunca são tocadas.<br><br>Onde ele mais brilha é no trabalho com vários agentes. As sessões rodam em paralelo e ficam numa visão de Agentes, agrupadas entre as que precisam de resposta, as que estão trabalhando e as que estão paradas, e qualquer uma pode ser retomada, bifurcada, recarregada ou reiniciada no lugar. Um rodapé de uma linha fica sempre visível com o modo de permissão, a cota da conta (vinda do agy usage --json) e quanto da janela de contexto já foi usado antes da compactação automática, com os painéis completos /context, /usage e /config por trás dele. O prompt tem um menu de comandos com busca aproximada, menções a arquivos do workspace com @, histórico com busca reversa, colagem de imagens da área de transferência e uma fila para mensagens digitadas enquanto o agente ainda está trabalhando. O histórico da conversa é virtualizado, destaca código com um highlighter sem dependências, renderiza tabelas Markdown e aceita rolagem pela roda do mouse e cópia ao arrastar, com um tema de cores e um bloco em pixel art para cada modelo.<br><br>Ele também foi feito para ser difícil de quebrar. Um único processo do agy é compartilhado entre as sessões (ou um por sessão com --isolated). Se ele cair, os turnos em andamento são marcados como interrompidos, o processo é reiniciado e cada sessão aberta é recarregada com seu modelo, nível de raciocínio e modo restaurados, e todo jeito de sair devolve o terminal ao estado original. Um orquestrador opcional dá a uma sessão de planejamento a ferramenta delegate_task para repassar trabalho a subagentes construtores em paralelo, com limites de profundidade, paralelismo e tempo ocioso. Configurações e dados das sessões são salvos de forma atômica e com permissões de arquivo privadas.<br><br>Ele roda em Linux, macOS e Windows, com suporte nativo à área de transferência em cada um e um fallback via OSC 52 por SSH e tmux, e o CI verifica os tipos, compila e roda cerca de 800 testes automatizados nos três sistemas. O projeto é open source sob a licença MIT, qualquer pessoa pode instalá-lo pelo npm com npm i -g supergravity-cli, e ele não tem vínculo com o Google.",
  "proj.supply.desc": "Duas ferramentas que criei na Shopper: um simulador que dimensiona a equipe de recebimento por turno e um painel que prevê a efetividade da reposição de gôndolas.",
  "proj.supply.details": "O primeiro módulo atacou o dimensionamento da equipe de recebimento, a área que atende fornecedores e cadastra novos itens no estoque. Construí um simulador de eventos discretos alimentado por dados reais de operação (horário de chegada e tempo de atendimento de cada fornecedor) que recebe como variável o número de operadores conferentes. Ao rodar a simulação ao longo de vários dias, a ferramenta responde, para cada configuração de equipe, qual o tempo médio de fila e qual o tempo ocioso por operador, além de calcular em que percentual dos dias uma meta de tempo mediano de fila foi atingida. A modelagem por turnos permite testar equipes de tamanhos diferentes em cada período. O objetivo era duplo e deliberadamente conflitante: minimizar a espera para garantir uma boa experiência ao fornecedor e, ao mesmo tempo, reduzir a ociosidade da equipe.<br><br>O segundo módulo nasceu de um requisito simples e difícil de sustentar: a reposição precisa manter as gôndolas cheias. A ferramenta acompanha a efetividade de cada lista de reposição, comparando o que se esperava repor com o que foi de fato reposto, já que o estoque do sistema nem sempre reflete a realidade física. Esse indicador é combinado a um gráfico macro que confronta o total de saídas das gôndolas com o total reposto, e a leitura conjunta revela como a efetividade varia conforme o nível de ocupação do galpão. Com base no histórico, a ferramenta também estima o tempo de execução e a eficácia esperada para uma meta de itens a repor, dando a quem executa uma previsão realista de quantos itens serão repostos de fato e de quanto tempo isso levará.<br><br>Nos dois casos, a lógica foi a mesma: trocar decisões por intuição por simulação e métricas sobre dados reais. O recebimento ganhou uma forma objetiva de dimensionar equipe por turno, enquanto a reposição ganhou visibilidade sobre a divergência entre o estoque do sistema e o físico, além de previsibilidade de execução. O principal aprendizado foi que indicadores só geram ação quando são comparáveis com uma meta e acompanhados de uma previsão.",
  "proj.eternity.desc": "Projeto em dupla na UFABC: solver em C por backtracking para o quebra-cabeça Eternity II, acelerado com heurísticas de poda e paralelizado com MPI, com speedup de até 29,95×.",
  "proj.eternity.details": "O Eternity II é um quebra-cabeça de casamento de bordas lançado em 2007 com um prêmio de US$ 2 milhões para quem o resolvesse: são 256 peças em um tabuleiro 16×16 com 22 cores, as bordas do tabuleiro só aceitam peças com lado cinza (cor 0) e cada peça pode ser rotacionada. Ninguém encontrou uma solução até hoje, e o espaço de busca passa de 10⁶⁶¹ combinações. Neste projeto da disciplina de Programação Paralela, feito em dupla, trabalhamos com instâncias menores do mesmo problema: o programa em C lê o tamanho do tabuleiro, o número de cores e a lista de peças (quatro cores por peça, no sentido horário) e devolve, para cada casa, qual peça usar e quantas rotações aplicar. O objetivo era otimizar o solver com heurísticas e paralelizá-lo com MPI.<br><br>O ponto de partida foi um código sequencial de backtracking fornecido pelo professor. Sobre ele aplicamos três heurísticas. A primeira é um índice de peças por cor: antes da busca, cada cor ganha uma lista com as peças que a contêm, e como o vizinho já determina a cor exigida, só testamos candidatos dessa lista, em vez de varrer todas as peças. A segunda é o percurso em espiral no lugar do linear: o preenchimento começa pela borda do tabuleiro, onde as peças só podem ter lados cinza e existem poucas permutações válidas, então os erros aparecem cedo e galhos inteiros da árvore de busca são podados antes de crescerem. A terceira é iniciar sempre por uma peça de vértice (duas bordas cinza), que ancora a espiral. A espiral foi implementada nos dois sentidos, horário e anti-horário.<br><br>A paralelização com MPI usa um modelo master-worker. O espaço de busca é dividido por configuração inicial: são 8 tarefas, combinando 4 peças de vértice com 2 sentidos de espiral. O processo 0 lê a entrada, distribui o jogo por broadcast e atribui uma tarefa a cada worker, de forma estática. Cada worker monta sua própria cópia das estruturas (tabuleiro e índices por cor) e roda a busca completa a partir da sua configuração. Para encerrar rápido, a cada 2000 chamadas recursivas o worker consulta de forma não bloqueante, com MPI_Iprobe, se o master mandou parar. Ao achar uma solução, o worker serializa o tabuleiro (id e rotação de cada peça) e envia ao master, que imprime o resultado e manda todos pararem. Como o master apenas coordena, com 6 processos são 5 workers buscando, e só com 9 processos as 8 configurações são exploradas desde o início.<br><br>Nos testes com 6 processos, o speedup sobre a versão sequencial variou de 3,04× a 29,95× nas entradas do professor. Nas instâncias geradas (6 cores), foi de 8,25× no 2×2, 7,3× no 3×3, 4,85× no 4×4, 1,61× no 5×5, 0,72× no 6×6, 1,27× no 7×7 e 8,24× no 8×8. A estratégia funciona mais como uma corrida entre ordens de busca diferentes do que como divisão igualitária de trabalho: basta um processo acertar o caminho, o que explica os ganhos superlineares em alguns casos e também o speedup abaixo de 1 em outros (como no 6×6), quando a versão sequencial teve sorte ou o custo de comunicação pesou. O principal aprendizado foi que, em busca com backtracking, as heurísticas que podam a árvore trazem tanto ganho quanto o paralelismo, e que o desempenho depende da instância tanto quanto do número de processos.",
  "proj.mini.desc": "Três pequenos projetos web da época em que eu aprendia front-end, agora reunidos num só lugar: uma Pokédex que consulta a PokeAPI, uma calculadora no estilo do iOS e uma lista de tarefas. Escolha um nas abas acima e teste aqui mesmo.",
  "proj.bolao.desc": "Bolão da Copa do Mundo 2026 que meus amigos usaram durante todo o torneio: placares ao vivo, ranking automático e um Cloudflare Worker que mantém a chave da API de armazenamento fora do navegador. Hoje está aposentado e segue no ar com apelidos genéricos.",
  "proj.bolao.details": "O site alterna entre dois modos. No modo Grupos: Ranking (com filtro por Rodada 1, 2, 3 ou Total), Jogos (agrupados por rodada, cada jogo abre a lista de palpites de todos), Tabela (classificação de cada grupo) e Palpiteiros. No modo Mata-mata: Ranking, Partidas (em ordem de data, com vencedor em destaque e pênaltis), Chaveamento (bracket completo até a final, com zoom e arrasto, em que os times avançam conforme os resultados reais) e Meus Palpites. Há ainda uma página de evolução, com um gráfico dos pontos acumulados de cada pessoa ao longo dos jogos. Os perfis eram fixos, sem cadastro: a identidade ficava salva no localStorage, só para personalizar a visão, sem login com senha.<br><br>Pontuação na fase de grupos: placar exato 5 pontos, empate certo (placar diferente) 3, acertar só o vencedor 2,5 e errar 0; o desempate vai para quem tiver mais placares exatos, depois mais empates certos. No mata-mata, os 16-avos pedem o placar dos 90 minutos (exato 5, empate 3, só o vencedor 2,5, mais 5 de bônus por acertar quem se classifica) e as demais fases pedem só quem avança: oitavas 10, quartas 20, semifinal 40, 3º lugar 60 e final 80.<br><br>Por baixo, tudo é calculado no navegador, em HTML, CSS e JavaScript puros, sem framework e sem build. Um Cloudflare Worker consulta a football-data.org, junta fase de grupos, mata-mata e placar ao vivo numa única resposta JSON em cache, e o site rebusca a cada 60 s com a aba aberta. Uma semente local com os 72 jogos de grupo (ids estáveis) serve de fallback, e um script com GitHub Action a regenera a partir da API. Jogos finalizados são congelados para o placar não zerar por falha da fonte, mas o app ainda adota dados tardios, como pênaltis e quem avançou. Na versão final, mais segura, os palpites passam por uma rota /palpites do próprio Worker, que guarda a chave do JsonBin como secret: o navegador nunca vê a chave, já que uma chave embutida em site estático é pública e, com permissão de escrita, deixaria qualquer um apagar o bolão. A rota devolve o registro no GET e, no PUT, só aceita gravação da origem do site (e localhost no desenvolvimento), valida formato e tamanho, não deixa criar, apagar ou renomear perfis e preserva o bloco de dados ao vivo. Sem a rota configurada, o site lê um arquivo de palpites local. O limite honesto desse modelo: os perfis não têm login, então um PUT válido forjado por fora do navegador ainda poderia editar palpites; a proteção real exigiria um PIN por perfil validado no Worker. A página de evolução usa Chart.js, a hospedagem é o GitHub Pages, e o repositório público usa apelidos genéricos e deixa de fora os palpites reais e a configuração privada do Worker.",
  "proj.tractian.desc": "Hackathon da Tractian, o unicórnio brasileiro de IA industrial (US$ 1,4 bi de valor e mais de 2.000 clientes). O desafio: montar uma proposta comercial para uma fábrica de bebidas que perdia milhões com paradas de máquina, mas cujo orçamento cobria só uma fração do escopo desejado.",
  "proj.tractian.details": "A Tractian nasceu em 2019 e hoje vale US$ 1,4 bilhão. É a startup de IA mais valiosa da América Latina, com mais de 2.000 clientes no mundo, incluindo Coca-Cola e Embraer. Ela ensina máquinas a avisar antes de quebrar, e poucas empresas brasileiras exportam tecnologia nesse nível.<br><br>O desafio: uma fábrica de bebidas perdia milhões por ano com paradas de máquina. Ela queria resolver tudo de uma vez, mas o orçamento cobria uma fração do que pedia. Nosso papel era montar uma proposta que fizesse sentido para o cliente e para a Tractian.<br><br>Como a gente pensou:<br>🔹 Começar pelo dinheiro, não pela tecnologia<br>🔹 Priorizar onde dói mais, em vez de cobrir tudo<br>🔹 Propor o menor passo que já se paga e crescer com o resultado<br>🔹 Falar a língua de quem decide a verba, não só de quem opera<br><br>O que eu levo: o cliente raramente precisa da solução mais completa. Ele precisa da mais convincente, e isso exige coragem de recusar o escopo cheio.",
  "proj.mini.pokedex": "Pokédex: feita com HTML, CSS e JavaScript puros. Ao enviar a busca, o JavaScript monta a URL da PokeAPI com o nome ou ID digitado e faz uma requisição assíncrona com fetch. A API devolve um JSON, do qual extraio nome, ID, peso, altura, sprite, tipos e os seis atributos base. Os dados são convertidos para unidades legíveis (kg e metros) e renderizados dinamicamente no DOM: cada tipo vira uma etiqueta colorida e cada atributo, uma barra proporcional ao valor. Se o Pokémon não existir ou a API falhar, a interface mostra uma mensagem de erro em vez de quebrar.",
  "proj.mini.calc": "Calculadora: meu \"hello world 2.0\". Fiz uma em Python com tkinter para sair do terminal, e esta em JavaScript para dominar melhor a linguagem, me desafiando a copiar o design e o comportamento da calculadora do iOS de antes da mudança de 2024: AC/C, +/−, porcentagem, o operador destacado e repetir a última operação ao apertar = de novo. A melhor lição foi resolver o problema clássico de arredondamento do float (0,1 + 0,2), que não é tão simples quanto usar round.",
  "proj.mini.todo": "To-do: meu \"hello world 3.0\", uma lista de tarefas em JavaScript puro que salva tudo no localStorage do navegador, então suas tarefas continuam aqui quando você voltar. Além do básico dos tutoriais (adicionar, concluir, excluir), adicionei edição do texto da tarefa e um botão para limpar as concluídas."
});
