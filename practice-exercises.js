const practiceExerciseSets = {
  3: {
    title: 'Fundamentos',
    exercises: [
      {
        title: 'Mostre uma saudação',
        guide: [
          'Abra seu editor e escreva uma chamada de `print()` com a mensagem entre aspas.',
          'Execute o programa e confira se a frase aparece exatamente como foi escrita.'
        ],
        expected: 'Deve aparecer: `Olá, Python!`.',
        solution: 'print("Olá, Python!")',
        explanation: '`print()` mostra na tela o texto que está entre parênteses. Aspas indicam que `Olá, Python!` é uma mensagem literal.'
      },
      {
        title: 'Exiba duas mensagens',
        guide: [
          'Escreva uma chamada de `print()` para a primeira frase.',
          'Na linha seguinte, escreva outra chamada de `print()` para a segunda frase.',
          'Execute e observe a ordem em que as mensagens aparecem.'
        ],
        expected: 'Aparecem duas linhas, nesta ordem: `Estou aprendendo Python.` e `Um passo de cada vez.`.',
        solution: 'print("Estou aprendendo Python.")\nprint("Um passo de cada vez.")',
        explanation: 'Cada chamada de `print()` exibe uma linha. Como a primeira instrução vem antes da segunda, a primeira mensagem também aparece antes.'
      },
      {
        title: 'Cumprimente a pessoa pelo nome',
        guide: [
          'Use `input()` para perguntar o nome e guarde a resposta em `nome`.',
          'Use `print()` para mostrar uma saudação que inclua `nome`.',
          'Execute o código e teste com um nome diferente.'
        ],
        expected: 'Se a pessoa digitar `Lia`, deve aparecer uma saudação com `Lia`, por exemplo: `Olá, Lia`.',
        solution: 'nome = input("Qual é o seu nome? ")\nprint("Olá,", nome)',
        explanation: '`input()` mostra a pergunta e espera a resposta. O valor digitado fica guardado em `nome`; `print()` consegue mostrá-lo junto com outro texto.'
      },
      {
        title: 'Pergunte a cidade',
        guide: [
          'Peça que a pessoa digite o nome de uma cidade usando `input()`.',
          'Guarde a resposta em `cidade`.',
          'Mostre uma frase que use o valor guardado.'
        ],
        expected: 'Se a pessoa digitar `Recife`, o programa deve mostrar uma frase que mencione `Recife`.',
        solution: 'cidade = input("Em que cidade você está? ")\nprint("Você está em", cidade)',
        explanation: 'O programa lê a resposta, associa o texto à variável `cidade` e depois usa essa variável na mensagem. Teste também com outra cidade.'
      },
      {
        title: 'Converse sobre uma comida favorita',
        guide: [
          'Pergunte qual é a comida favorita e guarde a resposta em `comida`.',
          'Mostre uma frase que repita a resposta usando `print()`.',
          'Experimente responder com uma comida composta por mais de uma palavra.'
        ],
        expected: 'Se a resposta for `arroz e feijão`, a mensagem deve incluir `arroz e feijão`.',
        solution: 'comida = input("Qual comida você gosta? ")\nprint("Você gosta de", comida)',
        explanation: '`input()` recebe a resposta inteira como texto, inclusive espaços. `print()` mostra a variável `comida` depois da mensagem.'
      },
      {
        title: 'Conte as letras de uma palavra',
        guide: [
          'Peça uma palavra com `input()` e guarde-a em `palavra`.',
          'Passe `palavra` para `len()`.',
          'Mostre a contagem usando `print()`.'
        ],
        expected: 'Ao digitar `Python`, a contagem exibida deve ser `6`.',
        solution: 'palavra = input("Digite uma palavra: ")\nprint(len(palavra))',
        explanation: '`len()` conta quantos caracteres há no texto. Em `Python`, são seis caracteres. Espaços também contam quando fazem parte da resposta.'
      },
      {
        title: 'Confira o tipo da resposta',
        guide: [
          'Leia uma resposta com `input()` e guarde-a em `resposta`.',
          'Use `type(resposta)` para consultar o tipo recebido.',
          'Mostre o resultado com `print()` e teste digitando `123`.'
        ],
        expected: 'Mesmo digitando `123`, deve aparecer `<class \'str\'>`, pois `input()` recebe texto.',
        solution: 'resposta = input("Digite qualquer coisa: ")\nprint(type(resposta))',
        explanation: '`input()` devolve uma string (`str`) independentemente do que foi digitado. Neste exercício, não converta a resposta para número: o objetivo é observar o tipo recebido.'
      },
      {
        title: 'Teste uma resposta vazia',
        guide: [
          'Leia uma palavra usando `input()`.',
          'Quando o programa esperar a resposta, pressione Enter sem digitar caracteres.',
          'Mostre `len()` aplicado ao texto recebido.'
        ],
        expected: 'Para uma resposta vazia, o resultado de `len()` deve ser `0`.',
        solution: 'texto = input("Digite uma palavra e pressione Enter: ")\nprint(len(texto))',
        explanation: 'Pressionar Enter sem escrever nada faz `input()` receber uma string vazia. Como ela não tem caracteres, `len()` devolve zero.'
      },
      {
        title: 'Mostre a resposta e seu tamanho',
        guide: [
          'Peça uma frase curta e guarde a resposta em `frase`.',
          'Use um `print()` para mostrar a frase.',
          'Use outro `print()` com `len(frase)` para mostrar quantos caracteres foram digitados.'
        ],
        expected: 'Se a pessoa digitar `oi!`, o programa mostra `oi!` e depois `3`. O ponto de exclamação também conta.',
        solution: 'frase = input("Digite uma frase curta: ")\nprint(frase)\nprint(len(frase))',
        explanation: '`print(frase)` exibe o texto recebido. `len(frase)` conta cada caractere, inclusive sinais de pontuação e espaços.'
      },
      {
        title: 'Monte uma conversa curta',
        guide: [
          'Use uma chamada de `input()` para receber o nome e outra para receber o assunto que a pessoa quer estudar.',
          'Guarde as respostas em `nome` e `assunto`.',
          'Use `print()` para cumprimentar a pessoa e dizer qual assunto ela escolheu.'
        ],
        expected: 'Com as respostas `Bia` e `variáveis`, devem aparecer uma saudação com `Bia` e uma mensagem que mencione `variáveis`.',
        solution: 'nome = input("Qual é o seu nome? ")\nassunto = input("O que você quer estudar? ")\nprint("Olá,", nome)\nprint("Vamos estudar", assunto)',
        explanation: 'O programa guarda cada resposta em uma variável diferente e usa essas respostas depois. As instruções são executadas em sequência: primeiro as duas perguntas, depois as duas mensagens.'
      }
    ]
  },
  4: {
    title: 'Variáveis e tipos',
    exercises: [
      {
        title: 'Guarde um nome como texto',
        guide: [
          'Atribua um nome entre aspas à variável `nome`.',
          'Mostre o valor com `print()`.',
          'Use `type(nome)` para conferir o tipo.'
        ],
        expected: 'Com `nome = "Lia"`, aparecem `Lia` e `<class \'str\'>`.',
        solution: 'nome = "Lia"\nprint(nome)\nprint(type(nome))',
        explanation: 'Textos são do tipo `str` e ficam entre aspas no código. A atribuição `nome = "Lia"` guarda esse texto sob o nome `nome`.'
      },
      {
        title: 'Armazene uma idade inteira',
        guide: [
          'Atribua o valor inteiro `16` à variável `idade`, sem aspas.',
          'Mostre a idade e o resultado de `type(idade)`.'
        ],
        expected: 'O programa mostra `16` e `<class \'int\'>`.',
        solution: 'idade = 16\nprint(idade)\nprint(type(idade))',
        explanation: 'Um número inteiro sem parte decimal é do tipo `int`. As aspas mudariam o valor para texto, por isso não são usadas em `16`.'
      },
      {
        title: 'Guarde uma medida decimal',
        guide: [
          'Atribua `1.65` à variável `altura`, usando ponto para separar a parte decimal.',
          'Mostre o valor e consulte seu tipo com `type()`.'
        ],
        expected: 'O programa mostra `1.65` e `<class \'float\'>`.',
        solution: 'altura = 1.65\nprint(altura)\nprint(type(altura))',
        explanation: 'Números com parte decimal são representados pelo tipo `float`. Em código Python, usa-se ponto como separador decimal.'
      },
      {
        title: 'Converta textos numéricos',
        guide: [
          'Comece com `idade_texto = "18"` e use `int()` para guardar o valor convertido em `idade`.',
          'Use `float()` para converter o texto `"1.72"` e guardar o resultado em `altura`.',
          'Mostre os dois valores e seus tipos.'
        ],
        expected: 'A idade fica como `18` do tipo `int`; a altura fica como `1.72` do tipo `float`.',
        solution: 'idade_texto = "18"\nidade = int(idade_texto)\naltura = float("1.72")\nprint(idade, type(idade))\nprint(altura, type(altura))',
        explanation: '`int()` converte o texto numérico compatível para inteiro, e `float()` converte um texto decimal compatível para número decimal. Aspas fazem parte do texto original, mas não do valor numérico convertido.'
      },
      {
        title: 'Transforme um número em texto',
        guide: [
          'Guarde o inteiro `42` em `numero`.',
          'Use `str(numero)` para criar a variável `numero_texto`.',
          'Mostre o valor e o tipo de `numero_texto`.'
        ],
        expected: 'O valor exibido é `42`, mas o tipo de `numero_texto` é `<class \'str\'>`.',
        solution: 'numero = 42\nnumero_texto = str(numero)\nprint(numero_texto)\nprint(type(numero_texto))',
        explanation: '`str()` produz uma representação em texto do valor. A aparência na tela pode ser `42` nos dois casos, mas `numero_texto` contém texto, não um inteiro.'
      },
      {
        title: 'Receba uma idade e converta para inteiro',
        guide: [
          'Leia a idade usando `input()` e guarde a resposta como `idade_texto`.',
          'Aplique `int()` à resposta e guarde o resultado em `idade`.',
          'Mostre `idade` e `type(idade)`. Digite um número inteiro, como `18`.'
        ],
        expected: 'Com a entrada `18`, aparecem `18` e `<class \'int\'>`.',
        solution: 'idade_texto = input("Digite sua idade em anos inteiros: ")\nidade = int(idade_texto)\nprint(idade)\nprint(type(idade))',
        explanation: '`input()` devolve texto, mesmo quando a pessoa digita algarismos. Como `"18"` é compatível com um inteiro, `int()` converte a resposta para `18` do tipo `int`.'
      },
      {
        title: 'Converta uma altura digitada',
        guide: [
          'Leia uma medida com `input()` e guarde o texto em `altura_texto`.',
          'Use `float(altura_texto)` para guardar a medida numérica em `altura`.',
          'Digite `1.65` e mostre o valor e seu tipo.'
        ],
        expected: 'Com a entrada `1.65`, aparecem `1.65` e `<class \'float\'>`.',
        solution: 'altura_texto = input("Digite sua altura em metros, como 1.65: ")\naltura = float(altura_texto)\nprint(altura)\nprint(type(altura))',
        explanation: '`float()` é adequado quando o texto representa um número que pode ter parte decimal. Digite o decimal com ponto, como `1.65`; uma palavra ou um formato incompatível causaria erro de conversão.'
      },
      {
        title: 'Observe valores booleanos',
        guide: [
          'Crie `valor_zero = bool(0)` e `valor_um = bool(1)`.',
          'Mostre os valores e os tipos das duas variáveis.'
        ],
        expected: '`valor_zero` aparece como `False`, `valor_um` como `True`, e os dois valores são do tipo `bool`.',
        solution: 'valor_zero = bool(0)\nvalor_um = bool(1)\nprint(valor_zero, type(valor_zero))\nprint(valor_um, type(valor_um))',
        explanation: 'A conversão de `0` para `bool` resulta em `False`; a conversão de `1` resulta em `True`. `bool()` converte um valor segundo as regras do Python, não interpreta palavras como respostas humanas de sim ou não.'
      },
      {
        title: 'Compare os tipos, não a aparência',
        guide: [
          'Crie `numero = 7` sem aspas e `numero_texto = "7"` com aspas.',
          'Mostre cada valor e consulte seu tipo com `type()`.'
        ],
        expected: 'Os valores parecem `7` na tela, mas `numero` é `int` e `numero_texto` é `str`.',
        solution: 'numero = 7\nnumero_texto = "7"\nprint(numero, type(numero))\nprint(numero_texto, type(numero_texto))',
        explanation: 'Aspas fazem o Python tratar os caracteres como texto. O tipo depende do valor escrito e de como ele foi criado, não apenas de sua aparência quando exibido.'
      },
      {
        title: 'Monte uma ficha com tipos adequados',
        guide: [
          'Peça o nome e guarde a resposta em `nome`; texto recebido por `input()` já é `str`.',
          'Peça a idade e converta a resposta com `int()`.',
          'Peça a altura e converta a resposta com `float()`.',
          'Mostre cada valor e seu tipo usando `print()` e `type()`.'
        ],
        expected: 'Com as entradas `Bia`, `18` e `1.65`, a ficha mostra nome como `str`, idade como `int` e altura como `float`.',
        solution: 'nome = input("Nome: ")\nidade = int(input("Idade em anos inteiros: "))\naltura = float(input("Altura em metros, como 1.65: "))\nprint(nome, type(nome))\nprint(idade, type(idade))\nprint(altura, type(altura))',
        explanation: 'Cada dado é guardado em sua própria variável. O nome permanece texto; idade e altura são convertidas antes de serem usadas como números. Digite valores compatíveis com as conversões: `18` para `int()` e `1.65` para `float()`.'
      }
    ]
  },
  5: {
    title: 'Operadores',
    exercises: [
      {
        title: 'Some dois valores',
        guide: [
          'Crie as variáveis `primeiro = 7` e `segundo = 5`.',
          'Use o operador `+` para guardar a soma em `total`.',
          'Mostre `total` com `print()`.'
        ],
        expected: 'O resultado deve ser `12`.',
        solution: 'primeiro = 7\nsegundo = 5\ntotal = primeiro + segundo\nprint(total)',
        explanation: 'O operador `+` soma valores numéricos. O exercício reutiliza variáveis e `print()` aprendidos nas etapas anteriores.'
      },
      {
        title: 'Calcule quanto sobra após uma subtração',
        guide: [
          'Guarde `12` em `quantidade` e `4` em `usados`.',
          'Subtraia `usados` de `quantidade` com `-` e guarde em `restante`.',
          'Mostre o resultado.'
        ],
        expected: 'Devem restar `8`.',
        solution: 'quantidade = 12\nusados = 4\nrestante = quantidade - usados\nprint(restante)',
        explanation: 'O operador `-` calcula a diferença entre os valores. A variável `restante` recebe o resultado da expressão.'
      },
      {
        title: 'Calcule o total de itens em grupos iguais',
        guide: [
          'Guarde `6` em `caixas` e `4` em `itens_por_caixa`.',
          'Multiplique os valores com `*`.',
          'Mostre o total de itens.'
        ],
        expected: 'Se há 6 caixas com 4 itens cada, o total é `24`.',
        solution: 'caixas = 6\nitens_por_caixa = 4\ntotal = caixas * itens_por_caixa\nprint(total)',
        explanation: '`*` multiplica os dois valores. A variável recebe a quantidade total calculada.'
      },
      {
        title: 'Divida uma conta igualmente',
        guide: [
          'Guarde `24` em `valor_total` e `3` em `pessoas`.',
          'Use `/` para dividir o valor total pelo número de pessoas.',
          'Mostre o valor que cabe a cada pessoa.'
        ],
        expected: 'A divisão com `/` deve mostrar `8.0`.',
        solution: 'valor_total = 24\npessoas = 3\nparte = valor_total / pessoas\nprint(parte)',
        explanation: 'O operador `/` faz uma divisão comum e produz um resultado do tipo `float`, mesmo quando a divisão é exata entre inteiros.'
      },
      {
        title: 'Calcule uma potência',
        guide: [
          'Guarde `3` em `base` e `2` em `expoente`.',
          'Use `**` para elevar a base ao expoente.',
          'Mostre o resultado.'
        ],
        expected: '`3 ** 2` resulta em `9`.',
        solution: 'base = 3\nexpoente = 2\nresultado = base ** expoente\nprint(resultado)',
        explanation: 'Em Python, `**` é o operador de potência. Não confunda com `^`, que não representa potência em Python.'
      },
      {
        title: 'Separe grupos e descubra o resto',
        guide: [
          'Guarde `17` em `total` e `5` em `por_grupo`.',
          'Use `//` para descobrir quantos grupos completos cabem.',
          'Use `%` para descobrir quantos itens sobram.',
          'Mostre os dois resultados.'
        ],
        expected: 'Cabem `3` grupos completos e sobram `2` itens.',
        solution: 'total = 17\npor_grupo = 5\ngrupo_completo = total // por_grupo\nsobra = total % por_grupo\nprint(grupo_completo)\nprint(sobra)',
        explanation: '`//` calcula a divisão inteira, e `%` calcula o resto. Para valores positivos, 17 dividido em grupos de 5 forma três grupos completos e deixa dois itens.'
      },
      {
        title: 'Calcule um desconto percentual',
        guide: [
          'Guarde `80` em `preco` e `15` em `percentual`.',
          'Calcule `preco * percentual / 100` para obter o valor do desconto.',
          'Subtraia o desconto do preço original e mostre o valor final.'
        ],
        expected: 'O desconto é `12.0` e o preço final é `68.0`.',
        solution: 'preco = 80\npercentual = 15\ndesconto = preco * percentual / 100\npreco_final = preco - desconto\nprint(desconto)\nprint(preco_final)',
        explanation: 'A multiplicação pelo percentual seguida de divisão por 100 calcula o desconto. Depois, `-` subtrai esse valor do preço original.'
      },
      {
        title: 'Calcule a média de duas notas',
        guide: [
          'Guarde `7` em `nota1` e `9` em `nota2`.',
          'Some as notas e coloque a soma entre parênteses.',
          'Divida a soma por `2` e mostre a média.'
        ],
        expected: 'A média deve ser `8.0`.',
        solution: 'nota1 = 7\nnota2 = 9\nmedia = (nota1 + nota2) / 2\nprint(media)',
        explanation: 'Os parênteses deixam claro que primeiro somamos as notas; depois dividimos a soma por 2. Eles evitam que a divisão aconteça antes da adição.'
      },
      {
        title: 'Compare valores',
        guide: [
          'Guarde `75` em `preco`.',
          'Use `==`, `!=`, `<` e `>=` em comparações envolvendo `preco`.',
          'Mostre cada resultado lógico com `print()`.'
        ],
        expected: 'As comparações `preco == 75`, `preco != 80`, `preco < 80` e `preco >= 75` devem mostrar `True`.',
        solution: 'preco = 75\nprint(preco == 75)\nprint(preco != 80)\nprint(preco < 80)\nprint(preco >= 75)',
        explanation: 'Operadores de comparação produzem `True` ou `False`. `==` testa igualdade; `!=` testa diferença; `<` compara se é menor; `>=` compara se é maior ou igual. `=` continuaria sendo usado para atribuir um valor.'
      },
      {
        title: 'Combine condições de uma média',
        guide: [
          'Guarde `8` em `nota` e `True` em `entregou_atividade`.',
          'Use `and` para verificar se a nota é pelo menos 7 e se a atividade foi entregue.',
          'Use `or` para verificar se a nota é pelo menos 9 ou se a atividade foi entregue.',
          'Use `not` para inverter o valor de `entregou_atividade` e mostre os três resultados.'
        ],
        expected: 'Os resultados devem ser `True`, `True` e `False`, nessa ordem.',
        solution: 'nota = 8\nentregou_atividade = True\natingiu_meta = nota >= 7 and entregou_atividade\nrecebeu_reconhecimento = nota >= 9 or entregou_atividade\nnao_entregou = not entregou_atividade\nprint(atingiu_meta)\nprint(recebeu_reconhecimento)\nprint(nao_entregou)',
        explanation: '`and` exige que as duas partes sejam verdadeiras; `or` exige que pelo menos uma seja verdadeira; `not` inverte um valor lógico. As comparações `nota >= 7` e `nota >= 9` são avaliadas antes de serem combinadas.'
      }
    ]
  }
};
