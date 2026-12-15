const modules = [
  {
    title: 'Pensamento computacional',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Transformar problemas em passos claros',
    lead: 'Antes de escrever código, você precisa aprender a observar um problema, separar suas partes e explicar uma solução de um jeito que outra pessoa consiga repetir.',
    concept: 'Um algoritmo é uma sequência que leva a um resultado',
    text: 'Um computador é muito rápido, mas não adivinha intenções. Ele precisa receber instruções claras, em uma ordem que possa seguir. É por isso que programar começa antes da linguagem: começa quando transformamos uma ideia em passos observáveis.',
    example: '<span class="code-comment"># preparar um sanduíche</span><br><span class="line-no">01</span> PEGAR pão e recheio<br><span class="line-no">02</span> MONTAR o sanduíche<br><span class="line-no">03</span> SERVIR o resultado',
    goal: 'Aprender a transformar uma tarefa do cotidiano em passos claros, verificáveis e ordenados.',
    details: {
      intro: 'Um problema parece grande quando olhamos para ele inteiro. Nesta aula, vamos diminuir o problema até cada parte ficar fácil de explicar.',
      whatTitle: 'Pensar como programador é tornar o problema observável',
      what: 'Pensamento computacional não é pensar como uma máquina. É aprender a olhar para uma situação, descobrir quais informações importam e dividir a solução em passos que podem ser conferidos um por um. Uma receita, um trajeto e um programa podem ser descritos dessa maneira.',
      why: 'Uma frase como “faça um sanduíche” é compreensível para uma pessoa, mas deixa muitas decisões escondidas. Qual pão? Qual recheio? Em que ordem? Ao explicitar as etapas, você reduz a confusão e cria uma solução que pode ser repetida, ensinada e melhorada.',
      stepsTitle: 'Do problema até uma sequência testável',
      steps: [
        'Defina o objetivo: diga qual resultado você quer alcançar, sem ainda escolher a linguagem.',
        'Observe o ponto de partida: descubra quais materiais, informações ou condições já existem.',
        'Quebre a tarefa: transforme a ação grande em pequenas ações que possam ser feitas ou verificadas.',
        'Coloque as ações em ordem: pergunte o que precisa acontecer antes de cada etapa seguinte.',
        'Faça um teste de mesa: imagine alguém seguindo seus passos e veja se alguma instrução ficou vaga ou faltando.'
      ],
      mistakes: [
        'Pular uma etapa porque ela parece óbvia para você, mas não para quem está seguindo a sequência.',
        'Misturar o objetivo com a solução e começar a escrever detalhes antes de entender o problema.',
        'Não dizer quando a tarefa termina, deixando o algoritmo sem um resultado verificável.'
      ],
      bridgeTitle: 'A ponte para o código começa aqui',
      python: 'Mais tarde, cada passo poderá virar uma instrução em Python. Mas a sintaxe só ajuda depois que você sabe qual sequência quer construir. Um código bem escrito não conserta uma ideia que ainda está confusa.',
      check: 'Você entendeu quando consegue explicar o começo, o meio e o fim de uma tarefa e testar sua sequência com um exemplo.'
    },
    exercises: [
      {
        title: 'Monte uma sequência',
        prompt: 'Escreva, em três linhas, os passos para escovar os dentes. Use frases simples, sem código.',
        tip: 'uma sequência tem começo, meio e fim.',
        starter: '1.\n2.\n3.\n',
        check(code) {
          const lines = code.split(/\n/).map(x => x.trim()).filter(Boolean);
          if (lines.length < 3) return { type: 'error', title: 'A sequência está curta', sub: 'Uma tarefa precisa de pelo menos três passos claros.', body: 'Pense no começo, na ação principal e no encerramento. Escreva uma ação em cada linha.' };
          return { type: 'success', title: 'Sequência organizada!', sub: 'Você descreveu um algoritmo do cotidiano.', body: 'Você acabou de praticar a base do pensamento computacional: tornar uma solução clara o bastante para outra pessoa seguir.' };
        },
        hints: ['O que você precisa pegar ou preparar primeiro?', 'Qual é a ação principal?', 'Como você sabe que terminou?']
      }
    ]
  },
  {
    title: 'Variáveis e informações',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Dar nomes para guardar ideias',
    lead: 'Programas precisam lembrar informações. Nesta aula, você vai entender por que damos nomes aos dados, como esses valores mudam e como escolher nomes que expliquem o raciocínio.',
    concept: 'Uma variável é um nome que aponta para um valor',
    text: 'Imagine uma caixa com a etiqueta “pontos”. Dentro dela, guardamos 10. Depois, podemos consultar o que está dentro ou trocar o valor. A etiqueta é o nome da variável; o conteúdo é o valor guardado.',
    example: '<span class="code-comment"># guardar, consultar e atualizar</span><br><span class="line-no">01</span> GUARDAR pontos = 10<br><span class="line-no">02</span> MOSTRAR pontos<br><span class="line-no">03</span> ATUALIZAR pontos para 15',
    goal: 'Aprender a nomear, guardar, consultar e atualizar informações.',
    details: {
      intro: 'Sempre que uma solução precisa lembrar algo, ela precisa de um lugar para guardar essa informação. O nome transforma um valor solto em uma ideia que podemos usar.',
      whatTitle: 'Uma variável dá identidade a uma informação',
      what: 'Uma variável é uma associação entre um nome e um valor. O valor pode ser um número, um texto, uma resposta ou qualquer dado que faça parte do problema. O nome funciona como uma etiqueta que permite encontrar essa informação depois.',
      why: 'Sem variáveis, você teria de repetir os valores diretamente em todas as instruções. Com elas, o programa fica mais fácil de ler e de mudar: se a pontuação passar de 10 para 15, você altera o valor guardado e continua usando o mesmo nome.',
      stepsTitle: 'Como transformar uma informação em variável',
      steps: [
        'Descubra o que precisa ser lembrado: pode ser um nome, uma idade, uma quantidade ou um resultado.',
        'Escolha um nome específico: prefira palavras que expliquem o conteúdo, como pontos, idade ou total.',
        'Guarde um valor nesse nome: essa ação é chamada de atribuição, porque liga o nome ao valor.',
        'Use a variável em outra etapa: ler o nome significa recuperar o valor para mostrar, comparar ou calcular.',
        'Atualize quando necessário: uma variável pode receber um novo valor durante a execução do programa.'
      ],
      mistakes: [
        'Escolher nomes genéricos como coisa ou x quando um nome mais claro explicaria a intenção.',
        'Confundir guardar um valor com comparar dois valores; são ações diferentes no raciocínio.',
        'Esquecer que o valor atual pode mudar e continuar imaginando que a variável guarda sempre o primeiro valor.'
      ],
      bridgeTitle: 'A mesma ideia aparece em Python',
      python: 'Em Python, a ideia de guardar aparece em uma linha como pontos = 10. O importante agora não é decorar o símbolo, mas entender que existe um nome, um valor e uma ação de guardar.',
      check: 'Você entendeu quando consegue dizer qual é o nome de uma informação, qual valor está guardado e em que momento esse valor pode mudar.'
    },
    exercises: [
      {
        title: 'Guarde uma informação',
        prompt: 'Escreva em pseudocódigo duas linhas: uma para guardar 10 em pontos e outra para mostrar pontos.',
        tip: 'uma variável é um nome que guarda um valor.',
        starter: 'GUARDAR pontos = 10\nMOSTRAR\n',
        check(code) {
          if (!/pontos\s*=\s*10/i.test(code)) return { type: 'error', title: 'O valor ainda não foi guardado', sub: 'Use o nome pontos e o valor 10.', body: 'Uma forma de representar isso é: <code>GUARDAR pontos = 10</code>. O nome identifica a informação e 10 é o valor inicial.' };
          if (!/mostrar.*pontos/i.test(code)) return { type: 'error', title: 'Falta usar a informação', sub: 'Depois de guardar, mostre o conteúdo de pontos.', body: 'Escreva uma segunda instrução que diga para mostrar pontos. Guardar e usar são duas etapas diferentes.' };
          return { type: 'success', title: 'Informação guardada!', sub: 'Você separou guardar de mostrar.', body: 'Esse raciocínio será usado depois em qualquer linguagem, inclusive Python: primeiro damos um nome ao dado, depois decidimos o que fazer com ele.' };
        },
        hints: ['Escolha um nome para a informação.', 'Guarde o número 10 nesse nome.', 'Na segunda linha, mostre o nome pontos.']
      }
    ]
  },
  {
    title: 'Condições e decisões',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Escolher um caminho',
    lead: 'Um programa não precisa fazer exatamente a mesma coisa o tempo todo. Ele pode observar uma situação e escolher o próximo passo de acordo com a resposta.',
    concept: 'Uma condição é uma pergunta com caminhos diferentes',
    text: 'Uma condição verifica uma pergunta que pode ser verdadeira ou falsa. Se a resposta for sim, o programa segue um caminho; se for não, ele pode seguir outro. A decisão depende dos dados que o programa recebeu.',
    example: '<span class="code-comment"># decidir usando uma informação</span><br><span class="line-no">01</span> SE idade &gt;= 18 ENTÃO<br><span class="line-no">02</span> &nbsp;&nbsp;&nbsp;&nbsp;MOSTRAR "pode entrar"<br><span class="line-no">03</span> SENÃO<br><span class="line-no">04</span> &nbsp;&nbsp;&nbsp;&nbsp;MOSTRAR "não pode entrar"',
    goal: 'Traduzir decisões do dia a dia para perguntas, caminhos e resultados.',
    details: {
      intro: 'Decidir em programação é fazer uma pergunta objetiva e planejar o que acontece em cada resposta importante. Vamos aprender a enxergar as bifurcações antes da sintaxe.',
      whatTitle: 'Uma decisão é uma bifurcação no caminho',
      what: 'Uma condição compara ou verifica alguma coisa: a idade é suficiente? Está chovendo? A senha está correta? O resultado costuma ser verdadeiro ou falso. A partir dele, o algoritmo escolhe quais instruções devem ser executadas.',
      why: 'Sem condições, um programa trataria todas as pessoas e situações da mesma forma. As decisões permitem que uma solução reaja ao mundo real e escolha uma resposta adequada para cada caso.',
      stepsTitle: 'Como montar uma decisão completa',
      steps: [
        'Diga qual situação precisa ser verificada, usando uma pergunta que possa ser respondida.',
        'Escolha os dados usados na pergunta, como idade, nota, quantidade ou estado de uma tarefa.',
        'Defina o caminho verdadeiro: explique o que acontece quando a resposta é sim.',
        'Defina o caminho alternativo: pense no que acontece quando a resposta é não, se esse caso for importante.',
        'Teste exemplos dos dois lados, incluindo um valor no limite, para confirmar que a decisão está correta.'
      ],
      mistakes: [
        'Escrever uma pergunta vaga que não pode ser respondida com os dados disponíveis.',
        'Inverter maior e menor ou esquecer o caso de igualdade quando ele faz diferença.',
        'Planejar apenas o caminho do sim e deixar o programa sem orientação quando a resposta for não.'
      ],
      bridgeTitle: 'A decisão vira if e else',
      python: 'Em Python, uma decisão costuma começar com if e pode ter um caminho alternativo com else. A indentação mostra quais instruções pertencem a cada caminho; a ideia lógica vem antes das palavras.',
      check: 'Você entendeu quando consegue listar a pergunta, a resposta para sim e o que deve acontecer quando a resposta for não.'
    },
    exercises: [
      {
        title: 'Escolha um caminho',
        prompt: 'Escreva um pseudocódigo que diga: se idade for maior ou igual a 18, mostrar “pode entrar”; caso contrário, mostrar “não pode entrar”.',
        tip: 'uma condição é uma pergunta que pode ter sim ou não.',
        starter: 'SE idade >= 18 ENTÃO\n    \nSENÃO\n    \n',
        check(code) {
          if (!/se\s+idade\s*>=\s*18/i.test(code)) return { type: 'error', title: 'A pergunta está faltando', sub: 'Comece comparando idade com 18.', body: 'Use uma estrutura como <code>SE idade >= 18 ENTÃO</code>. A pergunta precisa deixar claro o limite.' };
          if (!/senão/i.test(code)) return { type: 'error', title: 'Falta o segundo caminho', sub: 'Quando a resposta for não, o programa também precisa saber o que fazer.', body: 'Adicione <code>SENÃO</code> e uma mensagem diferente. Uma decisão completa não esquece o outro caminho.' };
          return { type: 'success', title: 'Dois caminhos definidos!', sub: 'Seu algoritmo sabe reagir a sim e não.', body: 'Em Python, essa ideia será escrita com if e else. Você já resolveu a parte mais importante: decidir quais são os caminhos.' };
        },
        hints: ['Escreva a pergunta usando idade >= 18.', 'Crie o caminho da resposta sim.', 'Use SENÃO para a resposta não.']
      }
    ]
  },
  {
    title: 'Repetições e padrões',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Descrever uma ação que volta',
    lead: 'Quando a mesma ação aparece várias vezes, copiar a instrução torna a solução cansativa e aumenta a chance de erro. Repetições permitem descrever o padrão uma vez.',
    concept: 'Uma repetição escreve uma ideia e executa várias vezes',
    text: 'Um loop precisa de duas coisas: a ação que será repetida e uma regra para saber quantas vezes ou até quando continuar. O bloco repetido deve ser claro para não virar uma repetição sem fim.',
    example: '<span class="code-comment"># uma instrução, três execuções</span><br><span class="line-no">01</span> REPETIR 3 VEZES<br><span class="line-no">02</span> &nbsp;&nbsp;&nbsp;&nbsp;MOSTRAR "olá"<br><span class="line-no">03</span> FIM DA REPETIÇÃO',
    goal: 'Reconhecer padrões, controlar a quantidade de repetições e evitar copiar instruções.',
    details: {
      intro: 'Repetir não significa fazer tudo sem pensar. Significa encontrar o padrão, escrever a ação uma vez e explicar ao algoritmo quando o trabalho termina.',
      whatTitle: 'Um loop é uma instrução que volta ao mesmo ponto',
      what: 'Uma repetição reúne uma ação e uma regra de continuidade. A ação pode ser mostrar uma mensagem, visitar itens de uma lista ou atualizar uma contagem. A regra pode dizer “três vezes” ou “enquanto esta condição for verdadeira”.',
      why: 'Copiar a mesma instrução muitas vezes deixa o código longo e frágil. Se você precisar mudar a mensagem, teria de procurar várias cópias. Ao descrever o padrão uma vez, a solução fica menor, mais fácil de testar e mais fácil de alterar.',
      stepsTitle: 'Como planejar uma repetição segura',
      steps: [
        'Encontre a ação que se repete e escreva-a com clareza, sem misturar outras tarefas.',
        'Escolha a regra de parada: uma quantidade, o fim de uma coleção ou uma condição que mudará.',
        'Imagine a primeira execução e observe quais dados estão disponíveis naquele momento.',
        'Imagine a última execução e confirme que o algoritmo realmente chegará ao fim.',
        'Verifique o caso de zero repetições e os limites, porque muitos erros aparecem nas bordas.'
      ],
      mistakes: [
        'Contar uma execução a mais ou a menos por não definir com clareza onde a repetição começa.',
        'Criar uma condição que nunca muda e fazer o algoritmo continuar sem fim.',
        'Colocar no bloco repetido uma ação que deveria acontecer apenas uma vez, como uma mensagem final.'
      ],
      bridgeTitle: 'O padrão vira for ou while',
      python: 'Em Python, for costuma representar uma quantidade ou sequência conhecida, enquanto while continua enquanto uma condição for verdadeira. Antes de escolher a palavra, explique qual é a regra de parada.',
      check: 'Você entendeu quando consegue apontar a ação repetida, a quantidade ou condição e o momento exato em que o loop termina.'
    },
    exercises: [
      {
        title: 'Repita sem copiar',
        prompt: 'Escreva um pseudocódigo para mostrar “olá” três vezes sem escrever a palavra três vezes.',
        tip: 'repetições descrevem quantas vezes uma ação acontece.',
        starter: 'REPETIR 3 VEZES\n    ',
        check(code) {
          if (!/repetir\s+3\s+vezes/i.test(code)) return { type: 'error', title: 'A quantidade não apareceu', sub: 'Diga ao algoritmo quantas repetições fazer.', body: 'Comece com <code>REPETIR 3 VEZES</code>. A quantidade faz parte da regra de parada.' };
          if (!/mostrar.*olá|mostrar.*ola/i.test(code)) return { type: 'error', title: 'Falta a ação repetida', sub: 'Dentro da repetição, diga o que será mostrado.', body: 'Abaixo da repetição, escreva <code>MOSTRAR "olá"</code>. A ação fica uma vez, não três.' };
          return { type: 'success', title: 'Repetição planejada!', sub: 'Você escreveu a ação uma vez e pediu três execuções.', body: 'Esse padrão evita copiar e colar e será escrito com for no Python.' };
        },
        hints: ['Comece dizendo REPETIR 3 VEZES.', 'A ação precisa ficar abaixo e recuada.', 'A ação é MOSTRAR "olá".']
      }
    ]
  },
  {
    title: 'Funções e organização',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Criar ferramentas com nome',
    lead: 'Funções ajudam a transformar um programa grande em ferramentas menores. Você dá um nome a um conjunto de passos e pode reutilizá-lo sempre que precisar.',
    concept: 'Uma função é uma ferramenta reutilizável',
    text: 'Uma função reúne uma responsabilidade. Ela pode receber informações, executar passos e devolver um resultado. Definir a ferramenta é diferente de chamá-la: primeiro você ensina, depois pede para usar.',
    example: '<span class="code-comment"># definir e usar uma ferramenta</span><br><span class="line-no">01</span> DEFINIR saudar<br><span class="line-no">02</span> &nbsp;&nbsp;&nbsp;&nbsp;MOSTRAR "Olá"<br><span class="line-no">03</span> CHAMAR saudar',
    goal: 'Dividir responsabilidades e criar ferramentas que possam ser chamadas novamente.',
    details: {
      intro: 'Uma função é como uma ferramenta com etiqueta. Quando o programa precisa daquela tarefa, ele chama a ferramenta pelo nome em vez de repetir todos os passos.',
      whatTitle: 'Funções dão nome a uma responsabilidade',
      what: 'Uma função é um conjunto de instruções reunido para realizar uma tarefa. O nome explica o que ela faz. Algumas funções recebem dados de entrada, trabalham com eles e devolvem uma resposta; outras apenas executam uma ação.',
      why: 'Sem funções, um arquivo grande mistura todos os detalhes em uma sequência difícil de acompanhar. Ao separar responsabilidades, você consegue entender, testar e modificar cada parte sem precisar reexaminar o programa inteiro.',
      stepsTitle: 'Como desenhar uma boa função',
      steps: [
        'Escolha uma tarefa pequena e dê a ela um nome que descreva a ação, como calcular_total ou mostrar_menu.',
        'Decida quais informações a ferramenta precisa receber e quais podem ser criadas dentro dela.',
        'Organize o corpo em uma sequência curta, com uma responsabilidade principal.',
        'Defina o resultado: a função vai mostrar algo, mudar uma informação ou devolver um valor?',
        'Chame a função em um exemplo e confirme que o comportamento combinado realmente acontece.'
      ],
      mistakes: [
        'Definir uma função e esquecer de chamá-la; ensinar a ferramenta não executa seus passos automaticamente.',
        'Colocar responsabilidades demais na mesma função, criando uma ferramenta difícil de explicar.',
        'Usar informações escondidas em vez de deixar claro o que entra e o que sai da função.'
      ],
      bridgeTitle: 'A ferramenta vira def no Python',
      python: 'Em Python, uma função começa com def, pode receber parâmetros e pode usar return para devolver um resultado. A sintaxe muda, mas a ideia continua sendo: nomear, organizar e reutilizar uma responsabilidade.',
      check: 'Você entendeu quando consegue separar a definição de uma ferramenta da chamada que pede para ela trabalhar.'
    },
    exercises: [
      {
        title: 'Crie uma ferramenta',
        prompt: 'Escreva um pseudocódigo que defina uma ferramenta chamada saudar e depois a chame.',
        tip: 'uma função dá nome a um conjunto de passos.',
        starter: 'DEFINIR saudar\n    MOSTRAR "Olá"\n\nCHAMAR ',
        check(code) {
          if (!/definir\s+saudar/i.test(code)) return { type: 'error', title: 'A ferramenta não foi definida', sub: 'Dê um nome ao conjunto de passos.', body: 'Comece com <code>DEFINIR saudar</code>. Depois, coloque pelo menos uma ação dentro dela.' };
          if (!/chamar\s+saudar/i.test(code)) return { type: 'error', title: 'Falta usar a ferramenta', sub: 'Definir não é o mesmo que executar.', body: 'Depois da definição, escreva <code>CHAMAR saudar</code>. A chamada deve acontecer fora da definição.' };
          return { type: 'success', title: 'Ferramenta criada!', sub: 'Você separou definição e uso.', body: 'Em Python, essa ideia será escrita com def e uma chamada de função. A organização já está pronta.' };
        },
        hints: ['Escolha o nome saudar.', 'Coloque uma ação dentro da definição.', 'Depois escreva CHAMAR saudar.']
      }
    ]
  },
  {
    title: 'Entrada e saída',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Entender o caminho dos dados',
    lead: 'Todo programa conversa com alguma coisa: recebe informações, transforma essas informações e produz uma resposta. Enxergar esse caminho ajuda a planejar soluções completas.',
    concept: 'Entrada, transformação e saída formam um fluxo',
    text: 'A entrada é o que chega ao programa. A transformação é o trabalho feito com esses dados. A saída é o resultado que o programa mostra ou entrega. Separar as três partes evita esquecer uma etapa importante.',
    example: '<span class="code-comment"># o caminho de uma informação</span><br><span class="line-no">01</span> RECEBER nome<br><span class="line-no">02</span> TRANSFORMAR mensagem<br><span class="line-no">03</span> MOSTRAR mensagem',
    goal: 'Identificar o que entra, o que muda e o que sai de uma solução.',
    details: {
      intro: 'Antes de pensar em comandos, desenhe o caminho dos dados. Essa visão transforma um pedido vago em uma sequência de entrada, trabalho e resposta.',
      whatTitle: 'Um programa é uma transformação de informações',
      what: 'Entrada é qualquer informação que o programa recebe: uma resposta, um arquivo, um clique ou um dado já disponível. Transformação é o cálculo, a decisão ou a organização feita com essa informação. Saída é o resultado apresentado para alguém ou enviado para outro lugar.',
      why: 'Muitos programas parecem complicados porque misturam leitura, cálculo e apresentação na mesma parte. Separar o fluxo ajuda a descobrir o que está faltando e permite testar cada etapa com exemplos simples.',
      stepsTitle: 'Como mapear o fluxo de um programa',
      steps: [
        'Liste as entradas: quais dados são necessários para começar?',
        'Descreva a transformação usando verbos, como somar, comparar, ordenar, filtrar ou converter.',
        'Defina a saída: qual resposta será útil para a pessoa que iniciou o programa?',
        'Verifique se a saída realmente depende das entradas e da transformação planejada.',
        'Teste com valores fáceis de calcular e confira se o resultado faz sentido.'
      ],
      mistakes: [
        'Tentar transformar um dado antes de explicar de onde ele veio.',
        'Mostrar a entrada sem realizar o trabalho que o problema pediu.',
        'Fazer o cálculo corretamente, mas esquecer de mostrar ou entregar o resultado.'
      ],
      bridgeTitle: 'Em Python, input e print participam do fluxo',
      python: 'No programa desktop, você verá input() para receber texto e print() para mostrar uma saída. A conversão e o cálculo entram no meio do fluxo. Primeiro desenhe as três etapas; depois escolha os comandos.',
      check: 'Você entendeu quando consegue apontar claramente o que entra, qual transformação acontece e qual resultado deve sair.'
    },
    exercises: [
      {
        title: 'Separe entrada e saída',
        prompt: 'Escreva um pseudocódigo com três linhas: receber um nome, transformar a mensagem e mostrar a mensagem final.',
        tip: 'todo programa recebe algo, transforma algo e mostra algo.',
        starter: 'RECEBER nome\nTRANSFORMAR\nMOSTRAR\n',
        check(code) {
          if (!/receber.*nome/i.test(code)) return { type: 'error', title: 'A entrada ainda não foi definida', sub: 'Diga qual informação chega ao programa.', body: 'Comece com <code>RECEBER nome</code>. Sem entrada, o programa não sabe qual dado transformar.' };
          if (!/transformar/i.test(code)) return { type: 'error', title: 'A transformação ficou faltando', sub: 'O programa precisa fazer algo com o nome.', body: 'Entre receber e mostrar, indique a ação que cria a mensagem final.' };
          if (!/mostrar/i.test(code)) return { type: 'error', title: 'A saída ainda não apareceu', sub: 'Termine dizendo o que o programa deve mostrar.', body: 'A última etapa deve ser <code>MOSTRAR</code>. Uma solução precisa entregar um resultado observável.' };
          return { type: 'success', title: 'Fluxo bem separado!', sub: 'Você identificou entrada, transformação e saída.', body: 'Essa divisão ajuda a planejar qualquer programa antes de escolher a linguagem.' };
        },
        hints: ['O programa precisa receber um nome.', 'Entre receber e mostrar existe uma transformação.', 'Termine com MOSTRAR.']
      }
    ]
  },
  {
    title: 'Decomposição',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Quebrar problemas grandes',
    lead: 'Problemas grandes ficam menos assustadores quando você encontra suas partes. Decompor é criar um mapa da solução antes de tentar resolver todos os detalhes.',
    concept: 'Decomposição é dividir para conseguir entender',
    text: 'Uma tarefa grande pode ser separada em subtarefas menores. Cada subtarefa deve ter um objetivo que conseguimos explicar, testar e depois combinar com as outras.',
    example: '<span class="code-comment"># preparar um sanduíche em partes</span><br><span class="line-no">01</span> SEPARAR ingredientes<br><span class="line-no">02</span> MONTAR recheio e pão<br><span class="line-no">03</span> FINALIZAR e servir',
    goal: 'Dividir problemas em partes menores que possam ser resolvidas e combinadas.',
    details: {
      intro: 'Quando você não sabe por onde começar, não precisa resolver tudo de uma vez. Primeiro construa um mapa com as partes principais e escolha uma parte para investigar.',
      whatTitle: 'Decompor é trocar um problema por vários menores',
      what: 'Decomposição é a prática de dividir uma tarefa complexa em subtarefas. Em vez de pensar “fazer um aplicativo”, você pode separar cadastro, validação, cálculo, armazenamento e apresentação. Cada parte passa a ter um objetivo mais fácil de explicar.',
      why: 'Nosso raciocínio tem um limite de atenção. Se tentamos lembrar todos os detalhes ao mesmo tempo, esquecemos etapas e misturamos responsabilidades. Partes menores reduzem a carga mental e permitem testar o trabalho por etapas.',
      stepsTitle: 'Como dividir sem perder o objetivo',
      steps: [
        'Escreva o resultado final que a solução precisa entregar.',
        'Liste as grandes etapas necessárias, sem entrar ainda em detalhes de cada linha.',
        'Pergunte qual informação cada etapa recebe e qual resultado ela produz.',
        'Divida novamente apenas as partes que ainda estão grandes ou confusas.',
        'Reuna as partes na ordem correta e verifique se todas contribuem para o objetivo.'
      ],
      mistakes: [
        'Criar partes tão grandes que continuam sendo difíceis de explicar.',
        'Dividir em detalhes aleatórios sem dizer como as partes se conectam.',
        'Tentar resolver todos os detalhes antes de ter uma visão geral da solução.'
      ],
      bridgeTitle: 'A decomposição prepara funções e arquivos',
      python: 'No desktop, as subtarefas poderão virar funções, blocos e até arquivos diferentes. A vantagem não vem de criar muitas partes, e sim de dar a cada parte uma responsabilidade clara.',
      check: 'Você entendeu quando consegue explicar o problema final, listar suas partes e dizer como o resultado de uma parte ajuda a próxima.'
    },
    exercises: [
      {
        title: 'Quebre um problema',
        prompt: 'Divida o problema “preparar um sanduíche” em três subtarefas menores. Escreva uma tarefa por linha.',
        tip: 'um problema grande fica mais fácil quando viramos partes menores.',
        starter: '1.\n2.\n3.\n',
        check(code) {
          const lines = code.split(/\n/).map(x => x.trim()).filter(Boolean);
          if (lines.length < 3) return { type: 'error', title: 'Ainda faltam partes', sub: 'Escreva três subtarefas diferentes.', body: 'Pense em preparar, montar e finalizar. Cada linha deve representar uma parte que você consegue explicar.' };
          return { type: 'success', title: 'Problema dividido!', sub: 'Você praticou decomposição.', body: 'Programadores usam essa técnica para transformar tarefas grandes em funções e etapas menores.' };
        },
        hints: ['Comece listando os ingredientes ou materiais.', 'Depois pense na montagem.', 'Finalize com a ação que encerra o preparo.']
      }
    ]
  },
  {
    title: 'Depuração',
    meta: '4 partes · 4 desafios',
    duration: '18 min',
    lesson: 'Investigar e melhorar soluções',
    lead: 'Errar faz parte de programar. Depurar não é adivinhar nem apagar tudo: é investigar o que aconteceu, comparar com o objetivo e corrigir uma hipótese por vez.',
    concept: 'Depuração é descobrir por que a solução não bate com o objetivo',
    text: 'Um erro pode estar na escrita, na execução ou na lógica. O caminho mais seguro é reproduzir o problema, observar os dados e testar uma mudança pequena. Assim você aprende com o erro em vez de apenas escondê-lo.',
    example: '<span class="code-comment"># testar todos os caminhos</span><br><span class="line-no">01</span> TESTAR caso a &gt; b<br><span class="line-no">02</span> TESTAR caso b &gt; a<br><span class="line-no">03</span> TESTAR caso a = b',
    goal: 'Encontrar o que falta em uma solução, explicar o erro e testar a correção.',
    details: {
      intro: 'Um erro é uma pista sobre a diferença entre o que você esperava e o que a solução fez. Vamos usar essa diferença para investigar com método.',
      whatTitle: 'Depurar é fazer perguntas ao próprio programa',
      what: 'Depuração é o processo de localizar e corrigir um problema. Primeiro você observa o comportamento real; depois compara com o comportamento esperado. O erro pode ser de sintaxe, de execução ou de lógica, mas todos podem ser investigados passo a passo.',
      why: 'Tentar mudanças aleatórias pode até fazer um caso funcionar, mas não ensina por que funcionou e pode quebrar outro caso. Um processo organizado transforma o erro em informação e torna a correção mais confiável.',
      stepsTitle: 'Um método simples para investigar erros',
      steps: [
        'Reproduza o problema com os mesmos dados e descreva o que aconteceu.',
        'Compare o resultado real com o resultado que deveria aparecer.',
        'Encontre o menor trecho ou etapa onde os dois começam a ser diferentes.',
        'Formule uma hipótese: qual instrução ou caso pode explicar a diferença?',
        'Faça uma mudança pequena, teste novamente e verifique também os outros caminhos.'
      ],
      mistakes: [
        'Mudar várias partes ao mesmo tempo e depois não saber qual mudança resolveu ou criou o problema.',
        'Testar apenas o caso feliz e ignorar limites, entradas vazias ou o caminho alternativo.',
        'Ignorar a mensagem de erro e tentar corrigir pelo formato sem entender a causa.'
      ],
      bridgeTitle: 'Python também mostra pistas para depurar',
      python: 'No desktop, você verá mensagens de erro, saída do programa e dicas graduais. Aprender a ler essas pistas é parte do Python: o objetivo não é nunca errar, mas aprender a localizar o erro mais rápido.',
      check: 'Você entendeu quando consegue explicar o resultado esperado, apontar a diferença e testar uma correção sem mudar tudo ao mesmo tempo.'
    },
    exercises: [
      {
        title: 'Encontre e explique o erro',
        prompt: 'Este algoritmo deveria mostrar o maior entre dois números, mas está incompleto: RECEBER a; RECEBER b; SE a > b ENTÃO MOSTRAR a. Escreva o que falta.',
        tip: 'depurar é comparar o objetivo com todos os caminhos possíveis.',
        starter: 'O erro é: \nA correção é: \n',
        check(code) {
          if (!/senão|b|caso contrário/i.test(code)) return { type: 'error', title: 'Um caminho ficou sem resposta', sub: 'O algoritmo só trata quando a é maior.', body: 'Pergunte: o que deve acontecer quando b for maior ou quando os valores forem iguais? A solução precisa explicar o outro caminho.' };
          return { type: 'success', title: 'Erro encontrado!', sub: 'Você percebeu que uma decisão precisa cobrir o outro caminho.', body: 'Depurar não é apenas achar uma palavra errada; é verificar se o algoritmo atende a todos os casos.' };
        },
        hints: ['Teste mentalmente quando b for maior.', 'Existe um caminho para o caso contrário?', 'Explique que b precisa ser mostrado no outro caminho.']
      }
    ]
  },
  {
    title: 'Programa, código e execução',
    meta: '4 partes · 4 desafios',
    duration: '22 min',
    lesson: 'Entender o que realmente acontece quando um programa roda',
    lead: 'Antes de aprender uma linguagem, você precisa distinguir problema, algoritmo, código-fonte e execução.',
    concept: 'Um programa é uma solução descrita em uma linguagem que o computador consegue executar',
    text: 'O algoritmo é a ideia organizada. O código-fonte é essa ideia escrita com regras de uma linguagem. A execução é o momento em que o computador lê as instruções e produz um resultado.',
    example: '<span class="code-comment"># da ideia ao resultado</span><br><span class="line-no">01</span> PROBLEMA: calcular uma média<br><span class="line-no">02</span> ALGORITMO: somar e dividir<br><span class="line-no">03</span> CÓDIGO: escrever a solução em Python',
    goal: 'Diferenciar problema, algoritmo, código-fonte, entrada, processamento e saída.',
    details: {
      intro: 'Muitas confusões desaparecem quando separamos as etapas que ficam escondidas na palavra “programar”. Nesta aula, vamos acompanhar uma ideia desde a necessidade até o resultado que aparece na tela.',
      whatTitle: 'Código é uma representação da solução',
      what: 'Um programa não nasce como um conjunto de palavras mágicas. Primeiro existe uma necessidade, depois uma solução planejada e só então uma representação em uma linguagem. O código-fonte é o texto que o programador escreve; o computador interpreta ou transforma esse texto para executar as instruções.',
      why: 'Essa separação ajuda a descobrir onde está um erro. Às vezes a ideia está errada; às vezes o algoritmo está incompleto; às vezes a sintaxe foi escrita incorretamente. Se tudo parece apenas “código”, fica difícil saber o que corrigir.',
      stepsTitle: 'Acompanhe entrada, processamento e saída',
      steps: [
        'Defina a entrada: quais informações o programa recebe ou encontra?',
        'Descreva o processamento: quais transformações e decisões acontecem?',
        'Defina a saída: qual resultado permite saber que o objetivo foi alcançado?',
        'Escreva o algoritmo sem depender de uma linguagem específica.',
        'Só depois traduza a sequência para código e execute exemplos reais.'
      ],
      mistakes: [
        'Achar que aprender comandos é o mesmo que aprender a resolver problemas.',
        'Misturar o dado de entrada com o resultado esperado.',
        'Tentar corrigir uma mensagem na tela sem verificar se o cálculo anterior faz sentido.'
      ],
      bridgeTitle: 'A ponte para arquivos Python',
      python: 'No desktop, você verá essa ideia em arquivos .py. O texto salvo é o código-fonte; o interpretador Python lê as instruções e mostra a saída ou uma mensagem de erro.',
      check: 'Você entendeu quando consegue apontar a entrada, o processamento e a saída de uma solução antes de escrever código.'
    },
    exercises: [{
      title: 'Separe as partes do problema',
      prompt: 'Escreva três linhas identificando ENTRADA, PROCESSAMENTO e SAÍDA para calcular a média de duas notas.',
      tip: 'pergunte o que entra, o que muda e o que sai.',
      starter: 'ENTRADA: \nPROCESSAMENTO: \nSAÍDA: \n',
      check(code) {
        if (!/entrada/i.test(code) || !/processamento/i.test(code) || !/sa[ií]da/i.test(code)) return { type: 'error', title: 'As três partes não apareceram', sub: 'Use uma linha para cada etapa.', body: 'Uma solução clara separa o que o programa recebe, a transformação feita e o resultado mostrado.' };
        return { type: 'success', title: 'Fluxo identificado!', sub: 'Você separou dados, transformação e resultado.', body: 'Essa estrutura será usada em qualquer programa Python, mesmo quando o problema ficar muito maior.' };
      },
      hints: ['Comece pelas duas notas que o programa precisa receber.', 'O processamento deve somar e dividir por 2.', 'A saída deve mostrar a média calculada.']
    }]
  },
  {
    title: 'Operadores e fluxo de dados',
    meta: '4 partes · 4 desafios',
    duration: '24 min',
    lesson: 'Fazer cálculos e perguntas precisas',
    lead: 'Operadores permitem transformar valores, comparar informações e construir condições que o programa consegue testar.',
    concept: 'Um operador representa uma ação sobre um ou mais valores',
    text: 'Somar, comparar e combinar perguntas são ações diferentes. Entender o papel de cada operador evita resultados inesperados e prepara você para escrever condições corretas em Python.',
    example: '<span class="code-comment"># calcular e comparar</span><br><span class="line-no">01</span> total = preco * quantidade<br><span class="line-no">02</span> desconto = total &gt;= 100<br><span class="line-no">03</span> pode = desconto E cliente_cadastrado',
    goal: 'Reconhecer operadores matemáticos, relacionais e lógicos na construção de soluções.',
    details: {
      intro: 'Um programa precisa transformar valores e fazer perguntas. Operadores são os símbolos e palavras que descrevem essas ações; eles conectam os dados ao raciocínio do algoritmo.',
      whatTitle: 'Operadores expressam relações entre valores',
      what: 'Operadores matemáticos calculam quantidades. Operadores relacionais perguntam se uma relação é verdadeira, como “maior que” ou “igual a”. Operadores lógicos combinam respostas, permitindo dizer que duas condições precisam ser verdadeiras ou que basta uma delas.',
      why: 'Quando você identifica o tipo de pergunta, escolhe uma operação mais segura. Somar preços é diferente de comparar um total com um limite; juntar duas condições é diferente de escolher entre dois caminhos.',
      stepsTitle: 'Construa uma expressão com cuidado',
      steps: [
        'Liste os valores necessários e dê nomes que indiquem seu significado.',
        'Escolha a operação: cálculo, comparação ou combinação de perguntas.',
        'Observe a ordem: parênteses podem deixar a intenção explícita.',
        'Teste valores normais, iguais ao limite e fora do limite.',
        'Leia o resultado como uma frase para verificar se ele responde à pergunta.'
      ],
      mistakes: [
        'Confundir “receber um valor” com “comparar dois valores”.',
        'Esquecer o caso de igualdade em uma regra de limite.',
        'Misturar duas perguntas sem decidir se as duas são necessárias ou se apenas uma basta.'
      ],
      bridgeTitle: 'A ponte para os operadores Python',
      python: 'No desktop, você praticará +, -, *, /, //, %, **, comparações e as palavras and, or e not. A sintaxe é curta, mas a decisão sobre qual pergunta fazer vem da lógica.',
      check: 'Você entendeu quando consegue explicar o que uma expressão calcula e qual pergunta booleana ela responde.'
    },
    exercises: [{
      title: 'Monte uma regra de aprovação',
      prompt: 'Escreva um pseudocódigo que calcule a média de duas notas e indique APROVADO quando a média for maior ou igual a 6.',
      tip: 'primeiro calcule; depois compare o resultado.',
      starter: 'media = (nota1 + nota2) / 2\nSE \n    MOSTRAR "APROVADO"\nSENÃO\n    MOSTRAR "REVISAR"\n',
      check(code) {
        if (!/media/i.test(code) || !/>=\s*6/.test(code)) return { type: 'error', title: 'A regra ainda não está completa', sub: 'Calcule média e compare com 6.', body: 'A condição precisa usar a média já calculada e o limite de aprovação.' };
        return { type: 'success', title: 'Regra bem definida!', sub: 'Você conectou cálculo e comparação.', body: 'Em Python, essa expressão poderá ser usada dentro de um if.' };
      },
      hints: ['Use a variável media na pergunta.', 'O limite é 6.', 'Não esqueça o caminho alternativo para médias menores.']
    }]
  },
  {
    title: 'Fluxogramas e eficiência',
    meta: '4 partes · 4 desafios',
    duration: '22 min',
    lesson: 'Visualizar, comparar e melhorar soluções',
    lead: 'Fluxogramas tornam o caminho do algoritmo visível e ajudam a encontrar repetições, decisões desnecessárias e etapas confusas.',
    concept: 'Uma boa solução pode ser desenhada, testada e comparada antes do código',
    text: 'Símbolos e setas mostram início, entrada, processamento, decisão e saída. O desenho não substitui o raciocínio; ele torna o raciocínio fácil de revisar.',
    example: '<span class="code-comment"># leitura de um fluxograma</span><br><span class="line-no">01</span> INÍCIO → ler nota<br><span class="line-no">02</span> DECISÃO: nota &gt;= 6?<br><span class="line-no">03</span> SIM → aprovado | NÃO → revisar',
    goal: 'Representar caminhos, testar casos e escolher soluções mais simples e eficientes.',
    details: {
      intro: 'Quando o algoritmo cresce, ler apenas frases pode não ser suficiente. Um fluxograma mostra o caminho e torna visível onde uma decisão divide a execução ou onde uma repetição volta para uma etapa anterior.',
      whatTitle: 'Um fluxograma é um mapa do algoritmo',
      what: 'Cada forma representa uma função: começo e fim, entrada ou saída, processamento e decisão. As setas indicam a ordem. A pergunta mais importante não é desenhar bonito; é garantir que todo caminho tenha uma continuação e um encerramento.',
      why: 'Desenhar antes de codar economiza esforço. Você pode perceber uma decisão repetida, um caminho sem saída ou uma etapa que deveria acontecer apenas uma vez. Também fica mais fácil explicar a solução para outra pessoa.',
      stepsTitle: 'Compare duas soluções',
      steps: [
        'Desenhe o caminho básico que resolve um caso comum.',
        'Adicione decisões para os casos que realmente mudam o resultado.',
        'Teste o caminho com exemplos diferentes e marque cada seta seguida.',
        'Conte etapas e repetições para perceber onde há trabalho desnecessário.',
        'Simplifique sem remover uma regra necessária e teste novamente.'
      ],
      mistakes: [
        'Criar um caminho que não chega a uma saída.',
        'Adicionar decisões que não mudam o resultado.',
        'Confundir uma solução mais curta com uma solução correta em todos os casos.'
      ],
      bridgeTitle: 'A ponte para projetos Python',
      python: 'No desktop, cada bloco do fluxograma aparecerá como entrada, cálculo, if, loop ou função. O objetivo é usar o desenho para planejar projetos antes de abrir o editor.',
      check: 'Você entendeu quando consegue seguir todas as setas de um algoritmo e explicar por que cada decisão existe.'
    },
    exercises: [{
      title: 'Revise o caminho',
      prompt: 'Descreva um fluxograma textual para uma senha: ler senha, comparar com a senha correta e mostrar acesso permitido ou negado.',
      tip: 'uma decisão precisa ter os dois caminhos.',
      starter: 'INÍCIO\nENTRADA: \nDECISÃO: \nSIM: \nNÃO: \nFIM\n',
      check(code) {
        if (!/entrada/i.test(code) || !/decis/i.test(code) || !/sim/i.test(code) || !/n[aã]o/i.test(code)) return { type: 'error', title: 'O mapa está incompleto', sub: 'Inclua entrada, decisão e os dois caminhos.', body: 'Um fluxograma textual precisa mostrar como o algoritmo reage quando a senha está correta e quando está incorreta.' };
        return { type: 'success', title: 'Caminho revisado!', sub: 'Você representou uma decisão completa.', body: 'Esse planejamento pode ser convertido em um if no programa desktop.' };
      },
      hints: ['A entrada é a senha digitada.', 'A decisão compara a senha com um valor esperado.', 'Escreva uma saída para SIM e outra para NÃO.']
    }]
  }
 ];

