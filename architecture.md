# Arquitetura e design

## Produto dividido

O PyTrilha tem duas experiências que se complementam. O **PyTrilha Web** é o painel de lógica de programação: ensina a pensar em problemas, algoritmos, sequência, variáveis, condições, repetições, funções, pseudocódigo, operadores, fluxo de dados e fluxogramas sem exigir uma linguagem. O **PyTrilha Desktop** é a oficina de Python: transforma as ideias em código real, executa o interpretador local e organiza a prática por etapas.

## Direções visuais consideradas

- Laboratório Noturno (0,06): terminal moderno escuro com neon verde, foco técnico e editor em destaque.
- Caderno Solar (0,08): interface clara editorial, acolhedora e com marca-texto laranja.
- Arcade Algorítmica (0,05): progressão lúdica com cartões coloridos e estética de jogo.

## Direção escolhida: Laboratório Noturno

O site usa uma bancada de estudo técnica, mas acolhedora. O fundo azul-marinho transmite concentração; verde menta sinaliza avanço; âmbar fica reservado para dicas e atenção; coral sinaliza erro sem agressividade. A composição mantém trilha lateral, explicação no centro e área de tentativa à direita. Em telas pequenas, as zonas se tornam uma sequência vertical.

O wordmark `py/` usa a barra como cursor de terminal e a cor proprietária é o verde menta `#32D583`. Space Grotesk organiza títulos e interface; JetBrains Mono identifica pseudocódigo, estados e métricas.

## Web

O painel é estático, com HTML, CSS e JavaScript sem dependências externas. A experiência de cada um dos 11 módulos segue um formato de curso: visão geral, roteiro de mini-aulas, leitura guiada, revisão e prática ao final. O percurso cobre problema, algoritmo, programa, código-fonte, entrada/processamento/saída, variáveis, operadores, condições, repetições, funções, decomposição, fluxogramas e depuração. O progresso da lógica fica em `localStorage`. A correção é segura e baseada em desafios de pseudocódigo, sem executar Python no navegador. O manifesto `manus-routes.json` declara a rota `/`.

## Desktop

O programa fica em `programa/pytrilha_desktop.py`. Ele usa Tkinter e a biblioteca padrão do Python. As 24 aulas são organizadas por estágios — fundamentos, estruturas de dados, erros e arquivos, organização, qualidade, ambiente profissional e projetos — e cada aula contém explicação, exemplo, desafio, editor, dicas e correção. O código é executado em subprocesso com `sys.executable`, pasta de trabalho local e limite de quatro segundos para interromper loops que não terminam. O programa salva o progresso em `progresso.json`.

## Voz

As explicações assumem que o estudante é iniciante, mas não usam linguagem infantilizada. Cada aula responde: o que é, por que existe, como reconhecer, como escrever e como corrigir. O site prepara o raciocínio; o desktop mostra como esse raciocínio vira Python.
