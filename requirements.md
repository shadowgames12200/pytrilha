# Requisitos do PyTrilha

## Produto
O PyTrilha será dividido em duas partes complementares:

1. **PyTrilha Web**: painel hospedado na web para ensinar lógica de programação sem depender de uma linguagem específica.
2. **PyTrilha Desktop**: programa instalado no computador para ensinar Python completo e permitir escrever e executar Python real na máquina do estudante.

## PyTrilha Web — lógica
O site deve ensinar o raciocínio que vem antes da sintaxe. A trilha inclui o que é programação, programa, código-fonte, instruções, sequência, algoritmos, variáveis como armazenamento, constantes, entrada, processamento e saída, operadores, condições, repetições, funções, decomposição de problemas, pseudocódigo, fluxogramas, comparação de soluções, eficiência e identificação de erros. A primeira expansão entregue organiza esses fundamentos em 11 módulos.

Cada aula deve explicar uma ideia com calma e detalhes: o que é, por que existe, como reconhecer o padrão, exemplo passo a passo, erros comuns e exercício interativo. O site pode usar pseudocódigo e desafios visuais; não deve exigir que o estudante saiba Python para concluir a trilha de lógica.

A experiência deve se aproximar de um curso completo: cada módulo precisa apresentar um roteiro de mini-aulas, objetivo, tempo estimado, leitura guiada, revisão e uma prática final. O conteúdo da aula deve aparecer antes do editor, para que o aluno estude primeiro e pratique depois.

## PyTrilha Desktop — Python
O programa deve ensinar a transformar o raciocínio em código Python. Ele precisa ter aulas, editor de código, botão para executar, saída do programa, erros, dicas, correção guiada, arquivos locais e projetos. A trilha inicial entregue possui 24 aulas organizadas por estágios, cobrindo fundamentos, operadores, booleanos, strings, estruturas de dados, compreensões, exceções, arquivos, JSON, módulos, classes, testes, ambientes virtuais e projetos.

A primeira versão do desktop deve funcionar com Python e Tkinter, sem dependências externas. Deve executar códigos em subprocesso com pasta de trabalho própria e tempo limite curto, explicando ao estudante que o código será executado na máquina dele.

## Integração
O site deve apresentar a próxima etapa ao final da trilha lógica e oferecer o download do programa desktop. O programa deve iniciar com a trilha Python e deixar clara a relação entre cada conceito lógico e sua forma em Python.

O progresso web pode ser salvo no navegador na primeira versão. O progresso desktop pode ser salvo em arquivo local. Sincronização por conta fica para uma etapa futura.