const EXTRA_EXERCISES = [
  [
    { title: 'Defina entrada e saída', prompt: 'Escreva um algoritmo com entrada, dois passos de transformação e uma saída para calcular o preço final de um produto.', tip: 'comece dizendo o que entra e qual resultado precisa sair.', starter: 'ENTRADA: \nTRANSFORMAÇÃO: \nTRANSFORMAÇÃO: \nSAÍDA: \n', hints: ['Escolha um preço e um desconto.', 'A entrada deve conter os dados do problema.', 'A saída deve ser o preço final.'], check: code => textResult(/entrada/i.test(code) && /sa[ií]da/i.test(code) && (code.match(/transforma/i)||[]).length >= 2, 'Inclua entrada, duas transformações e saída.', 'O fluxo do algoritmo está completo.') },
    { title: 'Teste casos-limite', prompt: 'Planeje três testes para uma regra que aceita idade a partir de 18 anos: um abaixo, um no limite e um acima.', tip: 'um bom teste inclui o valor imediatamente antes, no limite e depois.', starter: 'abaixo: \nlimite: \nacima: \n', hints: ['Use 17 para o caso abaixo.', 'Use 18 para o limite.', 'Use um valor maior que 18 no terceiro caso.'], check: code => textResult(/17/.test(code) && /18/.test(code) && /19|20|21|idade maior/i.test(code), 'Inclua os casos 17, 18 e um valor acima de 18.', 'Você pensou nos limites da regra.') },
    { title: 'Corrija o algoritmo', prompt: 'Corrija o algoritmo: “mostrar resultado; receber número; calcular dobro”. Coloque as ações na ordem que pode ser executada.', tip: 'uma saída só pode ser mostrada depois do cálculo.', starter: '1. mostrar resultado\n2. receber número\n3. calcular dobro\n', hints: ['Receba antes de calcular.', 'Calcule antes de mostrar.', 'A última ação deve mostrar o resultado.'], check: code => { const r=code.toLowerCase(); return textResult(r.indexOf('receber') < r.indexOf('calcular') && r.indexOf('calcular') < r.indexOf('mostrar'), 'A ordem deve ser receber, calcular e mostrar.', 'Você corrigiu a dependência entre as etapas.'); } }
  ],
  [
    { title: 'Atualize uma pontuação', prompt: 'Escreva pseudocódigo para começar pontos em 0, somar 10 e depois mostrar o valor atualizado.', tip: 'separe guardar, atualizar e consultar.', starter: 'pontos = 0\n# atualizar\n# mostrar\n', hints: ['Comece com pontos = 0.', 'Some 10 à variável.', 'Mostre pontos depois da atualização.'], check: code => textResult(/pontos\s*=\s*0/i.test(code) && /pontos.*\+|\+=.*10/i.test(code) && /mostrar|print/i.test(code), 'Inicialize, atualize e mostre pontos.', 'Você praticou o ciclo completo de uma variável.') },
    { title: 'Escolha o tipo', prompt: 'Classifique nome, idade e preço como texto, inteiro ou decimal e explique por que cada tipo faz sentido.', tip: 'o tipo representa como o valor será usado.', starter: 'nome: \nidade: \npreço: \n', hints: ['Nome é texto.', 'Idade pode ser inteiro.', 'Preço pode ter casas decimais.'], check: code => textResult(/nome.*(texto|string|str)/i.test(code) && /idade.*(inteiro|int)/i.test(code) && /(pre[cç]o|preço).*(decimal|float)/i.test(code), 'Associe nome a texto, idade a inteiro e preço a decimal.', 'Você escolheu tipos coerentes com os dados.') },
    { title: 'Corrija a atribuição', prompt: 'Corrija o bug: “saldo == 100; saldo + 50”. O objetivo é guardar 100 e atualizar o saldo para 150.', tip: 'comparar e atribuir são operações diferentes.', starter: 'saldo == 100\nsaldo + 50\n', hints: ['Use = para guardar.', 'A atualização precisa atribuir o novo valor.', 'Confira o valor final.'], check: code => textResult(/saldo\s*=\s*100/.test(code) && /saldo\s*=\s*saldo\s*\+\s*50|saldo\s*\+=\s*50/.test(code), 'Use atribuição para guardar 100 e atualizar o saldo.', 'O bug de atribuição foi corrigido.') }
  ],
  [
    { title: 'Classifique uma nota', prompt: 'Crie uma regra: nota maior ou igual a 7 aprovado; de 5 a 6.9 recuperação; abaixo de 5 reprovado.', tip: 'há três caminhos e dois limites.', starter: 'SE nota >= 7:\n    \nSENÃO SE nota >= 5:\n    \nSENÃO:\n    \n', hints: ['Teste 7 e 5 como limites.', 'O segundo caminho vem depois de excluir notas >= 7.', 'Não esqueça o caminho abaixo de 5.'], check: code => textResult(/nota\s*>=\s*7/i.test(code) && /nota\s*>=\s*5/i.test(code) && /aprov|recuper|reprov/i.test(code), 'Inclua os dois limites e os três resultados.', 'Você representou uma decisão com três caminhos.') },
    { title: 'Teste a fronteira', prompt: 'Monte uma tabela de testes para uma entrada permitida quando idade >= 18 e tem_ingresso é verdadeiro.', tip: 'varie uma condição por vez.', starter: 'idade | ingresso | resultado\n17 | sim | \n18 | sim | \n18 | não | \n', hints: ['17 deve ser negado.', '18 com ingresso deve ser permitido.', '18 sem ingresso deve ser negado.'], check: code => textResult(/17/.test(code) && /18/.test(code) && /sim/i.test(code) && /n[aã]o/i.test(code), 'Teste idade abaixo, idade no limite e ingresso ausente.', 'Sua tabela cobre casos diferentes.') },
    { title: 'Corrija a condição', prompt: 'Corrija o bug “se idade > 18: permitir” para que uma pessoa com exatamente 18 anos também seja aceita.', tip: 'o símbolo > exclui o limite.', starter: 'SE idade > 18 ENTÃO\n    permitir\n', hints: ['Use maior ou igual.', 'Teste idade 17, 18 e 19.', 'A mensagem deve mudar apenas quando a regra permitir.'], check: code => textResult(/>=|maior ou igual|maior.*igual/i.test(code), 'Use >= ou escreva claramente maior ou igual.', 'Você corrigiu o caso-limite.') }
  ],
  [
    { title: 'Conte com uma repetição', prompt: 'Escreva um algoritmo que mostre os números de 1 a 5 sem repetir manualmente cinco instruções.', tip: 'defina início, fim e regra de parada.', starter: 'REPETIR de ___ até ___\n    MOSTRAR número\n', hints: ['Use um contador.', 'A repetição deve terminar em 5.', 'Mostre o contador dentro do bloco.'], check: code => textResult(/repet|for|enquanto/i.test(code) && /1/.test(code) && /5/.test(code) && /mostrar/i.test(code), 'Inclua repetição, início 1, fim 5 e a ação mostrar.', 'Você descreveu um contador com parada.') },
    { title: 'Some uma lista', prompt: 'Planeje os passos para somar todos os valores de uma lista, começando o total em zero.', tip: 'o total precisa ser atualizado a cada item.', starter: 'total = 0\nPARA cada valor: \n    total = \nMOSTRAR total\n', hints: ['Comece total com 0.', 'Percorra cada valor.', 'Some o valor ao total.'], check: code => textResult(/total\s*=\s*0/i.test(code) && /para|for/i.test(code) && /total.*valor|valor.*total/i.test(code), 'Inicialize total, percorra valores e atualize a soma.', 'Você montou um acumulador.') },
    { title: 'Corrija o loop', prompt: 'Corrija o bug: “enquanto contador < 3: mostrar contador”. Inclua a atualização do contador para evitar repetição infinita.', tip: 'a condição precisa mudar dentro do loop.', starter: 'contador = 0\nENQUANTO contador < 3:\n    MOSTRAR contador\n', hints: ['O contador começa em 0.', 'Incremente dentro da repetição.', 'Confira que o loop termina em 3.'], check: code => textResult(/contador.*\+|increment|aument/i.test(code), 'Atualize o contador dentro da repetição.', 'Você eliminou a causa da repetição infinita.') }
  ],
  [
    { title: 'Crie uma função com entrada', prompt: 'Defina calcular_total(preço, quantidade) para devolver o valor da compra.', tip: 'uma função recebe dados, transforma e devolve um resultado.', starter: 'DEFINIR calcular_total(preço, quantidade):\n    DEVOLVER \n', hints: ['Receba preço e quantidade.', 'Multiplique os dois valores.', 'Use DEVOLVER ou return.'], check: code => textResult(/calcular_total/i.test(code) && /pre[cç]o/i.test(code) && /quantidade/i.test(code) && /devolv|return/i.test(code), 'Defina os parâmetros e devolva o total.', 'Você separou uma responsabilidade em uma função.') },
    { title: 'Reutilize a função', prompt: 'Escreva duas chamadas diferentes para uma função dobro(valor), usando 3 e 10.', tip: 'reutilizar significa mudar a entrada sem copiar a lógica.', starter: 'dobro(3)\ndobro(10)\n', hints: ['Mantenha o mesmo nome.', 'Use entradas diferentes.', 'Explique qual resultado espera em cada caso.'], check: code => textResult((code.match(/dobro\s*\(/gi)||[]).length >= 2 && /3/.test(code) && /10/.test(code), 'Chame dobro duas vezes com 3 e 10.', 'Você praticou reutilização.') },
    { title: 'Corrija a função', prompt: 'Corrija a função que calcula a média: “def media(a,b): resultado = (a+b)/2” para que ela devolva o resultado.', tip: 'calcular dentro da função não basta se nada sair dela.', starter: 'def media(a, b):\n    resultado = (a + b) / 2\n', hints: ['Use return ou DEVOLVER.', 'Mantenha a fórmula.', 'Teste com 6 e 8.'], check: code => textResult(/media/i.test(code) && /return|devolv/i.test(code), 'A função precisa devolver o resultado calculado.', 'Você corrigiu a saída da função.') }
  ],
  [
    { title: 'Desenhe um fluxo', prompt: 'Descreva entrada, transformação e saída de um programa que calcula a média de duas notas.', tip: 'separe os dados do trabalho e da resposta.', starter: 'ENTRADA: \nTRANSFORMAÇÃO: \nSAÍDA: \n', hints: ['Receba duas notas.', 'Some e divida por dois.', 'Mostre a média.'], check: code => textResult(/entrada/i.test(code) && /transforma/i.test(code) && /sa[ií]da/i.test(code) && /m[eé]dia/i.test(code), 'Descreva entrada, cálculo da média e saída.', 'O fluxo de dados ficou explícito.') },
    { title: 'Valide uma entrada', prompt: 'Planeje o que deve acontecer quando o usuário digitar um número negativo onde só são aceitos valores positivos.', tip: 'validação é uma decisão antes do processamento.', starter: 'RECEBER valor\nSE valor < 0:\n    \nSENÃO:\n    \n', hints: ['Identifique o caso inválido.', 'Mostre uma orientação.', 'Só processe valores válidos.'], check: code => textResult(/valor\s*<\s*0/i.test(code) && /inv[aá]lid|erro|n[aã]o aceito/i.test(code), 'Trate explicitamente o valor negativo.', 'Você colocou validação antes do processamento.') },
    { title: 'Corrija a ordem', prompt: 'Corrija o fluxo “mostrar média; receber notas; calcular média”.', tip: 'a saída depende dos dados e do cálculo.', starter: '1. mostrar média\n2. receber notas\n3. calcular média\n', hints: ['Receba primeiro.', 'Calcule depois.', 'Mostre por último.'], check: code => { const r=code.toLowerCase(); return textResult(r.indexOf('receber') < r.indexOf('calcular') && r.indexOf('calcular') < r.indexOf('mostrar'), 'Ordene receber, calcular e mostrar.', 'Você corrigiu o fluxo entrada-processamento-saída.'); } }
  ],
  [
    { title: 'Divida um projeto', prompt: 'Quebre uma agenda de contatos em pelo menos quatro responsabilidades que possam virar funções.', tip: 'cada parte deve ter um objetivo pequeno.', starter: '1.\n2.\n3.\n4.\n', hints: ['Pense em adicionar, buscar e listar.', 'Inclua armazenamento.', 'Dê nomes que expliquem a responsabilidade.'], check: code => textResult((code.match(/^\s*\d+\./gm)||[]).length >= 4 && /adicionar|buscar|listar|salvar/i.test(code), 'Liste quatro partes e nomeie responsabilidades de uma agenda.', 'Você transformou um projeto grande em partes testáveis.') },
    { title: 'Defina contratos', prompt: 'Para uma função buscar_contato, escreva o que entra, o que sai e o que acontece quando não encontra o contato.', tip: 'um contrato evita responsabilidades escondidas.', starter: 'ENTRA: \nSAI: \nSE NÃO ENCONTRAR: \n', hints: ['A entrada pode ser um nome.', 'A saída pode ser um contato ou vazio.', 'Descreva o caso ausente.'], check: code => textResult(/entra/i.test(code) && /sai/i.test(code) && /n[aã]o encontrar/i.test(code), 'Defina entrada, saída e caso ausente.', 'Você documentou o contrato da função.') },
    { title: 'Corrija responsabilidades', prompt: 'Corrija o desenho: uma única função “fazer_tudo” lê dados, calcula, salva arquivo e imprime relatório. Separe em quatro funções.', tip: 'funções pequenas são mais fáceis de testar.', starter: 'def fazer_tudo():\n    # separar responsabilidades\n', hints: ['Crie funções com nomes específicos.', 'Uma função deve ter uma responsabilidade principal.', 'Ligue as funções no fluxo principal.'], check: code => textResult((code.match(/def\s+/g)||[]).length >= 4 && /ler|calcular|salvar|relat/i.test(code), 'Separe leitura, cálculo, salvamento e relatório.', 'Você reduziu o acoplamento do projeto.') }
  ],
  [
    { title: 'Monte uma investigação', prompt: 'Para um programa que imprime total errado, escreva três hipóteses e um teste para cada uma.', tip: 'depuração começa por uma hipótese verificável.', starter: 'hipótese 1: \nteste: \nhipótese 2: \nteste: \nhipótese 3: \nteste: \n', hints: ['Verifique tipo dos dados.', 'Verifique a fórmula.', 'Verifique a entrada.'], check: code => textResult((code.match(/hip[oó]tese/gi)||[]).length >= 3 && (code.match(/teste/gi)||[]).length >= 3, 'Escreva três hipóteses e três testes correspondentes.', 'Você criou um plano de depuração.') },
    { title: 'Teste caminho feliz e erro', prompt: 'Crie uma tabela de testes para uma função que recebe uma idade válida e também uma entrada vazia ou inválida.', tip: 'um programa real precisa lidar com erro.', starter: 'caso normal: \nlimite: \nentrada inválida: \n', hints: ['Inclua uma idade comum.', 'Inclua 0 ou 18.', 'Inclua texto ou vazio.'], check: code => textResult(/normal/i.test(code) && /limite/i.test(code) && /inv[aá]lid|vazi/i.test(code), 'Inclua caso normal, limite e entrada inválida.', 'Você ampliou a depuração para casos reais.') },
    { title: 'Corrija o diagnóstico', prompt: 'Corrija a análise: “o programa está errado porque deu resultado diferente”. Escreva causa observável, teste e correção.', tip: 'um diagnóstico precisa de evidência.', starter: 'causa observável: \nteste: \ncorreção: \n', hints: ['Descreva o comportamento real.', 'Escolha um teste reproduzível.', 'Altere uma coisa por vez.'], check: code => textResult(/causa/i.test(code) && /teste/i.test(code) && /corre/i.test(code), 'Registre causa, teste e correção.', 'Você transformou uma opinião em investigação.') }
  ],
  [
    { title: 'Trace um programa', prompt: 'Faça uma tabela de rastreamento para entrada 3 e 4 em um programa que soma os valores.', tip: 'anote valor das variáveis depois de cada etapa.', starter: 'etapa | a | b | total\nentrada | 3 | 4 | \nprocessamento | 3 | 4 | \nsaída | 3 | 4 | \n', hints: ['A soma deve ser 7.', 'Diferencie entrada de processamento.', 'A saída deve mostrar o total.'], check: code => textResult(/3/.test(code) && /4/.test(code) && /7/.test(code) && /total/i.test(code), 'Rastrei 3, 4 e total 7.', 'Você acompanhou a execução passo a passo.') },
    { title: 'Descreva o contrato de execução', prompt: 'Explique o que entra, o que acontece e o que sai em um programa que converte Celsius para Fahrenheit.', tip: 'programas podem ser analisados como entrada, processamento e saída.', starter: 'entra: \nprocessa: \nsai: \n', hints: ['A entrada é uma temperatura Celsius.', 'Use a fórmula de conversão.', 'A saída é Fahrenheit.'], check: code => textResult(/entra/i.test(code) && /process/i.test(code) && /sai/i.test(code) && /celsius|fahren/i.test(code), 'Descreva entrada, fórmula e saída.', 'Você documentou a execução de um programa.') },
    { title: 'Corrija a saída', prompt: 'Corrija o programa conceitual: “ler nome; mostrar idade; receber idade”.', tip: 'não mostre um dado antes de recebê-lo.', starter: '1. ler nome\n2. mostrar idade\n3. receber idade\n', hints: ['Receba a idade antes de mostrar.', 'Mantenha a leitura do nome.', 'A ordem deve refletir dependências.'], check: code => { const r=code.toLowerCase(); return textResult(r.indexOf('receber idade') < r.indexOf('mostrar idade'), 'Receba a idade antes de mostrá-la.', 'Você corrigiu a ordem de execução.'); } }
  ],
  [
    { title: 'Compare expressões', prompt: 'Explique o resultado de 17 // 5, 17 % 5 e 2 ** 3 e use cada operador em uma expressão.', tip: 'operadores diferentes respondem perguntas diferentes.', starter: '// : \n% : \n** : \n', hints: ['// é divisão inteira.', '% é resto.', '** é potência.'], check: code => textResult(/3/.test(code) && /2/.test(code) && /8/.test(code), 'Inclua os resultados 3, 2 e 8.', 'Você comparou operadores com casos concretos.') },
    { title: 'Teste lógica booleana', prompt: 'Monte quatro casos para idade >= 18 and tem_ingresso, variando idade e ingresso.', tip: 'teste combinações verdadeiras e falsas.', starter: 'idade | ingresso | liberado\n17 | sim | \n18 | sim | \n18 | não | \n20 | não | \n', hints: ['Apenas idade suficiente com ingresso libera.', 'Teste o limite 18.', 'Teste cada condição falsa.'], check: code => textResult(/17/.test(code) && /18/.test(code) && /20/.test(code) && /n[aã]o/i.test(code), 'Varie idade e ingresso nos quatro casos.', 'Você testou uma expressão booleana.') },
    { title: 'Corrija a precedência', prompt: 'Explique como corrigir “total = preco + frete * quantidade” quando o frete deve ser somado ao preço antes de multiplicar.', tip: 'parênteses tornam a intenção explícita.', starter: 'total = preco + frete * quantidade\n', hints: ['Agrupe preço e frete.', 'Depois multiplique pela quantidade.', 'Escreva a expressão corrigida.'], check: code => textResult(/\(\s*pre[cç]o\s*\+\s*frete\s*\)/i.test(code), 'Use (preço + frete) * quantidade.', 'Você corrigiu a ordem da expressão.') }
  ],
  [
    { title: 'Desenhe um fluxo de senha', prompt: 'Escreva um fluxograma textual completo para ler senha, comparar e mostrar acesso permitido ou negado.', tip: 'um fluxo deve mostrar os dois caminhos.', starter: 'INÍCIO\nENTRADA: \nDECISÃO: \nSIM: \nNÃO: \nFIM\n', hints: ['A entrada é a senha.', 'A decisão compara com a senha correta.', 'Escreva uma saída para cada caminho.'], check: code => textResult(/entrada/i.test(code) && /decis/i.test(code) && /sim/i.test(code) && /n[aã]o/i.test(code), 'Inclua entrada, decisão e os dois caminhos.', 'Você representou um fluxo completo.') },
    { title: 'Compare duas soluções', prompt: 'Compare uma solução que repete o mesmo cálculo 100 vezes com uma que guarda o resultado e reutiliza. Diga qual é mais eficiente e por quê.', tip: 'eficiência envolve trabalho repetido e clareza.', starter: 'solução A: \nsolução B: \nmelhor escolha: \nmotivo: \n', hints: ['Identifique o cálculo repetido.', 'Explique guardar o resultado.', 'Não escolha apenas porque tem menos linhas.'], check: code => textResult(/repet|reutil|guardar|resultado/i.test(code) && /melhor|eficien|eficiên/i.test(code), 'Compare repetição, reutilização e motivo da escolha.', 'Você avaliou uma solução com critério.') },
    { title: 'Corrija o fluxo', prompt: 'Corrija o fluxograma que termina antes de mostrar o resultado e não possui caminho para erro.', tip: 'todo fluxo deve ter saída e tratamento dos caminhos relevantes.', starter: 'INÍCIO\nPROCESSAR\nFIM\n', hints: ['Adicione a saída.', 'Inclua o caminho de erro.', 'Mantenha início e fim claros.'], check: code => textResult(/sa[ií]da|mostrar/i.test(code) && /erro|falha|n[aã]o/i.test(code), 'Inclua saída e caminho de erro.', 'Você tornou o fluxo verificável.') }
  ]
];

function textResult(ok, guidance, success) {
  return ok
    ? { type: 'success', title: 'Desafio concluído!', sub: success, body: success }
    : { type: 'error', title: 'Ainda falta uma parte', sub: guidance, body: guidance };
}

modules.forEach((module, index) => {
  module.exercises.push(...EXTRA_EXERCISES[index].map(exercise => ({
    ...exercise,
    assessmentCases: [
      'caso normal',
      'caso-limite',
      'caso inválido ou alternativo'
    ]
  })));
  module.assessment = {
    title: `Avaliação do módulo ${String(index + 1).padStart(2, '0')}`,
    cases: ['caso normal', 'caso-limite', 'caso inválido ou alternativo'],
    instruction: 'Antes de avançar, explique como sua solução se comporta nos três casos e teste cada um no papel.'
  };
});

function readNumber(key, fallback = 0) {
  const value = Number(localStorage.getItem(key));
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

function readDone() {
  try {
    const value = JSON.parse(localStorage.getItem('py-done') || '[]');
    return Array.isArray(value) ? value.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

const state = {
  module: Math.min(readNumber('py-module'), modules.length - 1),
  exercise: readNumber('py-exercise'),
  hints: Math.min(readNumber('py-hints'), 3),
  done: readDone()
};

const $ = id => document.getElementById(id);
const editor = $('code-editor');

const courseReadings = [
  {
    title: 'Antes do código: como um problema vira uma solução',
    sections: [
      { heading: 'Programar começa por explicar', paragraphs: [
        'Quando alguém diz “faça um sanduíche”, uma pessoa consegue preencher muitos detalhes sozinha. Ela imagina que precisa pegar os ingredientes, abrir o pão, colocar o recheio e finalizar. Um computador não completa essas partes por conta própria. Ele só executa as instruções que recebeu. Por isso, antes de escrever qualquer linguagem, o programador precisa aprender a explicar a solução.',
        'Essa explicação organizada recebe o nome de algoritmo. Um algoritmo não é necessariamente código. Uma receita, um manual de montagem e o caminho para chegar a um lugar também são algoritmos: todos começam com uma situação inicial, seguem passos e chegam a um resultado.'
      ] },
      { heading: 'Do problema para os passos', paragraphs: [
        'Para criar uma solução, comece dizendo qual resultado você quer. Depois observe o que existe no início: quais informações, materiais ou condições estão disponíveis? Só então divida a tarefa em ações menores. Cada ação precisa ser clara o bastante para ser feita ou conferida sem adivinhação.',
        'A ordem importa. Não dá para servir um sanduíche antes de montá-lo, nem calcular uma média antes de receber as notas. Quando uma etapa depende de outra, essa dependência precisa aparecer na sequência. Um bom algoritmo também informa quando terminou; caso contrário, não sabemos se a solução realmente cumpriu o objetivo.'
      ] },
      { heading: 'Exemplo comentado', paragraphs: [
        'Imagine o problema “preparar um copo de água”. Uma sequência possível é: pegar um copo, abrir a torneira, colocar água no copo e fechar a torneira. Cada passo descreve uma ação observável. Se você escrever apenas “preparar água”, a intenção existe, mas as instruções ainda não são suficientes para outra pessoa repetir a tarefa.',
        'Agora faça um teste de mesa: leia os passos como se você nunca tivesse visto a tarefa. Você sabe o que pegar? Sabe onde a água entra? Sabe quando parar? Esse teste simples encontra detalhes faltantes antes que eles virem problemas no código.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Pensamento computacional é organizar o raciocínio: definir o objetivo, observar os dados, decompor a tarefa, ordenar as ações e testar a solução. A linguagem Python virá depois. Primeiro, treine a capacidade de tornar uma ideia confusa em uma sequência que outra pessoa consiga entender.'
      ] }
    ]
  },
  {
    title: 'Variáveis: como um programa lembra informações',
    sections: [
      { heading: 'Uma etiqueta para cada ideia', paragraphs: [
        'Um programa precisa trabalhar com informações que mudam. A idade de uma pessoa, o nome de um aluno, a quantidade de pontos e o total de uma compra são exemplos de dados. Se tratarmos cada valor como um número solto, fica difícil lembrar o que ele significa. A variável resolve isso dando um nome ao valor.',
        'Pense em uma caixa com uma etiqueta. A etiqueta diz “pontos” e dentro dela está o valor 10. Quando o programa precisa mostrar a pontuação, ele procura a caixa pelo nome. Quando a pessoa ganha mais pontos, o conteúdo pode ser atualizado, mas a etiqueta continua representando a mesma ideia.'
      ] },
      { heading: 'Guardar é diferente de usar', paragraphs: [
        'Em um algoritmo, existem pelo menos duas ações diferentes: guardar uma informação e usar uma informação. Primeiro você pode guardar que pontos vale 10. Depois pode mostrar pontos, comparar pontos com outra quantidade ou somar novos pontos. Separar essas ações deixa o caminho do dado visível.',
        'Os nomes importam. “idade” explica muito mais do que “x” quando alguém lê o algoritmo. Bons nomes diminuem a necessidade de comentários e ajudam você mesmo a entender o programa alguns dias depois.'
      ] },
      { heading: 'O valor pode mudar', paragraphs: [
        'Imagine um jogo. No início, pontos vale zero. Depois de uma resposta correta, pontos passa a valer 10. A variável não é o valor fixo zero; ela é o nome usado para acompanhar a informação atual. Essa diferença será importante quando os programas começarem a repetir ações e tomar decisões.',
        'Também é importante reconhecer o que o valor representa. Um texto como “Ana” e um número como 18 são informações diferentes, mesmo que ambos possam ser guardados em variáveis. No desktop, você verá como Python representa esses tipos com mais detalhes.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Sempre que um problema disser que o programa precisa lembrar, contar, comparar ou reutilizar algo, procure uma variável. Escolha um nome claro, guarde o valor, use-o na etapa certa e pense se ele poderá ser atualizado durante a solução.'
      ] }
    ]
  },
  {
    title: 'Condições: ensinando o programa a decidir',
    sections: [
      { heading: 'Programas precisam reagir', paragraphs: [
        'Um programa útil não repete sempre a mesma resposta. Ele observa informações e decide o que fazer. Um caixa eletrônico verifica se a senha está correta; um jogo verifica se o jogador venceu; um formulário verifica se um campo foi preenchido. Em todos esses casos existe uma pergunta que separa caminhos.',
        'Uma condição é justamente essa pergunta organizada. Ela deve poder receber uma resposta, normalmente verdadeira ou falsa. A partir da resposta, o algoritmo executa um conjunto de passos ou outro.'
      ] },
      { heading: 'A pergunta precisa ser objetiva', paragraphs: [
        '“A pessoa pode entrar?” ainda é uma pergunta incompleta se não dissermos como descobrir a resposta. “A idade é maior ou igual a 18?” já aponta para um dado e para uma comparação. Para criar uma condição, identifique a informação, o limite ou regra e o significado de cada resultado.',
        'Depois planeje o caminho verdadeiro e, quando necessário, o caminho alternativo. Se idade for 20, a pessoa pode entrar. Se idade for 15, o algoritmo precisa ter outra orientação. Pensar nos dois casos evita soluções que só funcionam quando tudo dá certo.'
      ] },
      { heading: 'Exemplo comentado', paragraphs: [
        'Considere a regra: “se a nota for maior ou igual a 6, mostrar aprovado; caso contrário, mostrar recuperação”. Primeiro identificamos o dado nota. Depois definimos o limite 6. Por fim, descrevemos duas saídas. A igualdade faz parte da regra: uma nota exatamente 6 também deve resultar em aprovado.',
        'Teste valores diferentes: 8, 6, 5.9 e 0. Testar o limite é especialmente importante porque é comum escrever uma comparação que exclui justamente o valor permitido.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Uma decisão completa tem uma pergunta clara, um caminho para cada resposta importante e testes com exemplos. Mais tarde, Python escreverá isso com if e else, mas a parte mais importante — saber quais caminhos existem — é lógica.'
      ] }
    ]
  },
  {
    title: 'Repetições: encontrando padrões que se repetem',
    sections: [
      { heading: 'Não copie o que pode ser descrito', paragraphs: [
        'Imagine que você precisa mostrar a palavra “olá” cem vezes. Copiar a mesma instrução cem vezes torna o algoritmo enorme e difícil de corrigir. Se a mensagem mudar, você terá de procurar todas as cópias. A repetição permite escrever a ação uma vez e explicar quantas execuções devem acontecer.',
        'O segredo é encontrar o padrão. A ação é mostrar “olá”; o que muda é o número de vezes que ela será realizada. Um loop é a estrutura que volta para uma etapa anterior, executa o bloco novamente e para quando sua regra de continuidade deixa de ser verdadeira.'
      ] },
      { heading: 'Toda repetição precisa de uma saída', paragraphs: [
        'Antes de criar um loop, responda três perguntas: qual ação se repete? quantas vezes ou até quando? o que muda a cada passagem? Se você não consegue responder à terceira pergunta, talvez a repetição não tenha como chegar ao fim.',
        'Uma repetição pode ter uma quantidade conhecida, como três vezes, ou uma condição, como continuar enquanto ainda houver itens. Em ambos os casos, o aluno precisa conseguir imaginar a primeira e a última execução.'
      ] },
      { heading: 'Exemplo comentado', paragraphs: [
        'Para mostrar os números de 1 a 3, o algoritmo pode dizer: repetir para cada número da sequência 1, 2 e 3; mostrar o número. A ação mostrar aparece uma vez, mas é executada em três passagens. A cada passagem, existe um valor diferente para trabalhar.',
        'Também devemos pensar no limite. Se a tarefa fosse mostrar até 10, o 10 está incluído? Se fosse repetir enquanto uma senha estiver errada, o que acontece quando ela ficar correta? Perguntas sobre limites impedem repetições com uma execução a mais, a menos ou sem fim.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Use repetição quando existe uma ação ou padrão que volta. Defina a ação, a regra de continuidade, o que muda e o momento de parar. No Python, você conhecerá for e while; a escolha depende do tipo de repetição que você planejou.'
      ] }
    ]
  },
  {
    title: 'Funções: criando ferramentas para organizar o programa',
    sections: [
      { heading: 'Uma tarefa pode ganhar um nome', paragraphs: [
        'Em um programa grande, muitas instruções fazem parte de tarefas que se repetem. Mostrar um menu, calcular um total e validar uma resposta são comportamentos diferentes. Se todos os passos ficarem misturados, cada mudança exigirá procurar em um bloco enorme.',
        'Uma função reúne as instruções de uma responsabilidade e dá um nome a elas. O nome vira uma ferramenta. Quando o programa precisar daquela tarefa, ele chama a função sem repetir todos os detalhes.'
      ] },
      { heading: 'Entrada, trabalho e resultado', paragraphs: [
        'Uma boa função pode ser explicada em uma frase. Ela pode receber dados, fazer um trabalho e devolver um resultado. Por exemplo: “calcular_media recebe duas notas, soma os valores e devolve a média”. Essa frase já mostra o que entra, o que acontece e o que sai.',
        'Nem toda função precisa devolver um valor. Uma função pode apenas mostrar uma mensagem ou organizar uma tela. O importante é que sua responsabilidade seja clara e que quem a chama saiba o que esperar.'
      ] },
      { heading: 'Definir não é executar', paragraphs: [
        'Quando você define uma função, está ensinando ao programa como a ferramenta funciona. Isso não significa que os passos serão executados imediatamente. Depois da definição, é necessário chamar a função. Essa diferença explica por que um programa pode ter uma função correta e ainda assim não mostrar resultado.',
        'Evite colocar tarefas demais na mesma função. Uma função que lê dados, calcula, imprime, salva arquivo e decide tudo ao mesmo tempo fica difícil de testar. Partes menores podem ser combinadas de maneira mais previsível.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Use funções para nomear responsabilidades, reduzir repetição e tornar o programa mais fácil de entender. No Python, def cria a ferramenta, parâmetros representam entradas e return pode entregar um resultado.'
      ] }
    ]
  },
  {
    title: 'Entrada e saída: acompanhando o caminho dos dados',
    sections: [
      { heading: 'Todo programa recebe e entrega alguma coisa', paragraphs: [
        'Um programa não vive isolado. Ele recebe uma informação de uma pessoa, de um arquivo, de outro sistema ou de um valor já disponível. Depois transforma essa informação e produz uma resposta. Esse caminho pode ser resumido em entrada, transformação e saída.',
        'Quando você identifica essas três partes, um pedido genérico fica mais concreto. Em vez de “faça um programa de saudação”, você pode dizer: receber um nome, montar uma mensagem com esse nome e mostrar a mensagem final.'
      ] },
      { heading: 'Separar as etapas evita confusão', paragraphs: [
        'Misturar tudo em uma única frase torna difícil descobrir onde está o erro. Se a saída estiver errada, foi a entrada que veio errada? A transformação usou a regra correta? A mensagem foi montada mas não foi mostrada? Separar as etapas cria pontos de verificação.',
        'Também pense no formato dos dados. Uma pessoa pode digitar 18, mas o programa precisa entender se isso será usado como texto, número ou outra informação. A conversão é parte da transformação e deve aparecer no plano.'
      ] },
      { heading: 'Exemplo comentado', paragraphs: [
        'Para calcular o dobro de um número, a entrada é receber o número. A transformação é multiplicá-lo por 2. A saída é mostrar o resultado. Se o número recebido for 7, a transformação produz 14. Essa descrição já permite testar a solução antes de escolher qualquer comando.',
        'Teste também valores diferentes, como 0, um número negativo e um número decimal. Assim você verifica se a regra representa o objetivo, e não apenas o primeiro exemplo que imaginou.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Desenhe o fluxo antes de escrever: o que chega, o que muda e o que sai. No programa desktop, input() e print() serão ferramentas para esse fluxo, mas a organização da ideia vem primeiro.'
      ] }
    ]
  },
  {
    title: 'Decomposição: dividindo um problema sem perder o objetivo',
    sections: [
      { heading: 'Problemas grandes escondem vários problemas menores', paragraphs: [
        '“Criar um jogo” ou “fazer uma calculadora” parece uma única tarefa, mas cada pedido contém muitas partes. Há dados para receber, regras para aplicar, decisões para tomar e resultados para mostrar. Tentar resolver tudo ao mesmo tempo sobrecarrega a memória e aumenta a chance de esquecer algo.',
        'Decompor significa encontrar essas partes. Você não está abandonando o problema original; está criando um mapa que permite trabalhar em uma parte de cada vez e depois combinar os resultados.'
      ] },
      { heading: 'A divisão precisa fazer sentido', paragraphs: [
        'Uma boa subtarefa tem um objetivo que pode ser explicado. “Preparar os ingredientes”, “montar o sanduíche” e “servir o sanduíche” são partes compreensíveis. Depois, pergunte o que cada parte recebe e entrega. A saída de uma pode ser a entrada da próxima.',
        'Dividir demais também pode atrapalhar. Se cada linha virar uma “função” sem relação visível com o objetivo, o mapa fica fragmentado. Comece pelas grandes responsabilidades e só aprofunde a parte que ainda está confusa.'
      ] },
      { heading: 'Exemplo comentado', paragraphs: [
        'Para uma calculadora simples, podemos separar: mostrar o menu, receber os números, escolher a operação, calcular o resultado e apresentar a resposta. Cada parte pode ser pensada e testada isoladamente. Se o cálculo estiver certo, mas a resposta não aparecer, sabemos que a investigação pode se concentrar na etapa de saída.',
        'Depois de dividir, volte ao objetivo final. Todas as subtarefas precisam se conectar em uma sequência ou fluxo. A decomposição é útil quando reduz a confusão sem esconder como as partes trabalham juntas.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Quando não souber por onde começar, escreva o objetivo e liste as responsabilidades principais. Depois escolha uma parte pequena para resolver. Esse hábito prepara o caminho para funções, arquivos e projetos maiores em Python.'
      ] }
    ]
  },
  {
    title: 'Depuração: aprendendo com o que deu errado',
    sections: [
      { heading: 'Errar não significa que você não sabe programar', paragraphs: [
        'Todo programa pode apresentar um resultado diferente do esperado. Às vezes há uma palavra escrita de forma incorreta; às vezes o programa quebra durante a execução; às vezes ele roda, mas resolve apenas um caso e falha nos outros. Esses problemas são chamados de erros ou bugs.',
        'Depurar é investigar a diferença entre o comportamento real e o comportamento esperado. Não é apagar tudo nem fazer tentativas aleatórias. É observar, formular uma hipótese, fazer uma mudança pequena e testar novamente.'
      ] },
      { heading: 'Comece reproduzindo o problema', paragraphs: [
        'Antes de mudar o código, use os mesmos dados que produziram o problema. Escreva o que você esperava e o que realmente aconteceu. Essa comparação transforma uma sensação de “não funcionou” em uma pergunta precisa.',
        'Em seguida, encontre o ponto mais cedo onde os caminhos ficam diferentes. Se o resultado final está errado, descubra se a entrada foi recebida corretamente, se a transformação produziu o valor certo e se a saída mostrou esse valor.'
      ] },
      { heading: 'Teste mais do que o caso feliz', paragraphs: [
        'Se um algoritmo escolhe o maior entre dois números, testar apenas 10 e 5 não basta. Teste 5 e 10, valores iguais, zero e números negativos. Cada novo caso pergunta se a lógica realmente cobre o objetivo.',
        'Mude uma coisa por vez. Se você alterar a condição, o nome de uma variável e a mensagem ao mesmo tempo, talvez o resultado mude, mas você não saberá qual alteração resolveu o problema.'
      ] },
      { heading: 'O que levar desta aula', paragraphs: [
        'Depurar é uma habilidade central, não uma etapa vergonhosa. Leia pistas, reduza o problema, teste hipóteses e confirme a correção com mais de um exemplo. No desktop, as mensagens do Python serão parte desse processo.'
      ] }
    ]
  }
];

const longReadings = [
  {
    title: 'Aula completa: como transformar um problema em algoritmo',
    sections: [
      { heading: 'Comece pelo problema, não pela ferramenta', paragraphs: [
        `Muitas pessoas abrem o editor e tentam escrever alguma coisa imediatamente. Isso parece produtivo, mas costuma criar confusão: ainda não sabemos exatamente o que o programa precisa fazer, quais informações estarão disponíveis ou como reconhecer uma resposta correta. Um programador começa de outro lugar. Primeiro ele descreve o problema com palavras simples e só depois decide como representar a solução.`,
        `Imagine que alguém peça um programa para organizar uma festa. Essa frase é grande demais para virar uma instrução. Precisamos perguntar: quais convidados serão considerados? Existe um limite de pessoas? O programa precisa apenas contar, separar por grupos ou também enviar convites? Fazer perguntas não é enrolar; é descobrir o objetivo real.`,
        `Um algoritmo nasce quando conseguimos dizer qual é a entrada, quais passos transformam essa entrada e qual saída esperamos. Mesmo antes de existir código, já podemos verificar se a ideia faz sentido.`
      ] },
      { heading: 'O computador não completa o que ficou implícito', paragraphs: [
        `Uma pessoa costuma preencher lacunas usando experiência. Se você disser “prepare um café”, ela sabe que provavelmente precisa pegar uma xícara, colocar café e adicionar água. Um computador não possui essa experiência. Se um passo importante não estiver representado, ele não tem como inventá-lo.`,
        `Por isso, a clareza não significa escrever cada movimento minúsculo. Significa escrever cada decisão que muda o resultado. “Pegue os ingredientes” pode ser suficiente em uma aula; em outro problema, será necessário dizer quais ingredientes e como confirmar que estão disponíveis. O nível de detalhe depende do objetivo e de quem vai seguir a solução.`,
        `Uma boa pergunta para cada passo é: outra pessoa conseguiria executar isso sem me perguntar o que eu quis dizer? Se a resposta for não, transforme a frase vaga em uma ação observável.`
      ] },
      { heading: 'Exemplo guiado: preparar uma resposta', paragraphs: [
        `Vamos planejar uma solução para “descobrir se uma pessoa pode entrar em uma atividade”. Primeiro, o objetivo é decidir entre permitir e não permitir. A entrada é a idade da pessoa e talvez a autorização responsável. A regra precisa ser escrita antes dos passos: pessoas com 18 anos ou mais podem entrar; menores precisam de autorização.`,
        `Agora escrevemos a sequência: receber a idade, verificar se ela é maior ou igual a 18, se for mostrar “entrada permitida”, caso contrário verificar a autorização e escolher o segundo resultado. Perceba que a condição apareceu porque o problema tinha caminhos diferentes. A estrutura não veio da linguagem; veio da situação.`,
        `Para testar, use exemplos: idade 20, idade 18, idade 15 com autorização e idade 15 sem autorização. Se um desses casos não tiver uma resposta, o algoritmo ainda está incompleto.`
      ] },
      { heading: 'Como revisar uma solução', paragraphs: [
        `Uma revisão de algoritmo pode seguir quatro perguntas. O objetivo está escrito? As informações necessárias entram no momento certo? Os passos estão em uma ordem possível? Existe uma resposta para cada caso relevante? Essas perguntas são uma forma simples de depuração antes mesmo de existir código.`,
        `Não procure a solução perfeita na primeira tentativa. Escreva uma versão simples, faça um teste de mesa e anote onde você precisou imaginar alguma coisa. Depois melhore apenas esse trecho. Programar é um ciclo de explicar, testar, perceber e ajustar.`,
        `Ao terminar esta aula, você deve conseguir pegar uma tarefa cotidiana e transformá-la em um conjunto de ações que outra pessoa consegue seguir. Essa é a habilidade que sustentará todos os módulos seguintes.`
      ] }
    ]
  },
  {
    title: 'Aula completa: variáveis, valores e o primeiro programa',
    sections: [
      { heading: 'Por que um programa precisa guardar valores', paragraphs: [
        `Um programa trabalha com dados que chegam, mudam e são usados em momentos diferentes. Pense em um jogo: a pontuação começa em zero, aumenta depois de uma resposta correta e precisa ser mostrada no final. Se o programa não tiver um lugar para guardar essa pontuação, ele não conseguirá lembrar o que aconteceu.`,
        `É aí que aparece a variável. Ela é um nome associado a um valor. Em vez de falar apenas “10”, podemos dizer “pontos vale 10”. O nome explica o significado e permite usar o mesmo dado em outras etapas. A variável não é somente a caixa; é a ideia de acompanhar aquele valor enquanto o programa executa.`,
        `No pseudocódigo, podemos representar isso assim: <code>GUARDAR pontos = 10</code>. Depois podemos escrever <code>MOSTRAR pontos</code>. Primeiro guardamos; depois consultamos. Essa separação é uma das bases de qualquer programa.`
      ] },
      { heading: 'O valor de uma variável pode mudar', paragraphs: [
        `Observe a sequência: pontos começa com 10, recebe mais 5 e passa a valer 15. O nome continua sendo pontos, mas o valor atual mudou. É por isso que chamamos de variável: ela representa uma informação cujo valor pode variar durante a execução.`,
        `Quando lemos uma instrução como <code>pontos = pontos + 5</code>, não estamos dizendo que uma igualdade matemática impossível deve ser verdadeira. Estamos descrevendo uma ordem: leia o valor antigo de pontos, some 5 e guarde o novo resultado no mesmo nome. O lado direito é calculado primeiro; depois a variável é atualizada.`,
        `Faça o teste no papel. Se pontos começa em 10, após a primeira atualização fica 15; depois de repetir a mesma instrução fica 20. Acompanhar uma tabela com “instrução” e “valor atual” ajuda muito quando o programa começa a ficar maior.`
      ] },
      { heading: 'Números, textos e nomes que explicam', paragraphs: [
        `Uma variável pode guardar tipos diferentes de informação. Um número pode representar idade ou quantidade. Um texto pode representar nome ou mensagem. O tipo faz diferença porque somar quantidades não é a mesma coisa que juntar palavras. Antes de operar, pergunte que tipo de dado está guardado.`,
        `Os nomes também fazem parte da solução. <code>idade</code>, <code>total_compra</code> e <code>nome_aluno</code> comunicam intenção. Um nome como <code>x</code> pode ser adequado em um cálculo curto, mas se tudo se chamar x, você terá de lembrar o significado de cada linha. Um programa é lido por pessoas, não apenas executado por máquinas.`,
        `Evite nomes que escondam o conteúdo. Se uma variável guarda o número de tentativas, chame-a de tentativas, não de coisa. A clareza do nome reduz comentários desnecessários.`
      ] },
      { heading: 'Do comando isolado ao primeiro programa', paragraphs: [
        `Também existe uma diferença entre experimentar uma instrução e criar um programa. Em uma experiência, você escreve uma linha, observa o resultado e tenta outra. Em um programa, você reúne várias instruções em uma sequência que pode ser salva e executada novamente. O arquivo preserva sua solução e permite corrigir, melhorar e repetir o teste.`,
        `Considere um pequeno somador: guardar a em 10, guardar b em 20, calcular soma como a mais b e mostrar a mensagem junto com o resultado. Se a mensagem estiver entre aspas, ela é um texto literal; se o nome da variável estiver fora das aspas, o programa consulta seu valor. Essa diferença é uma fonte comum de erro e merece ser testada com calma.`,
        `No PyTrilha Web, você treina essa ideia com pseudocódigo. No programa desktop, verá a mesma sequência em Python, poderá salvar o arquivo e executá-lo na sua máquina. O conceito é o mesmo: nomear dados, atualizar valores e produzir uma saída.`
      ] }
    ]
  },
  {
    title: 'Aula completa: condições, comparações e caminhos',
    sections: [
      { heading: 'Uma decisão começa com uma pergunta', paragraphs: [
        `Programas precisam se comportar de forma diferente quando os dados mudam. Um sistema pode liberar uma entrada, recusar uma senha, aplicar um desconto ou mostrar uma mensagem. Em todos esses casos existe uma pergunta que precisa ser respondida antes da próxima ação.`,
        `Uma condição transforma essa pergunta em uma regra. “A nota é maior ou igual a 6?” é uma pergunta verificável. “A pessoa merece passar?” é uma decisão humana que ainda precisa de critérios. Antes de escrever SE, descubra quais dados e qual comparação representam a regra.`,
        `Uma condição bem escrita também explica o resultado. Se a resposta for sim, o que acontece? Se for não, o que acontece? Muitas soluções iniciantes descrevem apenas o caminho desejado e esquecem que o programa também precisa reagir ao outro caso.`
      ] },
      { heading: 'Comparar exige atenção aos limites', paragraphs: [
        `As palavras maior, menor, pelo menos e no máximo têm significados diferentes. “Maior que 18” não inclui 18; “maior ou igual a 18” inclui. Um único símbolo pode mudar o resultado para uma pessoa que está exatamente no limite.`,
        `Para revisar, teste três valores: um abaixo do limite, o próprio limite e um acima. Se a regra for idade maior ou igual a 18, teste 17, 18 e 19. Esse pequeno conjunto revela rapidamente se você entendeu a comparação.`,
        `Também verifique se você está comparando a informação correta. Não adianta testar pontos quando a regra depende de idade. O nome da variável ajuda a manter a decisão conectada ao problema.`
      ] },
      { heading: 'Exemplo guiado: aprovação', paragraphs: [
        `O problema é: receber uma nota e informar se o aluno foi aprovado. O objetivo é produzir uma mensagem. A entrada é a nota. A regra diz que notas maiores ou iguais a 6 aprovam. A saída precisa ter pelo menos dois caminhos: aprovado e não aprovado.`,
        `O pseudocódigo fica assim: <code>SE nota >= 6 ENTÃO MOSTRAR aprovado; SENÃO MOSTRAR não aprovado</code>. A palavra SENÃO não é um enfeite: ela representa o conjunto de valores que não satisfaz a primeira pergunta.`,
        `Agora teste 8, 6, 5.9 e 0. Depois pergunte o que acontece se a nota não for válida, como 12 ou um texto. Esse último caso mostra que um programa real pode precisar de uma segunda decisão para validar a entrada.`
      ] },
      { heading: 'Condições podem ser combinadas', paragraphs: [
        `Algumas regras têm mais de uma parte. Uma pessoa pode entrar se tiver idade suficiente e autorização; um desconto pode depender de ser estudante ou de comprar acima de certo valor. Primeiro escreva cada pergunta separadamente. Só depois combine-as.`,
        `Não tente resolver uma regra complexa em uma frase enorme. Divida a decisão, dê nomes às partes e teste cada caminho. No Python, você aprenderá operadores booleanos; aqui, o mais importante é perceber que cada operador representa uma relação lógica.`
      ] }
    ]
  },
  {
    title: 'Aula completa: repetições, contadores e parada',
    sections: [
      { heading: 'Reconheça quando uma ação volta', paragraphs: [
        `Se um problema pede a mesma ação várias vezes, copiar a instrução não é uma boa solução. Além de aumentar o texto, a cópia pode criar pequenas diferenças entre linhas que deveriam ser iguais. A repetição permite dizer “faça esta ação novamente” de maneira organizada.`,
        `Procure frases como “para cada”, “enquanto”, “até que” e “três vezes”. Elas indicam que existe um padrão. O padrão tem uma ação, uma informação que pode mudar e uma condição ou quantidade que controla a continuidade.`,
        `Antes de pensar na palavra for ou while, conte no papel. Qual é a primeira execução? Qual é a segunda? Qual é a última? Se você não consegue responder, ainda falta entender a repetição.`
      ] },
      { heading: 'O contador acompanha o trabalho', paragraphs: [
        `Um contador é uma variável que ajuda a saber em qual passagem estamos. Ele pode começar em zero ou em um, aumentar a cada repetição e ser usado para decidir quando parar. O início escolhido depende do problema, por isso não existe um número sempre correto.`,
        `Um erro muito comum é o limite. “Mostrar números de 1 até 5” significa mostrar 1, 2, 3, 4 e 5. “Repetir cinco vezes” significa executar a ação cinco vezes, mesmo que os valores internos comecem em zero. Separe quantidade de valores para não confundir as duas ideias.`,
        `Outra pergunta importante é o que muda. Se a condição depende de uma senha ficar correta, a tentativa precisa ser atualizada. Se nada muda, o loop pode nunca terminar.`
      ] },
      { heading: 'Exemplo guiado: somar três valores', paragraphs: [
        `Para somar três valores recebidos, podemos começar com total igual a zero. A cada passagem, recebemos ou escolhemos um valor e atualizamos total somando esse valor. Ao terminar as três passagens, mostramos total.`,
        `Faça uma tabela: passagem 1 recebe 4 e total vira 4; passagem 2 recebe 7 e total vira 11; passagem 3 recebe 2 e total vira 13. A tabela mostra exatamente o papel da variável que acumula o resultado.`,
        `Se você mostrar total dentro do loop, verá resultados parciais. Se mostrar depois, verá apenas o resultado final. A posição de uma instrução em relação ao bloco repetido muda o significado da solução.`
      ] },
      { heading: 'Como evitar repetição sem fim', paragraphs: [
        `Toda repetição precisa de uma situação de parada. Teste o caso em que a quantidade é zero, o caso em que existe apenas um item e o caso normal. Em repetições condicionais, confirme que a condição eventualmente muda.`,
        `Quando algo dá errado, não altere números aleatoriamente. Escreva o valor do contador em cada passagem e descubra onde ele deixou de avançar. Essa é uma aplicação prática de depuração.`
      ] }
    ]
  },
  {
    title: 'Aula completa: funções, parâmetros e resultados',
    sections: [
      { heading: 'Uma função é uma ferramenta com responsabilidade', paragraphs: [
        `Um programa começa pequeno e pode crescer rapidamente. Quando todas as instruções ficam em um único bloco, fica difícil saber onde começa o cálculo, onde a entrada é lida e onde a resposta é mostrada. Funções criam limites com nomes.`,
        `Uma função deve realizar uma tarefa que conseguimos descrever em uma frase. “Calcular o total”, “validar a senha” e “mostrar o menu” são responsabilidades diferentes. Separá-las permite testar uma parte sem precisar executar o programa inteiro.`,
        `O nome da função funciona como uma promessa. Ao chamar calcular_total, esperamos que ela calcule um total, não que também altere a tela e peça uma senha escondida.`
      ] },
      { heading: 'Parâmetros são as entradas da ferramenta', paragraphs: [
        `Uma ferramenta que sempre usa os mesmos valores é pouco flexível. Parâmetros permitem entregar dados diferentes a cada chamada. A função calcular_area pode receber largura e altura; a mesma ferramenta funciona para vários retângulos.`,
        `Explique o contrato da função: o que ela recebe, o que faz e o que devolve. Se uma função recebe uma idade, não deveria esperar uma lista sem deixar isso claro. Quanto mais explícito o contrato, mais fácil encontrar o erro.`,
        `Também não confunda parâmetro com variável interna. O parâmetro chega de fora; uma variável interna pode existir apenas durante o trabalho da função.`
      ] },
      { heading: 'Mostrar um resultado é diferente de devolver', paragraphs: [
        `Imagine uma função que calcula uma média. Ela pode mostrar a média diretamente ou devolver o valor para outra parte usar. Mostrar encerra a comunicação na tela; devolver mantém o valor disponível para comparação, armazenamento ou novo cálculo.`,
        `No pseudocódigo, podemos escrever CALCULAR média e depois DEVOLVER média. Quem chama a função decide se vai mostrar, guardar ou comparar o resultado. Essa separação deixa as funções mais reutilizáveis.`,
        `No desktop, essa diferença aparecerá claramente entre print e return. Não é preciso decorar agora; apenas observe que “apresentar” e “entregar para outra instrução” são intenções distintas.`
      ] },
      { heading: 'Definir, chamar e testar', paragraphs: [
        `Definir uma função é criar a ferramenta. Chamar é pedir que ela trabalhe. Uma definição correta pode parecer não fazer nada se nunca for chamada. Depois de chamar, teste valores normais, valores-limite e entradas inválidas quando elas forem possíveis.`,
        `Uma função pequena também facilita a depuração. Se o total está errado, você pode testar apenas o cálculo. Se a tela está errada, pode investigar a função que apresenta o resultado. Organização não elimina erros, mas torna os erros menores.`
      ] }
    ]
  },
  {
    title: 'Aula completa: entrada, transformação e saída',
    sections: [
      { heading: 'O caminho completo de uma informação', paragraphs: [
        `Uma solução pode ser entendida como um pequeno ciclo. Primeiro alguma informação entra. Depois o programa transforma essa informação conforme uma regra. Por fim, uma saída mostra ou entrega o resultado. Esse modelo é simples, mas ajuda a encontrar etapas esquecidas.`,
        `Considere um programa que calcula o dobro. O número entra, é multiplicado por 2 e o resultado sai. Se você apenas receber e mostrar o número, faltou a transformação. Se calcular mas não mostrar, faltou a saída.`,
        `Escrever o caminho em três verbos — RECEBER, TRANSFORMAR, MOSTRAR — é uma maneira excelente de planejar antes de escrever comandos.`
      ] },
      { heading: 'A entrada pode ser surpreendente', paragraphs: [
        `Quando uma pessoa digita, ela pode escrever vazio, usar letras onde esperávamos números ou colocar espaços desnecessários. Um algoritmo precisa pensar no que fazer com entradas que não são perfeitas. Essa preocupação não deve assustar; ela apenas faz parte de conhecer o problema.`,
        `Antes de transformar, identifique o formato do dado. “18” escrito em uma tela pode chegar como texto, enquanto uma comparação de idade precisa de um número. No Python, a conversão será um passo explícito; no site, você pode representá-la como CONVERTER idade PARA NÚMERO.`,
        `Validar significa perguntar se a entrada pode ser usada. Se não puder, a saída pode ser uma orientação para tentar novamente.`
      ] },
      { heading: 'Exemplo guiado: uma mensagem personalizada', paragraphs: [
        `O problema é criar uma saudação. A entrada é o nome. A transformação é juntar a palavra “Olá” com o nome recebido. A saída é mostrar a mensagem. O plano fica: RECEBER nome; MONTAR mensagem; MOSTRAR mensagem.`,
        `Se o nome for Marina, esperamos “Olá, Marina!”. Teste também um nome vazio. Talvez a solução precise pedir o nome novamente ou mostrar uma orientação. Esse tipo de caso revela que entrada e saída estão ligadas ao comportamento real de quem usa o programa.`,
        `Separar as etapas ajuda a escolher onde corrigir. Se o nome foi recebido certo mas a frase ficou errada, o problema está na transformação, não na entrada.`
      ] },
      { heading: 'Prepare-se para o Python', paragraphs: [
        `No programa desktop, input será a porta de entrada e print será uma forma de saída. Entre eles ficarão variáveis, cálculos e decisões. O objetivo desta aula é que você consiga desenhar esse caminho antes de lembrar a sintaxe.`,
        `Sempre que receber um exercício, sublinhe os dados de entrada, circule a transformação e destaque o resultado esperado. Essa leitura inicial evita começar pelo comando errado.`
      ] }
    ]
  },
  {
    title: 'Aula completa: decomposição e planejamento de soluções',
    sections: [
      { heading: 'Por que problemas grandes parecem impossíveis', paragraphs: [
        `Um problema grande reúne muitas decisões ao mesmo tempo. Fazer um jogo, organizar uma lista de alunos ou criar uma calculadora envolve entrada, regras, armazenamento, repetição e saída. Quando tentamos manter tudo na cabeça, partes importantes desaparecem.`,
        `Decomposição é uma estratégia para reduzir essa carga. Em vez de resolver o sistema inteiro, identificamos responsabilidades menores e damos um nome para cada uma. A solução continua sendo uma só, mas agora podemos observá-la por partes.`,
        `A pergunta inicial é: quais são as grandes etapas necessárias para entregar o resultado? Não comece com detalhes de cada linha. Primeiro desenhe o mapa.`
      ] },
      { heading: 'Como escolher boas partes', paragraphs: [
        `Uma parte boa tem uma entrada compreensível, uma tarefa definida e uma saída útil. “Ler os números”, “calcular o total” e “mostrar o resultado” são partes melhores do que “fazer tudo”. Cada uma pode ser explicada e testada separadamente.`,
        `Se uma parte ainda parece grande, decomponha novamente. “Calcular o total” pode envolver percorrer itens, multiplicar preço por quantidade e acumular valores. Só aprofunde quando a parte ainda estiver difícil de executar ou explicar.`,
        `Também observe a conexão: o resultado de ler os números precisa chegar ao cálculo; o resultado do cálculo precisa chegar à apresentação.`
      ] },
      { heading: 'Exemplo guiado: uma calculadora', paragraphs: [
        `Para uma calculadora simples, podemos planejar seis blocos: apresentar opções, receber a operação, receber os valores, executar a regra escolhida, preparar a resposta e mostrar o resultado. Esse mapa já revela que existe uma decisão no meio e possivelmente uma repetição se o usuário quiser calcular novamente.`,
        `Agora escolha uma parte, como somar dois números, e faça um teste isolado. Depois conecte essa parte ao menu. Resolver por camadas reduz o número de coisas que podem estar erradas ao mesmo tempo.`,
        `Se o cálculo estiver correto mas a operação escolhida não chegar nele, o problema está na conexão entre as partes. Decompor também ajuda a localizar onde investigar.`
      ] },
      { heading: 'Do mapa para funções e projetos', paragraphs: [
        `No Python, as partes podem virar funções e, quando o projeto crescer, arquivos diferentes. Não é obrigatório transformar cada frase em uma função. A divisão deve ajudar a leitura, o teste e a manutenção.`,
        `Um bom sinal é conseguir explicar o programa apontando para blocos: esta parte recebe, esta valida, esta calcula e esta mostra. Se ninguém sabe explicar a responsabilidade de um bloco, ele provavelmente precisa ser reorganizado.`
      ] }
    ]
  },
  {
    title: 'Aula completa: depuração, testes e confiança',
    sections: [
      { heading: 'O resultado errado é uma pista', paragraphs: [
        `Quando o programa não faz o que esperávamos, a primeira reação pode ser pensar que tudo está errado. Na prática, muitas vezes uma pequena decisão ficou incorreta ou um caso foi esquecido. Depurar é transformar o resultado inesperado em uma pista investigável.`,
        `Existem erros de escrita, que impedem o programa de ser entendido; erros de execução, que aparecem durante o funcionamento; e erros de lógica, quando o programa roda mas produz uma resposta incorreta. Cada tipo pede observação, não chute.`,
        `Antes de corrigir, diga qual era o resultado esperado e qual foi o resultado real. Sem essa comparação, você pode consertar a aparência sem resolver a causa.`
      ] },
      { heading: 'Reduza o problema', paragraphs: [
        `Reproduza o erro com o menor exemplo possível. Se um programa tem dez etapas, descubra em qual etapa o valor deixou de ser o esperado. Acompanhe as variáveis em uma tabela e registre o que acontece depois de cada instrução importante.`,
        `Faça uma hipótese específica: “a condição está excluindo o valor do limite” é melhor do que “o if está ruim”. Uma hipótese clara sugere um teste claro. Mude apenas uma coisa e execute novamente.`,
        `Se a mudança não resolver, isso também é informação. Você pode voltar atrás e formular uma hipótese melhor sem perder o controle da investigação.`
      ] },
      { heading: 'Teste caminhos diferentes', paragraphs: [
        `Um algoritmo que escolhe o maior entre dois valores precisa ser testado quando o primeiro é maior, quando o segundo é maior e quando são iguais. Um algoritmo que calcula média precisa considerar quantidade normal, quantidade mínima e valores fora do limite.`,
        `O caso feliz confirma que a solução funciona em uma situação esperada. Os casos de limite e de erro mostram se ela é completa. Testar não é desconfiar do seu trabalho; é descobrir onde sua explicação ainda precisa melhorar.`,
        `Anote os testes. Uma lista de exemplos torna possível verificar se uma alteração resolveu o problema sem quebrar algo que já funcionava.`
      ] },
      { heading: 'O que levar para o programa desktop', paragraphs: [
        `No Python, você verá mensagens de erro e poderá usar a saída do programa para observar valores. Leia a mensagem, encontre a linha indicada e compare o comportamento com o objetivo. Não ignore um erro porque ele parece assustador: ele é uma pista produzida pelo próprio programa.`,
        `A habilidade de depurar cresce com prática. Você não precisa acertar tudo na primeira tentativa; precisa aprender a investigar de forma cada vez mais organizada.`
      ] }
    ]
  },
  {
    title: 'Aula completa: problema, código e execução',
    sections: [
      { heading: 'A palavra programa esconde várias etapas', paragraphs: [
        `Quando alguém diz “faça um programa”, parece que basta abrir um editor e começar a digitar. Mas uma solução passa por etapas diferentes. Existe uma necessidade, uma ideia de solução, uma descrição organizada e uma tradução para uma linguagem. Separar essas etapas ajuda a aprender sem decorar comandos soltos.`,
        `Imagine um programa que calcula a média de duas notas. O problema é descobrir o resultado. O algoritmo precisa dizer que receberemos duas notas, somaremos os valores e dividiremos por dois. O código-fonte será a forma de escrever isso em Python. A execução será o momento em que o computador usa valores concretos e mostra a média.`
      ] },
      { heading: 'Entrada, processamento e saída', paragraphs: [
        `Uma forma simples de analisar qualquer programa é procurar três partes. A entrada é a informação que chega: uma nota digitada, um arquivo ou um valor já guardado. O processamento transforma essa informação: soma, compara, organiza ou repete. A saída é o resultado que permite verificar o que aconteceu.`,
        `Essa separação não exige Python. Você pode fazer uma tabela no papel. Para a média, a entrada são nota1 e nota2; o processamento é (nota1 + nota2) / 2; a saída é a média. Se uma dessas partes estiver indefinida, o código provavelmente ficará confuso.`
      ] },
      { heading: 'Código-fonte, arquivo e execução', paragraphs: [
        `O código-fonte é escrito por pessoas e segue as regras da linguagem. Quando você salva esse texto em um arquivo com extensão .py, ele pode ser executado novamente. No modo interativo, você testa uma instrução e observa o resultado imediatamente; no arquivo, você organiza uma solução que pode ser corrigida e compartilhada.`,
        `Mensagens de erro também fazem parte da execução. Elas podem apontar uma linha com sintaxe inválida ou revelar que a lógica produziu um resultado inesperado. Um erro não significa que você não serve para programar: significa que existe uma diferença entre o que foi escrito e o que o computador conseguiu fazer.`
      ] },
      { heading: 'O que guardar para o programa', paragraphs: [
        `Antes de aprender print, input ou qualquer outra função, guarde o fluxo: definir o objetivo, identificar entradas, planejar o processamento, indicar a saída e testar exemplos. A linguagem muda a escrita, mas essa forma de pensar continua útil em calculadoras, jogos, automações e sistemas grandes.`
      ] }
    ]
  },
  {
    title: 'Aula completa: operadores e perguntas precisas',
    sections: [
      { heading: 'Uma expressão é uma pequena pergunta ou transformação', paragraphs: [
        `Quando escrevemos total = preco * quantidade, estamos descrevendo uma transformação: dois valores entram e um total é produzido. Quando escrevemos total >= 100, o resultado deixa de ser uma quantidade e passa a ser uma resposta: verdadeiro ou falso. Entender essa diferença prepara o caminho para as condições.`,
        `O sinal de atribuição, representado no pseudocódigo por GUARDAR, coloca um resultado em um nome. Já uma comparação pergunta sobre uma relação. Se você confundir essas ações, pode guardar um valor quando queria verificar uma regra ou comparar quando queria atualizar uma variável.`
      ] },
      { heading: 'Matemática e limites', paragraphs: [
        `Adição, subtração, multiplicação e divisão aparecem em quase todos os programas. Também existem operações para divisão inteira, resto e potência. Mais importante do que decorar símbolos é testar valores conhecidos e conferir se o resultado responde ao problema.`,
        `Limites exigem atenção. “Maior que 6” não inclui 6; “maior ou igual a 6” inclui. Um teste com o valor exato do limite costuma revelar erros que não aparecem quando usamos apenas valores muito altos ou muito baixos.`
      ] },
      { heading: 'Combinando decisões', paragraphs: [
        `Algumas regras precisam de duas condições ao mesmo tempo, como ter idade suficiente e possuir autorização. Outras aceitam qualquer uma de duas situações, como ser estudante ou ter um cupom. Em lógica, podemos escrever E, OU e NÃO para deixar essa relação clara antes de escolher as palavras da linguagem.`,
        `Faça uma tabela simples para testar combinações. Liste os valores possíveis e escreva o resultado esperado. Isso impede que uma expressão pareça correta apenas porque foi testada em um único cenário.`
      ] },
      { heading: 'Ponte para Python', paragraphs: [
        `No Python, os operadores serão escritos com símbolos como +, -, *, /, ==, >= e palavras como and, or e not. A sintaxe será uma ferramenta para registrar um raciocínio que você já consegue explicar em português. `
      ] }
    ]
  },
  {
    title: 'Aula completa: fluxogramas e eficiência',
    sections: [
      { heading: 'Desenhar é tornar o caminho visível', paragraphs: [
        `Um fluxograma transforma a sequência em um mapa. O início mostra de onde partimos, entradas e saídas mostram a comunicação com o mundo, retângulos representam ações e losangos representam perguntas. As setas contam a história da execução.`,
        `Não existe valor em criar um desenho bonito que não possa ser seguido. Para revisar, escolha um caso concreto e percorra cada seta. Se você chegar a um caminho sem saída ou não souber qual seta seguir, o algoritmo ainda precisa de uma decisão mais clara.`
      ] },
      { heading: 'Casos normais e casos de limite', paragraphs: [
        `Uma solução deve ser observada em mais de um cenário. Para uma senha, teste a senha correta, uma senha errada e uma entrada vazia. Para uma média, teste notas comuns, notas iguais ao limite e valores inválidos. Cada exemplo funciona como uma pergunta ao algoritmo.`,
        `O teste de mesa consiste em acompanhar valores em uma tabela. Escreva a instrução, os valores atuais e o resultado esperado. Esse hábito será muito útil quando os programas Python tiverem várias variáveis e repetições.`
      ] },
      { heading: 'Quando uma solução pode melhorar', paragraphs: [
        `Eficiência não significa sempre escrever menos linhas. Uma solução eficiente evita trabalho repetido, encerra quando já sabe a resposta e organiza o problema para não recalcular a mesma coisa sem necessidade. Primeiro garanta a correção; depois compare alternativas.`,
        `Uma solução mais curta pode ser difícil de entender, e uma solução mais rápida pode exigir mais memória. No começo, prefira clareza e correção. Quando você souber medir o comportamento, poderá fazer escolhas melhores.`
      ] },
      { heading: 'Preparação para os projetos', paragraphs: [
        `Antes de iniciar uma calculadora, jogo ou sistema, desenhe o caminho principal, liste as entradas, descreva os resultados e pense nos casos de erro. O fluxograma é um rascunho que permite conversar sobre a solução antes de transformar cada bloco em Python.`
      ] }
    ]
  }
];

function exerciseCountForModule(index) { return modules[index]?.exercises.length || 0; }

function current() {
  const module = modules[state.module] || modules[0];
  const exercise = module.exercises[state.exercise] || module.exercises[0];
  return { module, exercise };
}

function save() {
  localStorage.setItem('py-module', state.module);
  localStorage.setItem('py-exercise', state.exercise);
  localStorage.setItem('py-hints', state.hints);
  localStorage.setItem('py-done', JSON.stringify(state.done));
}

function renderNav() {
  $('module-list').innerHTML = modules.map((module, index) => `
    <div class="module-item ${index === state.module ? 'active ' : ''}${state.done.includes(index) ? 'done' : ''}" data-module="${index}">
      <span class="module-num">${state.done.includes(index) ? '✓' : String(index + 1).padStart(2, '0')}</span>
      <div class="module-copy"><strong>${module.title}</strong><span>${module.meta}</span></div>
    </div>
  `).join('');

  document.querySelectorAll('.module-item').forEach(item => {
    item.onclick = () => {
      state.module = Number(item.dataset.module);
      state.exercise = 0;
      state.hints = 0;
      load();
    };
  });
}

function renderDetails(details) {
  $('details-intro').textContent = details.intro;
  $('detail-what-title').textContent = details.whatTitle;
  $('detail-what').textContent = details.what;
  $('detail-why').textContent = details.why;
  $('detail-steps-title').textContent = details.stepsTitle;
  $('detail-steps').innerHTML = details.steps.map(step => `<li>${step}</li>`).join('');
  $('detail-mistakes').innerHTML = details.mistakes.map(mistake => `<li>${mistake}</li>`).join('');
  $('detail-bridge-title').textContent = details.bridgeTitle;
  $('detail-python').textContent = details.python;
  $('detail-check').textContent = details.check;
}

function renderReading(reading) {
  $('reading-title').textContent = reading.title;
  $('reading-body').innerHTML = reading.sections.map(section => `
    <section class="reading-section">
      <h3>${section.heading}</h3>
      ${section.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
    </section>
  `).join('');
}

function renderCurriculum(module) {
  const units = [
    { kind: 'LEITURA', title: detailsTitle(module.details.whatTitle), text: 'O conceito em palavras simples', target: 'detail-what-title' },
    { kind: 'LEITURA', title: 'Por que isso importa?', text: 'A ideia por trás da técnica', target: 'detail-why' },
    { kind: 'EXEMPLO', title: module.details.stepsTitle, text: 'Um caminho passo a passo', target: 'detail-steps-title' },
    { kind: 'REVISÃO', title: 'Erros comuns e ponte para Python', text: 'Revise antes da prática', target: 'detail-mistakes' }
  ];
  const completed = state.done.includes(state.module) ? units.length : 0;
  $('module-progress-label').textContent = completed ? 'módulo concluído' : 'estudo em andamento';
  $('module-progress-bar').style.width = `${(completed / units.length) * 100}%`;
  $('module-stat-lessons').textContent = units.length;
  $('module-stat-practice').textContent = `${module.exercises.length} desafios`;
  $('module-stat-time').textContent = module.duration;
  $('curriculum-list').innerHTML = units.map((unit, index) => `
    <button class="curriculum-item ${completed > index ? 'completed' : ''}" data-target="${unit.target}">
      <span class="curriculum-number">${completed > index ? '✓' : String(index + 1).padStart(2, '0')}</span>
      <span class="curriculum-copy"><strong>${unit.title}</strong><small>${unit.kind} · ${unit.text}</small></span>
      <span class="curriculum-arrow">↓</span>
    </button>
  `).join('');
  document.querySelectorAll('.curriculum-item').forEach(item => {
    item.onclick = () => document.getElementById(item.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function detailsTitle(title) {
  return title.replace(/^Pensar como programador é /, '').replace(/^Uma variável /, 'A ideia: ');
}

function load() {
  const { module, exercise } = current();
  renderNav();
  $('module-overview-label').innerHTML = `MÓDULO ${String(state.module + 1).padStart(2, '0')} <span>•</span> trilha de lógica`;
  $('module-overview-title').textContent = module.title;
  $('module-overview-text').textContent = module.lead;
  renderCurriculum(module);
  $('breadcrumb-module').textContent = `${String(state.module + 1).padStart(2, '0')} · ${module.title}`;
  $('lesson-number').innerHTML = `AULA ${String(state.module + 1).padStart(2, '0')} <span>•</span> ${module.duration}`;
  $('lesson-title').textContent = module.lesson;
  $('lesson-lead').textContent = module.lead;
  $('concept-title').textContent = module.concept;
  $('concept-text').textContent = module.text;
  $('example-code').innerHTML = module.example;
  $('practice-goal').textContent = module.goal;
  $('exercise-count').textContent = `${String(state.exercise + 1).padStart(2, '0')}/${String(module.exercises.length).padStart(2, '0')}`;
  $('exercise-title').textContent = exercise.title;
  $('exercise-prompt').innerHTML = exercise.prompt;
  $('thinking-tip').textContent = exercise.tip;
  editor.value = exercise.starter || '';
  renderReading(longReadings[state.module] || longReadings[0]);
  renderDetails(module.details);
  resetFeedback();
  save();
}

function resetFeedback() {
  const card = $('feedback-card');
  card.className = 'feedback-card';
  $('feedback-icon').textContent = 'i';
  $('feedback-title').textContent = 'Pronto para testar?';
  $('feedback-subtitle').textContent = 'Escreva sua resposta e execute quando quiser.';
  $('feedback-body').innerHTML = 'Você verá aqui o resultado da execução, o tipo de erro e uma orientação para melhorar.';
  $('hint-count').textContent = '0/3';
  $('next-btn').disabled = true;
}

function run() {
  const { exercise } = current();
  const result = exercise.check(editor.value);
  const card = $('feedback-card');
  card.className = `feedback-card ${result.type}`;
  $('feedback-icon').textContent = result.type === 'success' ? '✓' : '!';
  $('feedback-title').textContent = result.title;
  $('feedback-subtitle').textContent = result.sub;
  $('feedback-body').innerHTML = result.body;
  $('next-btn').disabled = result.type !== 'success';

  if (result.type === 'success') {
    if (state.exercise === exerciseCountForModule(state.module) - 1) {
      result.body += `<br><br><strong>${current().module.assessment.title}</strong><br>${current().module.assessment.instruction}<br><br>Casos: ${current().module.assessment.cases.join(' · ')}`;
      $('feedback-body').innerHTML = result.body;
    }
    if (state.exercise === exerciseCountForModule(state.module) - 1) {
      if (!state.done.includes(state.module)) state.done.push(state.module);
      toast('Módulo concluído — progresso salvo');
    } else {
      toast('Desafio concluído — progresso salvo');
    }
  }

  save();
  renderNav();
}

function hint() {
  const { exercise } = current();
  if (state.hints >= 3) {
    toast('Você já desbloqueou todas as dicas deste exercício');
    return;
  }

  state.hints += 1;
  const card = $('feedback-card');
  card.className = 'feedback-card hint';
  $('feedback-icon').textContent = '?';
  $('feedback-title').textContent = `Dica ${state.hints} de 3`;
  $('feedback-subtitle').textContent = 'Use a pista, mas tente terminar sozinho.';
  $('feedback-body').innerHTML = `<strong style="color:#f2c94c">${exercise.hints[state.hints - 1]}</strong>`;
  $('hint-count').textContent = `${state.hints}/3`;
  save();
}

function next() {
  const module = modules[state.module];
  if (state.exercise < module.exercises.length - 1) {
    state.exercise += 1;
  } else {
    state.exercise = 0;
    state.module = (state.module + 1) % modules.length;
  }
  load();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toast(message) {
  const toastElement = $('toast');
  toastElement.textContent = message;
  toastElement.classList.add('show');
  setTimeout(() => toastElement.classList.remove('show'), 2400);
}

$('run-btn').onclick = run;
$('hint-btn').onclick = hint;
$('next-btn').onclick = next;
$('reset-btn').onclick = () => {
  editor.value = current().exercise.starter || '';
  resetFeedback();
};

editor.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    run();
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.value = editor.value.slice(0, start) + '  ' + editor.value.slice(end);
    editor.selectionStart = editor.selectionEnd = start + 2;
  }
});

load();
