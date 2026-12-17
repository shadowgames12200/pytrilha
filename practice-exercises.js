const practiceExerciseSets = {
  "3": {
    "title": "Fundamentos",
    "exercises": [
      {
        "title": "Mostre uma saudação",
        "guide": [
          "Abra seu editor e escreva uma chamada de `print()` com a mensagem entre aspas.",
          "Execute o programa e confira se a frase aparece exatamente como foi escrita."
        ],
        "expected": "Deve aparecer: `Olá, Python!`.",
        "solution": "print(\"Olá, Python!\")",
        "explanation": "`print()` mostra na tela o texto que está entre parênteses. Aspas indicam que `Olá, Python!` é uma mensagem literal."
      },
      {
        "title": "Exiba duas mensagens",
        "guide": [
          "Escreva uma chamada de `print()` para a primeira frase.",
          "Na linha seguinte, escreva outra chamada de `print()` para a segunda frase.",
          "Execute e observe a ordem em que as mensagens aparecem."
        ],
        "expected": "Aparecem duas linhas, nesta ordem: `Estou aprendendo Python.` e `Um passo de cada vez.`.",
        "solution": "print(\"Estou aprendendo Python.\")\nprint(\"Um passo de cada vez.\")",
        "explanation": "Cada chamada de `print()` exibe uma linha. Como a primeira instrução vem antes da segunda, a primeira mensagem também aparece antes."
      },
      {
        "title": "Cumprimente a pessoa pelo nome",
        "guide": [
          "Use `input()` para perguntar o nome e guarde a resposta em `nome`.",
          "Use `print()` para mostrar uma saudação que inclua `nome`.",
          "Execute o código e teste com um nome diferente."
        ],
        "expected": "Se a pessoa digitar `Lia`, deve aparecer uma saudação com `Lia`, por exemplo: `Olá, Lia`.",
        "solution": "nome = input(\"Qual é o seu nome? \")\nprint(\"Olá,\", nome)",
        "explanation": "`input()` mostra a pergunta e espera a resposta. O valor digitado fica guardado em `nome`; `print()` consegue mostrá-lo junto com outro texto."
      },
      {
        "title": "Pergunte a cidade",
        "guide": [
          "Peça que a pessoa digite o nome de uma cidade usando `input()`.",
          "Guarde a resposta em `cidade`.",
          "Mostre uma frase que use o valor guardado."
        ],
        "expected": "Se a pessoa digitar `Recife`, o programa deve mostrar uma frase que mencione `Recife`.",
        "solution": "cidade = input(\"Em que cidade você está? \")\nprint(\"Você está em\", cidade)",
        "explanation": "O programa lê a resposta, associa o texto à variável `cidade` e depois usa essa variável na mensagem. Teste também com outra cidade."
      },
      {
        "title": "Converse sobre uma comida favorita",
        "guide": [
          "Pergunte qual é a comida favorita e guarde a resposta em `comida`.",
          "Mostre uma frase que repita a resposta usando `print()`.",
          "Experimente responder com uma comida composta por mais de uma palavra."
        ],
        "expected": "Se a resposta for `arroz e feijão`, a mensagem deve incluir `arroz e feijão`.",
        "solution": "comida = input(\"Qual comida você gosta? \")\nprint(\"Você gosta de\", comida)",
        "explanation": "`input()` recebe a resposta inteira como texto, inclusive espaços. `print()` mostra a variável `comida` depois da mensagem."
      },
      {
        "title": "Conte as letras de uma palavra",
        "guide": [
          "Peça uma palavra com `input()` e guarde-a em `palavra`.",
          "Passe `palavra` para `len()`.",
          "Mostre a contagem usando `print()`."
        ],
        "expected": "Ao digitar `Python`, a contagem exibida deve ser `6`.",
        "solution": "palavra = input(\"Digite uma palavra: \")\nprint(len(palavra))",
        "explanation": "`len()` conta quantos caracteres há no texto. Em `Python`, são seis caracteres. Espaços também contam quando fazem parte da resposta."
      },
      {
        "title": "Confira o tipo da resposta",
        "guide": [
          "Leia uma resposta com `input()` e guarde-a em `resposta`.",
          "Use `type(resposta)` para consultar o tipo recebido.",
          "Mostre o resultado com `print()` e teste digitando `123`."
        ],
        "expected": "Mesmo digitando `123`, deve aparecer `<class 'str'>`, pois `input()` recebe texto.",
        "solution": "resposta = input(\"Digite qualquer coisa: \")\nprint(type(resposta))",
        "explanation": "`input()` devolve uma string (`str`) independentemente do que foi digitado. Neste exercício, não converta a resposta para número: o objetivo é observar o tipo recebido."
      },
      {
        "title": "Teste uma resposta vazia",
        "guide": [
          "Leia uma palavra usando `input()`.",
          "Quando o programa esperar a resposta, pressione Enter sem digitar caracteres.",
          "Mostre `len()` aplicado ao texto recebido."
        ],
        "expected": "Para uma resposta vazia, o resultado de `len()` deve ser `0`.",
        "solution": "texto = input(\"Digite uma palavra e pressione Enter: \")\nprint(len(texto))",
        "explanation": "Pressionar Enter sem escrever nada faz `input()` receber uma string vazia. Como ela não tem caracteres, `len()` devolve zero."
      },
      {
        "title": "Mostre a resposta e seu tamanho",
        "guide": [
          "Peça uma frase curta e guarde a resposta em `frase`.",
          "Use um `print()` para mostrar a frase.",
          "Use outro `print()` com `len(frase)` para mostrar quantos caracteres foram digitados."
        ],
        "expected": "Se a pessoa digitar `oi!`, o programa mostra `oi!` e depois `3`. O ponto de exclamação também conta.",
        "solution": "frase = input(\"Digite uma frase curta: \")\nprint(frase)\nprint(len(frase))",
        "explanation": "`print(frase)` exibe o texto recebido. `len(frase)` conta cada caractere, inclusive sinais de pontuação e espaços."
      },
      {
        "title": "Monte uma conversa curta",
        "guide": [
          "Use uma chamada de `input()` para receber o nome e outra para receber o assunto que a pessoa quer estudar.",
          "Guarde as respostas em `nome` e `assunto`.",
          "Use `print()` para cumprimentar a pessoa e dizer qual assunto ela escolheu."
        ],
        "expected": "Com as respostas `Bia` e `variáveis`, devem aparecer uma saudação com `Bia` e uma mensagem que mencione `variáveis`.",
        "solution": "nome = input(\"Qual é o seu nome? \")\nassunto = input(\"O que você quer estudar? \")\nprint(\"Olá,\", nome)\nprint(\"Vamos estudar\", assunto)",
        "explanation": "O programa guarda cada resposta em uma variável diferente e usa essas respostas depois. As instruções são executadas em sequência: primeiro as duas perguntas, depois as duas mensagens."
      }
    ]
  },
  "4": {
    "title": "Variáveis e tipos",
    "exercises": [
      {
        "title": "Guarde um nome como texto",
        "guide": [
          "Atribua um nome entre aspas à variável `nome`.",
          "Mostre o valor com `print()`.",
          "Use `type(nome)` para conferir o tipo."
        ],
        "expected": "Com `nome = \"Lia\"`, aparecem `Lia` e `<class 'str'>`.",
        "solution": "nome = \"Lia\"\nprint(nome)\nprint(type(nome))",
        "explanation": "Textos são do tipo `str` e ficam entre aspas no código. A atribuição `nome = \"Lia\"` guarda esse texto sob o nome `nome`."
      },
      {
        "title": "Armazene uma idade inteira",
        "guide": [
          "Atribua o valor inteiro `16` à variável `idade`, sem aspas.",
          "Mostre a idade e o resultado de `type(idade)`."
        ],
        "expected": "O programa mostra `16` e `<class 'int'>`.",
        "solution": "idade = 16\nprint(idade)\nprint(type(idade))",
        "explanation": "Um número inteiro sem parte decimal é do tipo `int`. As aspas mudariam o valor para texto, por isso não são usadas em `16`."
      },
      {
        "title": "Guarde uma medida decimal",
        "guide": [
          "Atribua `1.65` à variável `altura`, usando ponto para separar a parte decimal.",
          "Mostre o valor e consulte seu tipo com `type()`."
        ],
        "expected": "O programa mostra `1.65` e `<class 'float'>`.",
        "solution": "altura = 1.65\nprint(altura)\nprint(type(altura))",
        "explanation": "Números com parte decimal são representados pelo tipo `float`. Em código Python, usa-se ponto como separador decimal."
      },
      {
        "title": "Converta textos numéricos",
        "guide": [
          "Comece com `idade_texto = \"18\"` e use `int()` para guardar o valor convertido em `idade`.",
          "Use `float()` para converter o texto `\"1.72\"` e guardar o resultado em `altura`.",
          "Mostre os dois valores e seus tipos."
        ],
        "expected": "A idade fica como `18` do tipo `int`; a altura fica como `1.72` do tipo `float`.",
        "solution": "idade_texto = \"18\"\nidade = int(idade_texto)\naltura = float(\"1.72\")\nprint(idade, type(idade))\nprint(altura, type(altura))",
        "explanation": "`int()` converte o texto numérico compatível para inteiro, e `float()` converte um texto decimal compatível para número decimal. Aspas fazem parte do texto original, mas não do valor numérico convertido."
      },
      {
        "title": "Transforme um número em texto",
        "guide": [
          "Guarde o inteiro `42` em `numero`.",
          "Use `str(numero)` para criar a variável `numero_texto`.",
          "Mostre o valor e o tipo de `numero_texto`."
        ],
        "expected": "O valor exibido é `42`, mas o tipo de `numero_texto` é `<class 'str'>`.",
        "solution": "numero = 42\nnumero_texto = str(numero)\nprint(numero_texto)\nprint(type(numero_texto))",
        "explanation": "`str()` produz uma representação em texto do valor. A aparência na tela pode ser `42` nos dois casos, mas `numero_texto` contém texto, não um inteiro."
      },
      {
        "title": "Receba uma idade e converta para inteiro",
        "guide": [
          "Leia a idade usando `input()` e guarde a resposta como `idade_texto`.",
          "Aplique `int()` à resposta e guarde o resultado em `idade`.",
          "Mostre `idade` e `type(idade)`. Digite um número inteiro, como `18`."
        ],
        "expected": "Com a entrada `18`, aparecem `18` e `<class 'int'>`.",
        "solution": "idade_texto = input(\"Digite sua idade em anos inteiros: \")\nidade = int(idade_texto)\nprint(idade)\nprint(type(idade))",
        "explanation": "`input()` devolve texto, mesmo quando a pessoa digita algarismos. Como `\"18\"` é compatível com um inteiro, `int()` converte a resposta para `18` do tipo `int`."
      },
      {
        "title": "Converta uma altura digitada",
        "guide": [
          "Leia uma medida com `input()` e guarde o texto em `altura_texto`.",
          "Use `float(altura_texto)` para guardar a medida numérica em `altura`.",
          "Digite `1.65` e mostre o valor e seu tipo."
        ],
        "expected": "Com a entrada `1.65`, aparecem `1.65` e `<class 'float'>`.",
        "solution": "altura_texto = input(\"Digite sua altura em metros, como 1.65: \")\naltura = float(altura_texto)\nprint(altura)\nprint(type(altura))",
        "explanation": "`float()` é adequado quando o texto representa um número que pode ter parte decimal. Digite o decimal com ponto, como `1.65`; uma palavra ou um formato incompatível causaria erro de conversão."
      },
      {
        "title": "Observe valores booleanos",
        "guide": [
          "Crie `valor_zero = bool(0)` e `valor_um = bool(1)`.",
          "Mostre os valores e os tipos das duas variáveis."
        ],
        "expected": "`valor_zero` aparece como `False`, `valor_um` como `True`, e os dois valores são do tipo `bool`.",
        "solution": "valor_zero = bool(0)\nvalor_um = bool(1)\nprint(valor_zero, type(valor_zero))\nprint(valor_um, type(valor_um))",
        "explanation": "A conversão de `0` para `bool` resulta em `False`; a conversão de `1` resulta em `True`. `bool()` converte um valor segundo as regras do Python, não interpreta palavras como respostas humanas de sim ou não."
      },
      {
        "title": "Compare os tipos, não a aparência",
        "guide": [
          "Crie `numero = 7` sem aspas e `numero_texto = \"7\"` com aspas.",
          "Mostre cada valor e consulte seu tipo com `type()`."
        ],
        "expected": "Os valores parecem `7` na tela, mas `numero` é `int` e `numero_texto` é `str`.",
        "solution": "numero = 7\nnumero_texto = \"7\"\nprint(numero, type(numero))\nprint(numero_texto, type(numero_texto))",
        "explanation": "Aspas fazem o Python tratar os caracteres como texto. O tipo depende do valor escrito e de como ele foi criado, não apenas de sua aparência quando exibido."
      },
      {
        "title": "Monte uma ficha com tipos adequados",
        "guide": [
          "Peça o nome e guarde a resposta em `nome`; texto recebido por `input()` já é `str`.",
          "Peça a idade e converta a resposta com `int()`.",
          "Peça a altura e converta a resposta com `float()`.",
          "Mostre cada valor e seu tipo usando `print()` e `type()`."
        ],
        "expected": "Com as entradas `Bia`, `18` e `1.65`, a ficha mostra nome como `str`, idade como `int` e altura como `float`.",
        "solution": "nome = input(\"Nome: \")\nidade = int(input(\"Idade em anos inteiros: \"))\naltura = float(input(\"Altura em metros, como 1.65: \"))\nprint(nome, type(nome))\nprint(idade, type(idade))\nprint(altura, type(altura))",
        "explanation": "Cada dado é guardado em sua própria variável. O nome permanece texto; idade e altura são convertidas antes de serem usadas como números. Digite valores compatíveis com as conversões: `18` para `int()` e `1.65` para `float()`."
      }
    ]
  },
  "5": {
    "title": "Operadores",
    "exercises": [
      {
        "title": "Some dois valores",
        "guide": [
          "Crie as variáveis `primeiro = 7` e `segundo = 5`.",
          "Use o operador `+` para guardar a soma em `total`.",
          "Mostre `total` com `print()`."
        ],
        "expected": "O resultado deve ser `12`.",
        "solution": "primeiro = 7\nsegundo = 5\ntotal = primeiro + segundo\nprint(total)",
        "explanation": "O operador `+` soma valores numéricos. O exercício reutiliza variáveis e `print()` aprendidos nas etapas anteriores."
      },
      {
        "title": "Calcule quanto sobra após uma subtração",
        "guide": [
          "Guarde `12` em `quantidade` e `4` em `usados`.",
          "Subtraia `usados` de `quantidade` com `-` e guarde em `restante`.",
          "Mostre o resultado."
        ],
        "expected": "Devem restar `8`.",
        "solution": "quantidade = 12\nusados = 4\nrestante = quantidade - usados\nprint(restante)",
        "explanation": "O operador `-` calcula a diferença entre os valores. A variável `restante` recebe o resultado da expressão."
      },
      {
        "title": "Calcule o total de itens em grupos iguais",
        "guide": [
          "Guarde `6` em `caixas` e `4` em `itens_por_caixa`.",
          "Multiplique os valores com `*`.",
          "Mostre o total de itens."
        ],
        "expected": "Se há 6 caixas com 4 itens cada, o total é `24`.",
        "solution": "caixas = 6\nitens_por_caixa = 4\ntotal = caixas * itens_por_caixa\nprint(total)",
        "explanation": "`*` multiplica os dois valores. A variável recebe a quantidade total calculada."
      },
      {
        "title": "Divida uma conta igualmente",
        "guide": [
          "Guarde `24` em `valor_total` e `3` em `pessoas`.",
          "Use `/` para dividir o valor total pelo número de pessoas.",
          "Mostre o valor que cabe a cada pessoa."
        ],
        "expected": "A divisão com `/` deve mostrar `8.0`.",
        "solution": "valor_total = 24\npessoas = 3\nparte = valor_total / pessoas\nprint(parte)",
        "explanation": "O operador `/` faz uma divisão comum e produz um resultado do tipo `float`, mesmo quando a divisão é exata entre inteiros."
      },
      {
        "title": "Calcule uma potência",
        "guide": [
          "Guarde `3` em `base` e `2` em `expoente`.",
          "Use `**` para elevar a base ao expoente.",
          "Mostre o resultado."
        ],
        "expected": "`3 ** 2` resulta em `9`.",
        "solution": "base = 3\nexpoente = 2\nresultado = base ** expoente\nprint(resultado)",
        "explanation": "Em Python, `**` é o operador de potência. Não confunda com `^`, que não representa potência em Python."
      },
      {
        "title": "Separe grupos e descubra o resto",
        "guide": [
          "Guarde `17` em `total` e `5` em `por_grupo`.",
          "Use `//` para descobrir quantos grupos completos cabem.",
          "Use `%` para descobrir quantos itens sobram.",
          "Mostre os dois resultados."
        ],
        "expected": "Cabem `3` grupos completos e sobram `2` itens.",
        "solution": "total = 17\npor_grupo = 5\ngrupo_completo = total // por_grupo\nsobra = total % por_grupo\nprint(grupo_completo)\nprint(sobra)",
        "explanation": "`//` calcula a divisão inteira, e `%` calcula o resto. Para valores positivos, 17 dividido em grupos de 5 forma três grupos completos e deixa dois itens."
      },
      {
        "title": "Calcule um desconto percentual",
        "guide": [
          "Guarde `80` em `preco` e `15` em `percentual`.",
          "Calcule `preco * percentual / 100` para obter o valor do desconto.",
          "Subtraia o desconto do preço original e mostre o valor final."
        ],
        "expected": "O desconto é `12.0` e o preço final é `68.0`.",
        "solution": "preco = 80\npercentual = 15\ndesconto = preco * percentual / 100\npreco_final = preco - desconto\nprint(desconto)\nprint(preco_final)",
        "explanation": "A multiplicação pelo percentual seguida de divisão por 100 calcula o desconto. Depois, `-` subtrai esse valor do preço original."
      },
      {
        "title": "Calcule a média de duas notas",
        "guide": [
          "Guarde `7` em `nota1` e `9` em `nota2`.",
          "Some as notas e coloque a soma entre parênteses.",
          "Divida a soma por `2` e mostre a média."
        ],
        "expected": "A média deve ser `8.0`.",
        "solution": "nota1 = 7\nnota2 = 9\nmedia = (nota1 + nota2) / 2\nprint(media)",
        "explanation": "Os parênteses deixam claro que primeiro somamos as notas; depois dividimos a soma por 2. Eles evitam que a divisão aconteça antes da adição."
      },
      {
        "title": "Compare valores",
        "guide": [
          "Guarde `75` em `preco`.",
          "Use `==`, `!=`, `<` e `>=` em comparações envolvendo `preco`.",
          "Mostre cada resultado lógico com `print()`."
        ],
        "expected": "As comparações `preco == 75`, `preco != 80`, `preco < 80` e `preco >= 75` devem mostrar `True`.",
        "solution": "preco = 75\nprint(preco == 75)\nprint(preco != 80)\nprint(preco < 80)\nprint(preco >= 75)",
        "explanation": "Operadores de comparação produzem `True` ou `False`. `==` testa igualdade; `!=` testa diferença; `<` compara se é menor; `>=` compara se é maior ou igual. `=` continuaria sendo usado para atribuir um valor."
      },
      {
        "title": "Combine condições de uma média",
        "guide": [
          "Guarde `8` em `nota` e `True` em `entregou_atividade`.",
          "Use `and` para verificar se a nota é pelo menos 7 e se a atividade foi entregue.",
          "Use `or` para verificar se a nota é pelo menos 9 ou se a atividade foi entregue.",
          "Use `not` para inverter o valor de `entregou_atividade` e mostre os três resultados."
        ],
        "expected": "Os resultados devem ser `True`, `True` e `False`, nessa ordem.",
        "solution": "nota = 8\nentregou_atividade = True\natingiu_meta = nota >= 7 and entregou_atividade\nrecebeu_reconhecimento = nota >= 9 or entregou_atividade\nnao_entregou = not entregou_atividade\nprint(atingiu_meta)\nprint(recebeu_reconhecimento)\nprint(nao_entregou)",
        "explanation": "`and` exige que as duas partes sejam verdadeiras; `or` exige que pelo menos uma seja verdadeira; `not` inverte um valor lógico. As comparações `nota >= 7` e `nota >= 9` são avaliadas antes de serem combinadas."
      }
    ]
  },
  "6": {
    "title": "Condicionais",
    "exercises": [
      {
        "title": "Confira se há estoque",
        "guide": [
          "Crie a variável `quantidade` com o valor `4`.",
          "Use `if` para verificar se a quantidade é maior que zero.",
          "Mostre a mensagem indicada quando a condição for verdadeira."
        ],
        "expected": "A saída é: `Há unidades disponíveis.`",
        "solution": "quantidade = 4\nif quantidade > 0:\n    print(\"Há unidades disponíveis.\")",
        "explanation": "O bloco indentado após `if` só é executado quando a comparação é verdadeira. Como 4 é maior que zero, a mensagem aparece."
      },
      {
        "title": "Veja se a sala está vazia",
        "guide": [
          "Defina `pessoas` com o valor `0`.",
          "Use `if` para testar se o valor é maior que zero.",
          "Use `else` para mostrar uma mensagem quando não houver pessoas."
        ],
        "expected": "A saída é: `A sala está vazia.`",
        "solution": "pessoas = 0\nif pessoas > 0:\n    print(\"Há pessoas na sala.\")\nelse:\n    print(\"A sala está vazia.\")",
        "explanation": "`else` oferece o caminho alternativo quando a condição do `if` é falsa. Com zero pessoas, esse é o caminho executado."
      },
      {
        "title": "Classifique a temperatura",
        "guide": [
          "Guarde `18` em `temperatura`.",
          "Use `if` para identificar valores acima de 25.",
          "Use `elif` para valores acima de 15 e `else` para os demais."
        ],
        "expected": "A saída é: `Temperatura amena.`",
        "solution": "temperatura = 18\nif temperatura > 25:\n    print(\"Está quente.\")\nelif temperatura > 15:\n    print(\"Temperatura amena.\")\nelse:\n    print(\"Está frio.\")",
        "explanation": "Python testa as condições em ordem. 18 não é maior que 25, mas é maior que 15, então o bloco de `elif` é escolhido."
      },
      {
        "title": "Escolha uma faixa de pontuação",
        "guide": [
          "Defina `pontos` como `72`.",
          "Use `if`, `elif` e `else` para separar pontuação de 80 ou mais, de 50 a 79 e abaixo de 50.",
          "Mostre uma mensagem diferente para cada faixa."
        ],
        "expected": "A saída é: `Faixa intermediária.`",
        "solution": "pontos = 72\nif pontos >= 80:\n    print(\"Faixa alta.\")\nelif pontos >= 50:\n    print(\"Faixa intermediária.\")\nelse:\n    print(\"Faixa inicial.\")",
        "explanation": "A primeira condição que resulta em verdadeiro determina o caminho. 72 não alcança 80, mas é pelo menos 50."
      },
      {
        "title": "Verifique o horário do museu",
        "guide": [
          "Guarde a hora `17` em `hora`.",
          "Considere aberto o museu das 9 às 17, incluindo os dois limites.",
          "Use `if` e `else` para mostrar se está aberto ou fechado."
        ],
        "expected": "A saída é: `Museu aberto.`",
        "solution": "hora = 17\nif hora >= 9 and hora <= 17:\n    print(\"Museu aberto.\")\nelse:\n    print(\"Museu fechado.\")",
        "explanation": "`and` combina as duas comparações: a hora precisa ser pelo menos 9 e no máximo 17. A hora 17 satisfaz ambas."
      },
      {
        "title": "Aplique uma tarifa por idade",
        "guide": [
          "Defina `idade` com o valor `12`.",
          "Use `if` para idade menor que 6, `elif` para idade menor que 18 e `else` para as demais.",
          "Mostre a tarifa correspondente."
        ],
        "expected": "A saída é: `Tarifa jovem: R$ 10.`",
        "solution": "idade = 12\nif idade < 6:\n    print(\"Entrada gratuita.\")\nelif idade < 18:\n    print(\"Tarifa jovem: R$ 10.\")\nelse:\n    print(\"Tarifa adulta: R$ 20.\")",
        "explanation": "Como 12 não é menor que 6, Python verifica o `elif`. A idade é menor que 18, então é escolhida a tarifa jovem."
      },
      {
        "title": "Decida o frete",
        "guide": [
          "Guarde `total_compra = 120` e `frete_gratis = False`.",
          "Use `if` para oferecer frete grátis quando o total for pelo menos 100 ou a variável booleana for verdadeira.",
          "Use `else` para mostrar o valor do frete nos outros casos."
        ],
        "expected": "A saída é: `Frete grátis.`",
        "solution": "total_compra = 120\nfrete_gratis = False\nif total_compra >= 100 or frete_gratis:\n    print(\"Frete grátis.\")\nelse:\n    print(\"Frete: R$ 15.\")",
        "explanation": "Com `or`, basta uma das condições ser verdadeira. O total de 120 alcança o limite, mesmo que `frete_gratis` seja `False`."
      },
      {
        "title": "Escolha uma mensagem para o dia",
        "guide": [
          "Defina `dia` com o texto `sábado`.",
          "Use `if` para reconhecer `sábado` e `elif` para reconhecer `domingo`.",
          "Use `else` para qualquer outro texto e mostre a mensagem do caminho escolhido."
        ],
        "expected": "A saída é: `Dia de descanso.`",
        "solution": "dia = \"sábado\"\nif dia == \"sábado\":\n    print(\"Dia de descanso.\")\nelif dia == \"domingo\":\n    print(\"Dia de descanso.\")\nelse:\n    print(\"Dia útil.\")",
        "explanation": "`==` compara textos. Como `dia` é exatamente `sábado`, o primeiro bloco é executado e o restante da cadeia é ignorado."
      },
      {
        "title": "Confira a temperatura segura",
        "guide": [
          "Defina `temperatura` como `38.2`.",
          "Use `if` para valores menores que 36 e `elif` para valores maiores que 37.5.",
          "Use `else` para a faixa restante e mostre o aviso adequado."
        ],
        "expected": "A saída é: `Temperatura acima da faixa.`",
        "solution": "temperatura = 38.2\nif temperatura < 36:\n    print(\"Temperatura abaixo da faixa.\")\nelif temperatura > 37.5:\n    print(\"Temperatura acima da faixa.\")\nelse:\n    print(\"Temperatura dentro da faixa.\")",
        "explanation": "A comparação com 36 é falsa e a comparação com 37.5 é verdadeira. `elif` permite verificar outro caminho apenas se o primeiro não foi escolhido."
      },
      {
        "title": "Selecione uma bebida pelo número",
        "guide": [
          "Guarde o número `2` em `opcao`.",
          "Use `if` para a opção 1 e `elif` para a opção 2.",
          "Use `else` para qualquer outro número e mostre a bebida escolhida."
        ],
        "expected": "A saída é: `Você escolheu chá.`",
        "solution": "opcao = 2\nif opcao == 1:\n    print(\"Você escolheu água.\")\nelif opcao == 2:\n    print(\"Você escolheu chá.\")\nelse:\n    print(\"Opção não disponível.\")",
        "explanation": "A cadeia `if`/`elif`/`else` separa opções mutuamente exclusivas. Como `opcao` vale 2, o caminho correspondente ao chá é executado."
      }
    ]
  },
  "7": {
    "title": "Repetições",
    "exercises": [
      {
        "title": "Conte até cinco",
        "guide": [
          "Use `for` com `range()` para repetir uma instrução cinco vezes.",
          "Mostre o contador em cada repetição e execute o programa."
        ],
        "expected": "Aparecem cinco linhas, com os números `0`, `1`, `2`, `3` e `4`, nessa ordem.",
        "solution": "for numero in range(5):\n    print(numero)",
        "explanation": "`range(5)` fornece os números de 0 até 4. O `for` executa o bloco uma vez para cada número."
      },
      {
        "title": "Mostre os números de uma faixa",
        "guide": [
          "Crie um `for` que percorra `range(3, 7)`.",
          "Mostre o número atual em cada repetição."
        ],
        "expected": "Aparecem quatro linhas: `3`, `4`, `5` e `6`, nessa ordem. O limite final `7` não aparece.",
        "solution": "for numero in range(3, 7):\n    print(numero)",
        "explanation": "Com início e fim informados, `range(3, 7)` começa em 3 e para antes de 7."
      },
      {
        "title": "Conte de dois em dois",
        "guide": [
          "Use `range()` com início 2, limite 9 e passo 2 dentro de um `for`.",
          "Mostre o valor produzido em cada repetição."
        ],
        "expected": "Aparecem quatro linhas: `2`, `4`, `6` e `8`, nessa ordem. O próximo valor, 10, não aparece porque ultrapassa o limite 9.",
        "solution": "for numero in range(2, 9, 2):\n    print(numero)",
        "explanation": "O terceiro argumento de `range()` define o passo. Somar 2 começa em 2 e produz valores menores que 9."
      },
      {
        "title": "Some uma contagem",
        "guide": [
          "Comece com `total = 0`.",
          "Use `for` e `range(1, 5)` para somar os números ao total.",
          "Mostre o total depois que o laço terminar."
        ],
        "expected": "O programa mostra `10`, que é a soma de 1, 2, 3 e 4.",
        "solution": "total = 0\nfor numero in range(1, 5):\n    total = total + numero\nprint(total)",
        "explanation": "O laço visita cada número de 1 a 4 e o adiciona ao valor acumulado em `total`. A exibição ocorre depois das repetições."
      },
      {
        "title": "Repita enquanto houver passos",
        "guide": [
          "Defina `passo = 1` antes do laço.",
          "Use `while passo <= 4` para mostrar o passo atual.",
          "Aumente `passo` em 1 dentro do laço para que a condição deixe de ser verdadeira."
        ],
        "expected": "Aparecem quatro linhas: `1`, `2`, `3` e `4`. O laço termina quando `passo` chega a 5.",
        "solution": "passo = 1\nwhile passo <= 4:\n    print(passo)\n    passo = passo + 1",
        "explanation": "`while` repete o bloco enquanto sua condição for verdadeira. Atualizar `passo` faz a contagem avançar e garante a parada."
      },
      {
        "title": "Pare ao alcançar o limite",
        "guide": [
          "Inicie `numero` em 1 e repita com `while numero <= 6`.",
          "Mostre o número atual em cada volta.",
          "Use `break` quando o número for 4; nos demais casos, avance a contagem em 1."
        ],
        "expected": "Aparecem `1`, `2`, `3` e `4`, cada um em uma linha. O laço termina assim que mostra `4`.",
        "solution": "numero = 1\nwhile numero <= 6:\n    print(numero)\n    if numero == 4:\n        break\n    numero = numero + 1",
        "explanation": "`break` encerra imediatamente o laço mais próximo. Por isso, depois de mostrar 4, o programa não continua a contagem."
      },
      {
        "title": "Pule um número específico",
        "guide": [
          "Percorra os números de 1 a 5 usando `for` e `range(1, 6)`.",
          "Quando o número for 3, use `continue`.",
          "Mostre os outros números."
        ],
        "expected": "Aparecem quatro linhas: `1`, `2`, `4` e `5`. O número `3` é pulado.",
        "solution": "for numero in range(1, 6):\n    if numero == 3:\n        continue\n    print(numero)",
        "explanation": "`continue` pula o restante do bloco nesta volta e passa à próxima repetição; ele não encerra o `for`."
      },
      {
        "title": "Deixe uma volta sem ação",
        "guide": [
          "Percorra de 1 a 3 com `for` e `range(1, 4)`.",
          "Inclua `pass` quando o número for 2.",
          "Mostre o número depois dessa condição."
        ],
        "expected": "Aparecem três linhas: `1`, `2` e `3`, nessa ordem.",
        "solution": "for numero in range(1, 4):\n    if numero == 2:\n        pass\n    print(numero)",
        "explanation": "`pass` não executa uma ação; ele permite que a estrutura fique válida enquanto o laço continua. Como não pula a volta, 2 também é mostrado."
      },
      {
        "title": "Conte os caracteres de um texto",
        "guide": [
          "Use o texto fixo `sol` e comece um contador em zero.",
          "Percorra cada caractere de `texto` com `for`.",
          "Aumente o contador em 1 por caractere e mostre-o ao final."
        ],
        "expected": "O programa mostra `3`, pois `sol` tem três caracteres.",
        "solution": "texto = \"sol\"\nquantidade = 0\nfor caractere in texto:\n    quantidade = quantidade + 1\nprint(quantidade)",
        "explanation": "O `for` percorre os caracteres do texto, um por vez. O contador aumenta em cada volta, sem precisar conhecer a posição de cada caractere."
      },
      {
        "title": "Encerre uma contagem com uma regra",
        "guide": [
          "Comece com `tentativa = 1` e crie um laço `while tentativa <= 5`.",
          "Se a tentativa for 3, mostre `Regra atingida` e encerre com `break`.",
          "Caso contrário, mostre o número e aumente a tentativa em 1."
        ],
        "expected": "Aparecem, nesta ordem, `1`, `2` e `Regra atingida`. O laço para ao atingir a tentativa 3.",
        "solution": "tentativa = 1\nwhile tentativa <= 5:\n    if tentativa == 3:\n        print(\"Regra atingida\")\n        break\n    print(tentativa)\n    tentativa = tentativa + 1",
        "explanation": "A condição do `while` permite a contagem até 5, mas a regra interna encerra o laço antes. `break` é útil quando uma situação pede parada imediata."
      }
    ]
  },
  "8": {
    "title": "Coleções",
    "exercises": [
      {
        "title": "Guarde materiais na mochila",
        "guide": [
          "Crie a lista `mochila` com os textos `caderno` e `estojo`.",
          "Use `append()` para acrescentar `garrafa` ao final da lista.",
          "Mostre a lista completa com `print()`."
        ],
        "expected": "A lista exibida é `['caderno', 'estojo', 'garrafa']`.",
        "solution": "mochila = [\"caderno\", \"estojo\"]\nmochila.append(\"garrafa\")\nprint(mochila)",
        "explanation": "Uma lista reúne vários valores em uma sequência que pode ser alterada. `append()` acrescenta um novo valor ao final."
      },
      {
        "title": "Retire o último ingresso",
        "guide": [
          "Monte `ingressos` com os números `101`, `102` e `103`, nessa ordem.",
          "Use `pop()` sem índice para retirar o último número e guarde-o em `retirado`.",
          "Mostre o número retirado e a lista que restou."
        ],
        "expected": "Aparecem `103` e, em seguida, `[101, 102]`.",
        "solution": "ingressos = [101, 102, 103]\nretirado = ingressos.pop()\nprint(retirado)\nprint(ingressos)",
        "explanation": "Sem um índice, `pop()` remove e devolve o último elemento da lista. Por isso, o valor removido pode ser guardado e a lista fica menor."
      },
      {
        "title": "Organize uma sequência de etapas",
        "guide": [
          "Crie a tupla `etapas` com os textos `planejar`, `escrever` e `revisar`, nessa ordem.",
          "Mostre a tupla e depois mostre o valor na posição `1`.",
          "Lembre-se de que a primeira posição de uma sequência é `0`."
        ],
        "expected": "A tupla é `('planejar', 'escrever', 'revisar')` e o valor na posição `1` é `escrever`.",
        "solution": "etapas = (\"planejar\", \"escrever\", \"revisar\")\nprint(etapas)\nprint(etapas[1])",
        "explanation": "Tuplas, assim como listas, guardam valores em uma ordem. A tupla é adequada para representar esta sequência fixa; seus elementos são acessados por posição, começando em zero."
      },
      {
        "title": "Consulte campos de um livro",
        "guide": [
          "Crie o dicionário `livro` com os campos `titulo` igual a `Mar aberto` e `ano` igual a `2022`.",
          "Use `keys()` para obter os nomes dos campos.",
          "Mostre esses nomes convertidos em lista com `list()`."
        ],
        "expected": "A lista exibida é `['titulo', 'ano']`.",
        "solution": "livro = {\"titulo\": \"Mar aberto\", \"ano\": 2022}\ncampos = list(livro.keys())\nprint(campos)",
        "explanation": "Um dicionário associa chaves a valores. `keys()` fornece as chaves, e `list()` permite exibi-las como uma lista comum."
      },
      {
        "title": "Leia produtos e quantidades",
        "guide": [
          "Monte `estoque` com `caneta` associada a `4` e `bloco` associada a `2`.",
          "Use `items()` para obter os pares de chave e valor do dicionário.",
          "Mostre os pares convertidos em lista."
        ],
        "expected": "Aparece `[('caneta', 4), ('bloco', 2)]`.",
        "solution": "estoque = {\"caneta\": 4, \"bloco\": 2}\npares = list(estoque.items())\nprint(pares)",
        "explanation": "`items()` fornece cada par formado por uma chave e seu valor. Ao convertê-los em lista, os pares aparecem como tuplas na ordem de inserção."
      },
      {
        "title": "Una ingredientes disponíveis",
        "guide": [
          "Crie o conjunto `salada` com `alface` e `tomate`.",
          "Crie o conjunto `sopa` com `cenoura` e `tomate`.",
          "Use `union()` para obter todos os ingredientes sem duplicatas e mostre o resultado."
        ],
        "expected": "O conjunto resultante contém exatamente `alface`, `tomate` e `cenoura`; a ordem de exibição pode variar.",
        "solution": "salada = {\"alface\", \"tomate\"}\nsopa = {\"cenoura\", \"tomate\"}\ntodos = salada.union(sopa)\nprint(todos)",
        "explanation": "Conjuntos guardam valores únicos, sem uma ordem garantida. `union()` reúne os elementos dos dois conjuntos e mantém apenas uma ocorrência de `tomate`."
      },
      {
        "title": "Monte uma lista de paradas",
        "guide": [
          "Comece a lista `paradas` com `museu` e `praça`.",
          "Acrescente `mercado` usando `append()` e depois `biblioteca` usando outro `append()`.",
          "Mostre a lista para conferir a ordem das paradas."
        ],
        "expected": "Aparece `['museu', 'praça', 'mercado', 'biblioteca']`.",
        "solution": "paradas = [\"museu\", \"praça\"]\nparadas.append(\"mercado\")\nparadas.append(\"biblioteca\")\nprint(paradas)",
        "explanation": "Cada chamada de `append()` adiciona um elemento no fim da lista. A lista mantém a ordem em que as paradas foram incluídas."
      },
      {
        "title": "Atualize a fila de livros",
        "guide": [
          "Crie `fila` com os livros `A ilha` e `O farol`, nessa ordem.",
          "Use `pop(0)` para retirar o primeiro livro e guarde-o em `atendido`.",
          "Mostre o livro atendido e a fila restante."
        ],
        "expected": "Aparecem `A ilha` e, em seguida, `['O farol']`.",
        "solution": "fila = [\"A ilha\", \"O farol\"]\natendido = fila.pop(0)\nprint(atendido)\nprint(fila)",
        "explanation": "`pop(0)` remove e devolve o elemento que está na posição zero. A lista continua na mesma ordem, mas sem o primeiro livro."
      },
      {
        "title": "Confira o cadastro de uma planta",
        "guide": [
          "Crie o dicionário `planta` com `nome` igual a `manjericão` e `local` igual a `janela`.",
          "Use `items()` e converta o resultado em lista.",
          "Mostre a lista de pares."
        ],
        "expected": "Aparece `[('nome', 'manjericão'), ('local', 'janela')]`.",
        "solution": "planta = {\"nome\": \"manjericão\", \"local\": \"janela\"}\nprint(list(planta.items()))",
        "explanation": "Cada item de um dicionário reúne uma chave e o valor correspondente. `items()` permite conferir os dois lados de cada associação."
      },
      {
        "title": "Reúna dias de atendimento",
        "guide": [
          "Crie `dias_loja` com `terça` e `quinta`.",
          "Crie `dias_oficina` com `quinta` e `sábado`.",
          "Use `union()` para criar um conjunto com todos os dias e mostre-o."
        ],
        "expected": "O conjunto contém exatamente `terça`, `quinta` e `sábado`; a ordem de exibição pode variar.",
        "solution": "dias_loja = {\"terça\", \"quinta\"}\ndias_oficina = {\"quinta\", \"sábado\"}\ndias_abertos = dias_loja.union(dias_oficina)\nprint(dias_abertos)",
        "explanation": "A união combina os valores dos dois conjuntos. Como conjuntos não repetem elementos, `quinta` aparece uma única vez no resultado."
      }
    ]
  },
  "9": {
    "title": "Funções",
    "exercises": [
      {
        "title": "Crie uma saudação reutilizável",
        "guide": [
          "Defina uma função chamada `saudar` que receba um nome.",
          "Dentro dela, mostre `Olá,` seguido do nome recebido.",
          "Chame a função com o valor `Lia`."
        ],
        "expected": "A saída deve ser: `Olá, Lia`.",
        "solution": "def saudar(nome):\n    print(\"Olá,\", nome)\n\nsaudar(\"Lia\")",
        "explanation": "`def` cria um bloco com nome. Ao chamar `saudar`, o Python executa o bloco usando `Lia` como valor de `nome`."
      },
      {
        "title": "Devolva o dobro",
        "guide": [
          "Defina `dobrar` para receber um número.",
          "Use `return` para devolver esse número multiplicado por 2.",
          "Chame a função com `7` e mostre o valor devolvido."
        ],
        "expected": "O programa deve mostrar `14`.",
        "solution": "def dobrar(numero):\n    return numero * 2\n\nresultado = dobrar(7)\nprint(resultado)",
        "explanation": "`return` entrega o resultado da função ao trecho que a chamou; por isso ele pode ser guardado em `resultado` e exibido depois."
      },
      {
        "title": "Calcule o preço com desconto",
        "guide": [
          "Crie `preco_com_desconto` com dois parâmetros: preço e desconto.",
          "Devolva o preço menos o desconto, sem exibir nada dentro da função.",
          "Use os valores `50` e `8` e mostre o resultado."
        ],
        "expected": "O valor final exibido deve ser `42`.",
        "solution": "def preco_com_desconto(preco, desconto):\n    return preco - desconto\n\nfinal = preco_com_desconto(50, 8)\nprint(final)",
        "explanation": "A função recebe os dois dados por parâmetros, calcula e devolve o resultado. Separar o cálculo da exibição facilita reutilizá-lo."
      },
      {
        "title": "Monte uma etiqueta",
        "guide": [
          "Defina `criar_etiqueta` com os parâmetros `produto` e `quantidade`.",
          "Devolva uma frase que reúna esses valores, convertendo a quantidade para texto com `str()`.",
          "Chame a função com `Caderno` e `3` e mostre o texto devolvido."
        ],
        "expected": "Deve aparecer: `Caderno: 3 unidades`.",
        "solution": "def criar_etiqueta(produto, quantidade):\n    return produto + \": \" + str(quantidade) + \" unidades\"\n\netiqueta = criar_etiqueta(\"Caderno\", 3)\nprint(etiqueta)",
        "explanation": "A função combina valores de tipos diferentes numa frase. `str()` transforma a quantidade numérica em texto para permitir a junção."
      },
      {
        "title": "Escolha uma operação com lambda",
        "guide": [
          "Atribua a `somar` uma função curta criada com `lambda` e dois parâmetros.",
          "Faça essa função devolver a soma dos parâmetros.",
          "Chame-a com `4` e `6` e mostre o resultado."
        ],
        "expected": "O resultado exibido deve ser `10`.",
        "solution": "somar = lambda primeiro, segundo: primeiro + segundo\nprint(somar(4, 6))",
        "explanation": "`lambda` cria uma função pequena de uma expressão. Ela recebe os dois argumentos e devolve o valor calculado."
      },
      {
        "title": "Calcule a área de um retângulo",
        "guide": [
          "Crie `area_retangulo` com os parâmetros `largura` e `altura`.",
          "Devolva a multiplicação entre as medidas.",
          "Chame a função com `5` e `3` e mostre o resultado."
        ],
        "expected": "A área exibida deve ser `15`.",
        "solution": "def area_retangulo(largura, altura):\n    return largura * altura\n\nprint(area_retangulo(5, 3))",
        "explanation": "A função nomeia o cálculo da área. Ela pode ser chamada novamente com outras medidas sem copiar a expressão."
      },
      {
        "title": "Some uma quantidade variável de valores",
        "guide": [
          "Defina `somar_todos` usando `*valores` como parâmetro.",
          "Comece com um total igual a zero e some cada valor recebido usando um `for`.",
          "Devolva o total e teste com `2`, `3` e `5`."
        ],
        "expected": "A chamada com `2`, `3` e `5` deve devolver e mostrar `10`.",
        "solution": "def somar_todos(*valores):\n    total = 0\n    for valor in valores:\n        total = total + valor\n    return total\n\nprint(somar_todos(2, 3, 5))",
        "explanation": "`*valores` reúne os argumentos posicionais recebidos numa tupla. A função percorre essa tupla e devolve a soma."
      },
      {
        "title": "Conte itens recebidos",
        "guide": [
          "Defina `contar_itens` com o parâmetro `*itens`.",
          "Devolva o resultado de `len(itens)`, sem precisar percorrer os valores.",
          "Chame a função com `maçã`, `pera` e `uva` e mostre o resultado."
        ],
        "expected": "A função deve mostrar `3`, pois foram passados três itens.",
        "solution": "def contar_itens(*itens):\n    return len(itens)\n\nprint(contar_itens(\"maçã\", \"pera\", \"uva\"))",
        "explanation": "O parâmetro com `*` agrupa qualquer quantidade de argumentos posicionais numa tupla. `len()` conta quantos foram recebidos."
      },
      {
        "title": "Monte um resumo com opções nomeadas",
        "guide": [
          "Defina `mostrar_perfil` com `**dados` como parâmetro.",
          "Mostre os valores das chaves `nome` e `cidade` do dicionário `dados`.",
          "Chame a função nomeando `nome` como `Caio` e `cidade` como `Niterói`."
        ],
        "expected": "Devem aparecer duas linhas: `Caio` e depois `Niterói`.",
        "solution": "def mostrar_perfil(**dados):\n    print(dados[\"nome\"])\n    print(dados[\"cidade\"])\n\nmostrar_perfil(nome=\"Caio\", cidade=\"Niterói\")",
        "explanation": "`**dados` reúne argumentos nomeados num dicionário. A função acessa cada valor pela chave correspondente."
      },
      {
        "title": "Personalize uma mensagem com opções",
        "guide": [
          "Defina `criar_mensagem` com `**opcoes` para receber dados nomeados.",
          "Devolva uma frase que use os valores `destinatario` e `assunto` do dicionário.",
          "Chame a função com `destinatario=\"Bia\"` e `assunto=\"Python\"` e mostre o retorno."
        ],
        "expected": "Deve aparecer: `Olá, Bia! Seu assunto é Python.`.",
        "solution": "def criar_mensagem(**opcoes):\n    return \"Olá, \" + opcoes[\"destinatario\"] + \"! Seu assunto é \" + opcoes[\"assunto\"] + \".\"\n\nmensagem = criar_mensagem(destinatario=\"Bia\", assunto=\"Python\")\nprint(mensagem)",
        "explanation": "`**opcoes` transforma argumentos nomeados num dicionário, e `return` devolve a mensagem pronta para quem chamou a função."
      }
    ]
  },
  "10": {
    "title": "Tratamento de erros",
    "exercises": [
      {
        "title": "Proteja uma conversão",
        "guide": [
          "Tente converter o texto ``quatorze`` para inteiro dentro de um bloco `try`.",
          "Use `except ValueError` para mostrar uma mensagem quando o texto não representar um inteiro."
        ],
        "expected": "O programa não encerra com erro e mostra: `Não foi possível converter para inteiro.`.",
        "solution": "try:\n    quantidade = int(\"quatorze\")\n    print(quantidade)\nexcept ValueError:\n    print(\"Não foi possível converter para inteiro.\")",
        "explanation": "A conversão de um texto incompatível gera `ValueError`. O bloco `except` captura esse tipo de erro e permite dar uma resposta clara em vez de interromper o programa."
      },
      {
        "title": "Separe sucesso e falha",
        "guide": [
          "Converta o texto ``27`` para inteiro dentro de `try`.",
          "Mostre o valor convertido no bloco `else`, que só roda se não houver erro.",
          "Inclua `except ValueError` para tratar uma eventual conversão inválida."
        ],
        "expected": "Como ``27`` é um inteiro válido, aparece somente `Número recebido: 27`.",
        "solution": "try:\n    numero = int(\"27\")\nexcept ValueError:\n    print(\"Entrada inválida.\")\nelse:\n    print(\"Número recebido:\", numero)",
        "explanation": "O bloco `else` de um `try` executa apenas quando as instruções do `try` terminam sem exceção. Assim, o caminho de sucesso fica separado do tratamento de falha."
      },
      {
        "title": "Finalize uma tentativa",
        "guide": [
          "Tente converter ``4.5`` para inteiro.",
          "Trate `ValueError` com uma mensagem de entrada inválida.",
          "Use `finally` para mostrar uma mensagem que apareça mesmo quando ocorre erro."
        ],
        "expected": "Aparecem, nesta ordem, `A conversão falhou.` e `Fim da tentativa.`.",
        "solution": "try:\n    valor = int(\"4.5\")\n    print(valor)\nexcept ValueError:\n    print(\"A conversão falhou.\")\nfinally:\n    print(\"Fim da tentativa.\")",
        "explanation": "O texto decimal não pode ser convertido diretamente por `int()`, então o `except` é executado. O bloco `finally` roda ao final tanto em caso de sucesso quanto de erro."
      },
      {
        "title": "Trate um índice ausente",
        "guide": [
          "Crie a lista `cores` com os valores `azul` e `verde`.",
          "Tente acessar a posição de índice `3`.",
          "Capture `IndexError` e mostre uma mensagem útil."
        ],
        "expected": "A lista tem índices `0` e `1`; o programa mostra `Essa posição não existe na lista.` sem encerrar com erro.",
        "solution": "cores = [\"azul\", \"verde\"]\ntry:\n    print(cores[3])\nexcept IndexError:\n    print(\"Essa posição não existe na lista.\")",
        "explanation": "A tentativa de acessar uma posição que não existe gera `IndexError`. Capturar essa exceção permite informar o problema sem deixar que ele interrompa o programa."
      },
      {
        "title": "Rejeite uma idade inválida",
        "guide": [
          "Crie uma função `validar_idade` que receba a idade como número.",
          "Use `raise ValueError` se a idade for menor que zero.",
          "Chame a função com `-2` dentro de `try` e mostre a mensagem no `except`."
        ],
        "expected": "A chamada é recusada e aparece: `A idade não pode ser negativa.`.",
        "solution": "def validar_idade(idade):\n    if idade < 0:\n        raise ValueError(\"A idade não pode ser negativa.\")\n    return idade\n\ntry:\n    validar_idade(-2)\nexcept ValueError as erro:\n    print(erro)",
        "explanation": "`raise` permite sinalizar explicitamente uma condição inválida. A chamada coloca o texto da validação em uma exceção `ValueError`, que o `except` trata."
      },
      {
        "title": "Valide um campo obrigatório",
        "guide": [
          "Crie a função `validar_nome` para receber um texto.",
          "Use `raise ValueError` se o texto estiver vazio.",
          "Teste a função com texto vazio e capture a exceção para exibir o aviso."
        ],
        "expected": "Para o texto vazio, aparece `O nome não pode ficar vazio.`.",
        "solution": "def validar_nome(nome):\n    if len(nome) == 0:\n        raise ValueError(\"O nome não pode ficar vazio.\")\n    return nome\n\ntry:\n    validar_nome(\"\")\nexcept ValueError as erro:\n    print(erro)",
        "explanation": "A função verifica uma regra simples antes de aceitar o valor. `raise ValueError` interrompe aquela chamada com uma mensagem que pode ser tratada pelo código que a chamou."
      },
      {
        "title": "Confirme uma regra com assert",
        "guide": [
          "Guarde `6` em `tentativas`.",
          "Use `assert` para confirmar que o valor é maior que zero.",
          "Mostre uma confirmação depois do teste."
        ],
        "expected": "A condição é verdadeira e o programa mostra `Quantidade válida: 6`.",
        "solution": "tentativas = 6\nassert tentativas > 0\nprint(\"Quantidade válida:\", tentativas)",
        "explanation": "`assert` verifica se uma condição é verdadeira. Se fosse falsa, Python levantaria `AssertionError`; neste exemplo o valor positivo faz o programa seguir."
      },
      {
        "title": "Mostre uma falha de assert",
        "guide": [
          "Guarde `0` em `estoque`.",
          "Dentro de `try`, use `assert estoque > 0` com uma mensagem explicativa.",
          "Capture `AssertionError` e mostre a mensagem recebida."
        ],
        "expected": "A condição é falsa, então aparece `O estoque precisa ser positivo.` e o programa continua sem erro não tratado.",
        "solution": "estoque = 0\ntry:\n    assert estoque > 0, \"O estoque precisa ser positivo.\"\nexcept AssertionError as erro:\n    print(erro)",
        "explanation": "Quando a condição de `assert` é falsa, Python levanta `AssertionError`. O `except` captura especificamente essa exceção e apresenta a mensagem definida no teste."
      },
      {
        "title": "Converta e valide o limite",
        "guide": [
          "Dentro de `try`, converta ``150`` para inteiro.",
          "Use `raise ValueError` se o número ultrapassar `120`.",
          "Trate `ValueError` com uma mensagem para o usuário."
        ],
        "expected": "O texto é convertido, mas o limite é excedido; aparece `O valor máximo permitido é 120.`.",
        "solution": "try:\n    valor = int(\"150\")\n    if valor > 120:\n        raise ValueError(\"O valor máximo permitido é 120.\")\nexcept ValueError as erro:\n    print(erro)",
        "explanation": "A conversão e a regra de limite podem falhar com `ValueError`. A exceção criada com `raise` segue para o mesmo `except`, concentrando o tratamento das duas situações."
      },
      {
        "title": "Combine sucesso e finalização",
        "guide": [
          "Converta o texto ``8`` para inteiro em um bloco `try`.",
          "No bloco `else`, use `assert` para confirmar que o número é positivo e mostre o número aceito.",
          "Use `except` para uma conversão inválida e `finally` para encerrar com uma mensagem."
        ],
        "expected": "Aparecem, nesta ordem, `Valor aceito: 8` e `Validação concluída.`.",
        "solution": "try:\n    valor = int(\"8\")\nexcept ValueError:\n    print(\"Digite um número inteiro válido.\")\nelse:\n    assert valor > 0, \"O valor deve ser positivo.\"\n    print(\"Valor aceito:\", valor)\nfinally:\n    print(\"Validação concluída.\")",
        "explanation": "O `try` tenta converter, o `except` trata conversões inválidas e o `else` executa somente no sucesso. `assert` confere a regra do valor, enquanto `finally` roda ao terminar a tentativa."
      }
    ]
  },
  "11": {
    "title": "Arquivos",
    "exercises": [
      {
        "title": "Registre uma mensagem",
        "guide": [
          "Abra o arquivo `recado.txt` no modo de escrita usando `with open(...)`.",
          "Use `write()` para gravar a frase indicada na solução.",
          "Execute o código e confira o conteúdo salvo no arquivo."
        ],
        "expected": "O arquivo `recado.txt` contém exatamente `Estudar um pouco hoje.`.",
        "solution": "with open(\"recado.txt\", \"w\") as arquivo:\n    arquivo.write(\"Estudar um pouco hoje.\")",
        "explanation": "O modo `w` abre um arquivo para escrita e cria o arquivo se ele ainda não existir. `with` fecha o arquivo ao terminar o bloco."
      },
      {
        "title": "Leia o conteúdo salvo",
        "guide": [
          "Crie `boas_vindas.txt` e grave nele o texto `Bem-vinda, Lia!`.",
          "Abra o mesmo arquivo no modo de leitura dentro de outro bloco `with`.",
          "Use `read()` para obter e mostrar todo o conteúdo."
        ],
        "expected": "O programa mostra `Bem-vinda, Lia!`.",
        "solution": "with open(\"boas_vindas.txt\", \"w\") as arquivo:\n    arquivo.write(\"Bem-vinda, Lia!\")\n\nwith open(\"boas_vindas.txt\", \"r\") as arquivo:\n    texto = arquivo.read()\n    print(texto)",
        "explanation": "`read()` lê todo o conteúdo do arquivo aberto. O modo `r` é usado para leitura, e cada bloco `with` cuida de fechar seu arquivo."
      },
      {
        "title": "Guarde uma nota de estudo",
        "guide": [
          "Abra `nota.txt` no modo `w` dentro de `with`.",
          "Grave a frase `Revisar listas na sexta.` com `write()`.",
          "Abra o arquivo no modo `r` e mostre o resultado de `read()`."
        ],
        "expected": "A saída é `Revisar listas na sexta.` e esse mesmo texto fica salvo em `nota.txt`.",
        "solution": "with open(\"nota.txt\", \"w\") as arquivo:\n    arquivo.write(\"Revisar listas na sexta.\")\n\nwith open(\"nota.txt\", \"r\") as arquivo:\n    print(arquivo.read())",
        "explanation": "A primeira abertura salva texto; a segunda recupera o que foi salvo. Ler após gravar demonstra que o conteúdo permanece no arquivo, não apenas numa variável."
      },
      {
        "title": "Salve duas linhas de agenda",
        "guide": [
          "Abra `agenda.txt` no modo `w`.",
          "Grave `09:00 - leitura` e depois `10:00 - pausa`, incluindo `\\n` entre as linhas.",
          "Leia o arquivo com `read()` e mostre o texto."
        ],
        "expected": "O arquivo tem duas linhas: `09:00 - leitura` e `10:00 - pausa`, nessa ordem; a saída apresenta cada compromisso em sua linha.",
        "solution": "with open(\"agenda.txt\", \"w\") as arquivo:\n    arquivo.write(\"09:00 - leitura\\n10:00 - pausa\")\n\nwith open(\"agenda.txt\", \"r\") as arquivo:\n    print(arquivo.read())",
        "explanation": "O caractere `\\n` representa uma quebra de linha no texto gravado. `read()` devolve o conteúdo com essa quebra, que `print()` exibe em linhas separadas."
      },
      {
        "title": "Leia só a primeira linha",
        "guide": [
          "Crie `avisos.txt` com `Aula às 14h.` na primeira linha e `Levar caderno.` na segunda.",
          "Abra o arquivo para leitura com `with open(...)`.",
          "Use `readline()` e mostre o texto recebido."
        ],
        "expected": "A primeira linha exibida é `Aula às 14h.`; a segunda linha permanece no arquivo, mas não é lida por essa chamada.",
        "solution": "with open(\"avisos.txt\", \"w\") as arquivo:\n    arquivo.write(\"Aula às 14h.\\nLevar caderno.\")\n\nwith open(\"avisos.txt\", \"r\") as arquivo:\n    primeira_linha = arquivo.readline()\n    print(primeira_linha, end=\"\")",
        "explanation": "`readline()` lê uma linha por chamada. A opção `end=\"\"` evita que `print()` acrescente uma quebra extra, pois a linha lida já termina com uma."
      },
      {
        "title": "Confira duas linhas em sequência",
        "guide": [
          "Grave `Pão` e `Leite` em linhas separadas no arquivo `compras.txt`.",
          "Abra o arquivo uma vez para leitura.",
          "Chame `readline()` duas vezes e mostre cada resposta sem adicionar quebras extras."
        ],
        "expected": "São exibidas duas linhas, nesta ordem: `Pão` e `Leite`.",
        "solution": "with open(\"compras.txt\", \"w\") as arquivo:\n    arquivo.write(\"Pão\\nLeite\")\n\nwith open(\"compras.txt\", \"r\") as arquivo:\n    primeira = arquivo.readline()\n    segunda = arquivo.readline()\n    print(primeira, end=\"\")\n    print(segunda, end=\"\")",
        "explanation": "Cada chamada de `readline()` continua de onde a anterior parou. Assim, a primeira captura `Pão` e a segunda captura `Leite`."
      },
      {
        "title": "Mantenha um placar escrito",
        "guide": [
          "Use `with open()` no modo `w` para gravar `Azul: 3` em `placar.txt`.",
          "Abra o arquivo no modo `r` e use `read()` para guardar seu conteúdo em `placar`.",
          "Mostre a frase `Placar atual:` junto do conteúdo lido."
        ],
        "expected": "O programa mostra `Placar atual: Azul: 3`, e `placar.txt` contém `Azul: 3`.",
        "solution": "with open(\"placar.txt\", \"w\") as arquivo:\n    arquivo.write(\"Azul: 3\")\n\nwith open(\"placar.txt\", \"r\") as arquivo:\n    placar = arquivo.read()\n\nprint(\"Placar atual:\", placar)",
        "explanation": "O texto é gravado em um arquivo e depois lido para a variável `placar`. A mensagem final combina um rótulo com o conteúdo recuperado."
      },
      {
        "title": "Registre uma lista de títulos",
        "guide": [
          "Use a lista fixa `titulos = [\"O rio\", \"A montanha\", \"O jardim\"]`.",
          "Abra `titulos.txt` no modo `w` e grave cada título em uma linha usando `\\n` entre os textos.",
          "Leia todo o arquivo com `read()` e mostre o resultado."
        ],
        "expected": "O arquivo e a saída contêm, em linhas separadas e nesta ordem: `O rio`, `A montanha` e `O jardim`.",
        "solution": "titulos = [\"O rio\", \"A montanha\", \"O jardim\"]\nconteudo = \"\\n\".join(titulos)\n\nwith open(\"titulos.txt\", \"w\") as arquivo:\n    arquivo.write(conteudo)\n\nwith open(\"titulos.txt\", \"r\") as arquivo:\n    print(arquivo.read())",
        "explanation": "`join()` reúne os textos da lista com uma quebra de linha entre eles. `write()` salva o texto montado, e `read()` recupera todo o conteúdo."
      },
      {
        "title": "Leia um lembrete sem perder a quebra",
        "guide": [
          "Crie `lembrete.txt` com `Separar o material` na primeira linha e `antes da aula.` na segunda.",
          "Abra o arquivo para leitura e use `readline()` para guardar a primeira linha.",
          "Mostre a linha dentro de uma mensagem que indique que ela foi lida."
        ],
        "expected": "A saída é `Primeira parte: Separar o material` e termina nessa mesma linha; o arquivo continua contendo também `antes da aula.` na linha seguinte.",
        "solution": "with open(\"lembrete.txt\", \"w\") as arquivo:\n    arquivo.write(\"Separar o material\\nantes da aula.\")\n\nwith open(\"lembrete.txt\", \"r\") as arquivo:\n    primeira_parte = arquivo.readline().strip()\n\nprint(\"Primeira parte:\", primeira_parte)",
        "explanation": "`readline()` obtém a primeira linha. `strip()` remove a quebra de linha ao redor do texto para que ele possa ser encaixado na mensagem sem pular para outra linha."
      },
      {
        "title": "Salve e recupere uma ficha curta",
        "guide": [
          "Defina `nome = \"Bia\"` e `atividade = \"desenho\"`.",
          "Grave em `ficha.txt` duas linhas no formato `Nome: Bia` e `Atividade: desenho`.",
          "Abra o arquivo para leitura, use `read()` e mostre o texto recuperado."
        ],
        "expected": "O arquivo e a saída têm duas linhas: `Nome: Bia` e `Atividade: desenho`, nessa ordem.",
        "solution": "nome = \"Bia\"\natividade = \"desenho\"\nconteudo = \"Nome: \" + nome + \"\\nAtividade: \" + atividade\n\nwith open(\"ficha.txt\", \"w\") as arquivo:\n    arquivo.write(conteudo)\n\nwith open(\"ficha.txt\", \"r\") as arquivo:\n    ficha = arquivo.read()\n    print(ficha)",
        "explanation": "As variáveis ajudam a montar um texto com duas linhas. `write()` salva a ficha e `read()` a recupera, mostrando como arquivos preservam informações entre partes do programa."
      }
    ]
  },
  "12": {
    "title": "Módulos e pacotes",
    "exercises": [
      {
        "title": "Reaproveite uma saudação",
        "guide": [
          "Na pasta de prática, crie `mensagens.py` com uma função `saudacao()` que mostre `Olá, turma!`.",
          "Crie `inicio.py` na mesma pasta e importe `mensagens` usando `import`.",
          "Chame `mensagens.saudacao()` e execute `python inicio.py`."
        ],
        "expected": "A execução de `python inicio.py` mostra exatamente `Olá, turma!`.",
        "solution": "cat > mensagens.py <<'PY'\ndef saudacao():\n    print(\"Olá, turma!\")\nPY\ncat > inicio.py <<'PY'\nimport mensagens\n\nmensagens.saudacao()\nPY\npython inicio.py",
        "explanation": "Um arquivo `.py` pode ser importado como módulo. Com `import mensagens`, a função fica acessível pelo nome do módulo: `mensagens.saudacao()`."
      },
      {
        "title": "Traga somente a ferramenta necessária",
        "guide": [
          "Crie `medidas.py` com a função `dobro(valor)`, que devolve `valor * 2`.",
          "Em `teste_medidas.py`, importe `dobro` diretamente usando `from medidas import dobro`.",
          "Mostre `dobro(7)` e execute `python teste_medidas.py`."
        ],
        "expected": "A execução mostra `14`.",
        "solution": "cat > medidas.py <<'PY'\ndef dobro(valor):\n    return valor * 2\nPY\ncat > teste_medidas.py <<'PY'\nfrom medidas import dobro\n\nprint(dobro(7))\nPY\npython teste_medidas.py",
        "explanation": "A forma `from medidas import dobro` traz o nome escolhido diretamente ao arquivo atual, então a chamada é `dobro(7)`, sem prefixo do módulo."
      },
      {
        "title": "Dê um apelido ao módulo",
        "guide": [
          "Crie `conversoes.py` com a função `para_minutos(horas)`, que retorna `horas * 60`.",
          "Em `programa.py`, importe o módulo como `conv` usando `as`.",
          "Mostre `conv.para_minutos(2)` e execute o arquivo."
        ],
        "expected": "A execução de `python programa.py` mostra `120`.",
        "solution": "cat > conversoes.py <<'PY'\ndef para_minutos(horas):\n    return horas * 60\nPY\ncat > programa.py <<'PY'\nimport conversoes as conv\n\nprint(conv.para_minutos(2))\nPY\npython programa.py",
        "explanation": "`as conv` cria um apelido usado neste arquivo. O módulo continua sendo `conversoes.py`, mas suas funções podem ser chamadas pelo nome curto `conv`."
      },
      {
        "title": "Use uma ferramenta da biblioteca padrão",
        "guide": [
          "Crie `circulo.py` e importe `pi` do módulo padrão `math`.",
          "Calcule a área de um círculo de raio `2` com `pi * raio ** 2`.",
          "Mostre o resultado arredondado a duas casas e execute o arquivo."
        ],
        "expected": "O programa mostra `12.57`.",
        "solution": "cat > circulo.py <<'PY'\nfrom math import pi\n\nraio = 2\narea = pi * raio ** 2\nprint(round(area, 2))\nPY\npython circulo.py",
        "explanation": "`math` é um módulo da biblioteca padrão do Python. A importação de `pi` disponibiliza a constante sem instalar dependências externas."
      },
      {
        "title": "Separe dados e relatório",
        "guide": [
          "Crie `dados_loja.py` com a variável `itens = [12, 8, 5]`.",
          "Crie `relatorio.py` e importe `itens` com `from dados_loja import itens`.",
          "Mostre a soma dos itens e execute `python relatorio.py`."
        ],
        "expected": "A execução mostra `25`.",
        "solution": "cat > dados_loja.py <<'PY'\nitens = [12, 8, 5]\nPY\ncat > relatorio.py <<'PY'\nfrom dados_loja import itens\n\nprint(sum(itens))\nPY\npython relatorio.py",
        "explanation": "Dados podem ficar em um módulo separado da lógica que os utiliza. `from` importa a lista, e `sum()` calcula seu total."
      },
      {
        "title": "Proteja o trecho de execução direta",
        "guide": [
          "Crie `ferramentas.py` com uma função `mensagem()` que devolve `Pronto`.",
          "Depois da função, acrescente um bloco `if __name__ == \"__main__\":` que imprima a mensagem.",
          "Execute `python ferramentas.py` e confira o resultado."
        ],
        "expected": "Ao executar o arquivo diretamente, aparece uma única linha: `Pronto`.",
        "solution": "cat > ferramentas.py <<'PY'\ndef mensagem():\n    return \"Pronto\"\n\nif __name__ == \"__main__\":\n    print(mensagem())\nPY\npython ferramentas.py",
        "explanation": "Quando o arquivo é executado diretamente, `__name__` vale `\"__main__\"`. O bloco permite executar essa parte somente nesse caso."
      },
      {
        "title": "Importe sem iniciar o programa",
        "guide": [
          "Use o arquivo `ferramentas.py` do exercício anterior, que imprime `Pronto` somente no bloco principal.",
          "Crie `verificar_importacao.py` com `import ferramentas` e depois imprima `Importação concluída`.",
          "Execute `python verificar_importacao.py`."
        ],
        "expected": "Aparece somente `Importação concluída`; `Pronto` não aparece durante a importação.",
        "solution": "cat > ferramentas.py <<'PY'\ndef mensagem():\n    return \"Pronto\"\n\nif __name__ == \"__main__\":\n    print(mensagem())\nPY\ncat > verificar_importacao.py <<'PY'\nimport ferramentas\n\nprint(\"Importação concluída\")\nPY\npython verificar_importacao.py",
        "explanation": "Ao importar `ferramentas`, seu `__name__` é `\"ferramentas\"`, não `\"__main__\"`. Por isso, o bloco protegido não roda, mas a função continua disponível."
      },
      {
        "title": "Use nomes claros em um pacote",
        "guide": [
          "Crie a pasta `utilidades` com um arquivo vazio `__init__.py` e o arquivo `texto.py`.",
          "Em `texto.py`, defina `caixa_alta(frase)` para devolver `frase.upper()`.",
          "No arquivo `usar_texto.py`, importe a função com `from utilidades.texto import caixa_alta as destacar`; teste com `\"bom dia\"`."
        ],
        "expected": "A execução de `python usar_texto.py` mostra `BOM DIA`.",
        "solution": "mkdir -p utilidades\ntouch utilidades/__init__.py\ncat > utilidades/texto.py <<'PY'\ndef caixa_alta(frase):\n    return frase.upper()\nPY\ncat > usar_texto.py <<'PY'\nfrom utilidades.texto import caixa_alta as destacar\n\nprint(destacar(\"bom dia\"))\nPY\npython usar_texto.py",
        "explanation": "Um pacote organiza módulos em uma pasta; `__init__.py` marca a pasta como pacote de forma explícita. A importação percorre `utilidades.texto` e `as destacar` dá um apelido à função."
      },
      {
        "title": "Escolha uma função do módulo padrão",
        "guide": [
          "Crie `lista_numeros.py` e importe `mean` do módulo padrão `statistics`.",
          "Guarde `[6, 8, 10]` em `notas` e mostre `mean(notas)`.",
          "Execute `python lista_numeros.py`."
        ],
        "expected": "A média mostrada é `8`.",
        "solution": "cat > lista_numeros.py <<'PY'\nfrom statistics import mean\n\nnotas = [6, 8, 10]\nprint(mean(notas))\nPY\npython lista_numeros.py",
        "explanation": "`statistics` faz parte da biblioteca padrão e oferece cálculos estatísticos comuns. `from statistics import mean` importa a ferramenta usada pelo programa."
      },
      {
        "title": "Monte um ponto de entrada organizado",
        "guide": [
          "Crie `resumo.py` com uma função `mostrar()` que imprima `Resumo pronto`.",
          "Crie `main.py`, importe `mostrar` e chame-a somente dentro do bloco `if __name__ == \"__main__\":`.",
          "Execute `python main.py` para iniciar o programa."
        ],
        "expected": "Ao executar `python main.py`, aparece exatamente `Resumo pronto`.",
        "solution": "cat > resumo.py <<'PY'\ndef mostrar():\n    print(\"Resumo pronto\")\nPY\ncat > main.py <<'PY'\nfrom resumo import mostrar\n\nif __name__ == \"__main__\":\n    mostrar()\nPY\npython main.py",
        "explanation": "A lógica reutilizável fica em `resumo.py`, enquanto `main.py` é o ponto de entrada. A condição com `__name__` faz a chamada ocorrer quando `main.py` é executado diretamente."
      }
    ]
  },
  "13": {
    "title": "Programação orientada a objetos",
    "exercises": [
      {
        "title": "Crie um molde de ingresso",
        "guide": [
          "Defina uma classe chamada `Ingresso`.",
          "Crie um objeto dessa classe e mostre seu tipo com `type()`.",
          "Execute o código para confirmar que a classe pode criar objetos."
        ],
        "expected": "A saída é `<class '__main__.Ingresso'>`.",
        "solution": "class Ingresso:\n    pass\n\ningresso = Ingresso()\nprint(type(ingresso))",
        "explanation": "`class` define um molde. Ao chamar `Ingresso()`, criamos um objeto pertencente a essa classe. `pass` mantém o corpo da classe vazio por enquanto."
      },
      {
        "title": "Guarde dados de uma planta",
        "guide": [
          "Crie a classe `Planta` com um método `__init__()` que receba `nome` e `altura`.",
          "Use `self` para guardar esses valores como atributos do objeto.",
          "Crie uma planta chamada Samambaia com altura 30 e mostre os dois atributos."
        ],
        "expected": "A saída tem duas linhas: `Samambaia` e `30`.",
        "solution": "class Planta:\n    def __init__(self, nome, altura):\n        self.nome = nome\n        self.altura = altura\n\nplanta = Planta(\"Samambaia\", 30)\nprint(planta.nome)\nprint(planta.altura)",
        "explanation": "`__init__()` configura cada objeto quando ele é criado. `self.nome` e `self.altura` guardam valores próprios da instância."
      },
      {
        "title": "Apresente um instrumento",
        "guide": [
          "Defina a classe `Instrumento` com um `__init__()` que receba o nome.",
          "Crie o método `tocar()`; dentro dele, use `self` para acessar o nome e retorne uma frase.",
          "Crie um tambor e mostre o resultado de chamar `tocar()`."
        ],
        "expected": "A saída é `O tambor está tocando.`.",
        "solution": "class Instrumento:\n    def __init__(self, nome):\n        self.nome = nome\n\n    def tocar(self):\n        return f\"O {self.nome} está tocando.\"\n\ntambor = Instrumento(\"tambor\")\nprint(tambor.tocar())",
        "explanation": "Um método é uma função definida dentro da classe. Seu primeiro parâmetro, `self`, permite consultar os atributos do objeto que chamou o método."
      },
      {
        "title": "Descreva uma estação",
        "guide": [
          "Crie a classe `Estacao` com atributos `nome` e `temperatura` inicializados em `__init__()`.",
          "Implemente `__str__()` para retornar uma frase com esses dois valores.",
          "Mostre o objeto com `print()` para testar sua representação."
        ],
        "expected": "A saída é `Estação Centro: 22 graus`.",
        "solution": "class Estacao:\n    def __init__(self, nome, temperatura):\n        self.nome = nome\n        self.temperatura = temperatura\n\n    def __str__(self):\n        return f\"Estação {self.nome}: {self.temperatura} graus\"\n\ncentro = Estacao(\"Centro\", 22)\nprint(centro)",
        "explanation": "`__str__()` define o texto amigável usado por `print()` para representar o objeto. O método monta a frase usando atributos guardados por `self`."
      },
      {
        "title": "Acompanhe a água consumida",
        "guide": [
          "Defina a classe `Garrafa` com o atributo `capacidade_ml`, recebido em `__init__()`.",
          "Adicione o método `encher()` que soma uma quantidade ao atributo.",
          "Crie uma garrafa de 500 ml, adicione 150 ml e exiba a capacidade registrada."
        ],
        "expected": "A saída é `650`.",
        "solution": "class Garrafa:\n    def __init__(self, capacidade_ml):\n        self.capacidade_ml = capacidade_ml\n\n    def encher(self, quantidade_ml):\n        self.capacidade_ml += quantidade_ml\n\ngarrafa = Garrafa(500)\ngarrafa.encher(150)\nprint(garrafa.capacidade_ml)",
        "explanation": "O método `encher()` altera o atributo do próprio objeto. `self.capacidade_ml` continua guardando o novo total após a chamada."
      },
      {
        "title": "Calcule a área de um tapete",
        "guide": [
          "Crie a classe `Tapete` com `largura` e `comprimento` recebidos em `__init__()`.",
          "Escreva um método `area()` que retorne a multiplicação dessas medidas.",
          "Crie um tapete de 3 por 4 e mostre a área."
        ],
        "expected": "A área exibida é `12`.",
        "solution": "class Tapete:\n    def __init__(self, largura, comprimento):\n        self.largura = largura\n        self.comprimento = comprimento\n\n    def area(self):\n        return self.largura * self.comprimento\n\ntapete = Tapete(3, 4)\nprint(tapete.area())",
        "explanation": "A classe agrupa medidas relacionadas e o método `area()` calcula um valor a partir delas. `return` entrega o cálculo para quem chamou o método."
      },
      {
        "title": "Dê nome a um marcador",
        "guide": [
          "Defina a classe `Marcador` com os atributos `cor` e `ponta_mm`.",
          "Implemente `__str__()` para descrever o marcador usando esses atributos.",
          "Crie um marcador azul de ponta 1 e mostre o objeto."
        ],
        "expected": "A saída é `Marcador azul com ponta de 1 mm`.",
        "solution": "class Marcador:\n    def __init__(self, cor, ponta_mm):\n        self.cor = cor\n        self.ponta_mm = ponta_mm\n\n    def __str__(self):\n        return f\"Marcador {self.cor} com ponta de {self.ponta_mm} mm\"\n\nmarcador = Marcador(\"azul\", 1)\nprint(marcador)",
        "explanation": "Os atributos descrevem as características da instância. `__str__()` transforma essas características em uma apresentação legível quando o objeto é impresso."
      },
      {
        "title": "Especialize um veículo",
        "guide": [
          "Crie a classe base `Veiculo`, cujo `__init__()` recebe e guarda `marca`.",
          "Crie `Bicicleta` como uma classe derivada de `Veiculo`.",
          "No `__init__()` de `Bicicleta`, chame `super().__init__(marca)` e guarde também o número de marchas.",
          "Crie uma bicicleta da marca Aurora com 6 marchas e mostre os atributos."
        ],
        "expected": "A saída tem duas linhas: `Aurora` e `6`.",
        "solution": "class Veiculo:\n    def __init__(self, marca):\n        self.marca = marca\n\nclass Bicicleta(Veiculo):\n    def __init__(self, marca, marchas):\n        super().__init__(marca)\n        self.marchas = marchas\n\nbicicleta = Bicicleta(\"Aurora\", 6)\nprint(bicicleta.marca)\nprint(bicicleta.marchas)",
        "explanation": "`Bicicleta(Veiculo)` indica herança. `super().__init__(marca)` reutiliza a inicialização da classe base; a classe derivada acrescenta seu próprio atributo."
      },
      {
        "title": "Apresente uma aula especial",
        "guide": [
          "Defina `Aula` com um título e um `__str__()` que retorne `Aula: ` seguido do título.",
          "Crie a classe derivada `AulaPratica` e inicialize o título por meio de `super()`.",
          "Guarde o material necessário em um atributo adicional chamado `material`.",
          "Crie uma aula sobre argila com material `argila` e mostre o objeto e o material."
        ],
        "expected": "A saída tem duas linhas: `Aula: Modelagem` e `Material: argila`.",
        "solution": "class Aula:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def __str__(self):\n        return f\"Aula: {self.titulo}\"\n\nclass AulaPratica(Aula):\n    def __init__(self, titulo, material):\n        super().__init__(titulo)\n        self.material = material\n\naula = AulaPratica(\"Modelagem\", \"argila\")\nprint(aula)\nprint(f\"Material: {aula.material}\")",
        "explanation": "A classe derivada herda o método `__str__()` da classe `Aula`. `super()` permite reaproveitar a configuração do título antes de guardar o novo atributo."
      },
      {
        "title": "Monte uma ficha de oficina",
        "guide": [
          "Crie `Oficina` com `nome` e `vagas` e implemente um método `resumo()` que retorne esses dados em uma frase.",
          "Crie `OficinaInfantil` derivada de `Oficina`; use `super()` para inicializar nome e vagas e guarde `idade_minima`.",
          "Sobrescreva `resumo()` para incluir também a idade mínima.",
          "Crie uma oficina de Cerâmica com 8 vagas e idade mínima 10, então mostre o resumo."
        ],
        "expected": "A saída é `Cerâmica: 8 vagas, idade mínima 10 anos`.",
        "solution": "class Oficina:\n    def __init__(self, nome, vagas):\n        self.nome = nome\n        self.vagas = vagas\n\n    def resumo(self):\n        return f\"{self.nome}: {self.vagas} vagas\"\n\nclass OficinaInfantil(Oficina):\n    def __init__(self, nome, vagas, idade_minima):\n        super().__init__(nome, vagas)\n        self.idade_minima = idade_minima\n\n    def resumo(self):\n        return f\"{self.nome}: {self.vagas} vagas, idade mínima {self.idade_minima} anos\"\n\noficina = OficinaInfantil(\"Cerâmica\", 8, 10)\nprint(oficina.resumo())",
        "explanation": "A oficina infantil herda os atributos iniciais da classe base com `super()` e acrescenta outro atributo. Ela também redefine `resumo()` para apresentar os dados específicos de sua classe."
      }
    ]
  },
  "14": {
    "title": "Iteradores e geradores",
    "exercises": [
      {
        "title": "Inicie a leitura de uma lista",
        "guide": [
          "Crie a lista `cores` com os valores `\"azul\"` e `\"verde\"`.",
          "Use `iter(cores)` para criar um iterador chamado `leitor`.",
          "Chame `next(leitor)` uma vez e mostre o valor recebido."
        ],
        "expected": "O programa mostra `azul`, o primeiro item da lista.",
        "solution": "cores = [\"azul\", \"verde\"]\nleitor = iter(cores)\nprint(next(leitor))",
        "explanation": "`iter()` cria um iterador a partir da lista. `next()` solicita o próximo item; na primeira chamada, ele entrega o primeiro valor."
      },
      {
        "title": "Avance item por item",
        "guide": [
          "Crie um iterador a partir da tupla `(12, 18, 25)` usando `iter()`.",
          "Use `next()` em três chamadas separadas para avançar pelo iterador.",
          "Mostre cada valor em uma linha."
        ],
        "expected": "A saída tem três linhas, nesta ordem: `12`, `18` e `25`.",
        "solution": "leitor = iter((12, 18, 25))\nprint(next(leitor))\nprint(next(leitor))\nprint(next(leitor))",
        "explanation": "Cada chamada de `next()` consome um item e move o iterador adiante. Por isso, as chamadas sucessivas retornam os valores na ordem da tupla."
      },
      {
        "title": "Veja quando a leitura termina",
        "guide": [
          "Crie um iterador para a lista `[\"caderno\"]`.",
          "Use `next()` com o valor padrão `\"fim\"` duas vezes.",
          "Mostre os dois resultados para comparar uma leitura com a tentativa após o último item."
        ],
        "expected": "A primeira linha mostra `caderno` e a segunda mostra `fim`, sem gerar erro.",
        "solution": "leitor = iter([\"caderno\"])\nprint(next(leitor, \"fim\"))\nprint(next(leitor, \"fim\"))",
        "explanation": "O primeiro `next()` encontra o único item. Quando não há mais itens, o valor padrão fornecido a `next()` é devolvido em vez de ocorrer uma exceção."
      },
      {
        "title": "Produza uma sequência curta",
        "guide": [
          "Defina a função geradora `passos()` sem parâmetros.",
          "Dentro dela, use `yield` para produzir `\"separar\"` e depois `\"misturar\"`.",
          "Crie um iterador com a função e mostre os dois valores usando `next()`."
        ],
        "expected": "O programa mostra `separar` e depois `misturar`, cada palavra em sua própria linha.",
        "solution": "def passos():\n    yield \"separar\"\n    yield \"misturar\"\n\ntrabalho = passos()\nprint(next(trabalho))\nprint(next(trabalho))",
        "explanation": "Uma função que contém `yield` é um gerador. Cada `next()` executa a função até o próximo `yield`, entrega aquele valor e deixa a execução pronta para continuar."
      },
      {
        "title": "Gere números pares",
        "guide": [
          "Defina `pares_ate_quatro()` para produzir, com `yield`, os valores `2` e `4`.",
          "Percorra o gerador com `for` e mostre cada número.",
          "Confira se a saída contém apenas os dois valores definidos."
        ],
        "expected": "A saída contém `2` e `4`, nessa ordem, em duas linhas.",
        "solution": "def pares_ate_quatro():\n    yield 2\n    yield 4\n\nfor numero in pares_ate_quatro():\n    print(numero)",
        "explanation": "O gerador entrega um valor por vez quando o `for` avança sobre ele. Não é necessário montar outra lista com os resultados."
      },
      {
        "title": "Gere rótulos numerados",
        "guide": [
          "Defina `rotulos(quantidade)` e comece com o número `1`.",
          "Use `while` para produzir rótulos até a quantidade pedida, com `yield`.",
          "Chame `rotulos(3)` e mostre cada resultado com `for`."
        ],
        "expected": "São mostradas exatamente três linhas: `Item 1`, `Item 2` e `Item 3`.",
        "solution": "def rotulos(quantidade):\n    numero = 1\n    while numero <= quantidade:\n        yield f\"Item {numero}\"\n        numero += 1\n\nfor rotulo in rotulos(3):\n    print(rotulo)",
        "explanation": "A função suspende sua execução em cada `yield` e continua na próxima solicitação. O contador avança até o limite informado, então o gerador termina após três valores."
      },
      {
        "title": "Leia uma fila sem alterar a lista",
        "guide": [
          "Crie `fila` com os textos `\"Ana\"`, `\"Beto\"` e `\"Caio\"`.",
          "Percorra `iter(fila)` usando `for` e mostre cada nome.",
          "Depois, mostre `fila` para confirmar que os itens continuam nela."
        ],
        "expected": "Aparecem `Ana`, `Beto` e `Caio`, nessa ordem, e depois a lista `[\"Ana\", \"Beto\", \"Caio\"]` intacta.",
        "solution": "fila = [\"Ana\", \"Beto\", \"Caio\"]\nfor nome in iter(fila):\n    print(nome)\nprint(fila)",
        "explanation": "O iterador percorre a lista sem remover seus elementos. Ao terminar a leitura, `fila` ainda contém os três nomes originais."
      },
      {
        "title": "Passe adiante itens selecionados",
        "guide": [
          "Defina `acima_de_dez(valores)` como uma função geradora.",
          "Percorra os valores recebidos e use `yield` somente para os que forem maiores que `10`.",
          "Teste com `[4, 12, 7, 15]` e mostre cada valor produzido."
        ],
        "expected": "A saída contém somente `12` e `15`, nessa ordem.",
        "solution": "def acima_de_dez(valores):\n    for valor in valores:\n        if valor > 10:\n            yield valor\n\nfor valor in acima_de_dez([4, 12, 7, 15]):\n    print(valor)",
        "explanation": "O gerador examina cada valor e só entrega os que atendem à condição. Os demais não são armazenados em uma lista de resultados."
      },
      {
        "title": "Una duas fontes com yield from",
        "guide": [
          "Defina `todos_os_turnos()` como gerador.",
          "Use `yield from` para repassar primeiro `\"manhã\"` e `\"tarde\"`, depois `\"noite\"`.",
          "Percorra o gerador com `for` e mostre cada turno."
        ],
        "expected": "Aparecem três linhas: `manhã`, `tarde` e `noite`, nessa ordem.",
        "solution": "def todos_os_turnos():\n    yield from (\"manhã\", \"tarde\")\n    yield from (\"noite\",)\n\nfor turno in todos_os_turnos():\n    print(turno)",
        "explanation": "`yield from` repassa, um por vez, os itens de um iterável para quem estiver consumindo o gerador. As duas instruções entregam os itens das duas fontes em sequência."
      },
      {
        "title": "Processe medições em partes",
        "guide": [
          "Defina `em_partes(dados, tamanho)` como gerador e use `range()` para marcar o início de cada parte.",
          "Em cada posição, produza com `yield` um recorte da lista até o tamanho indicado.",
          "Teste com `[3, 6, 9, 12, 15]` e tamanho `2`; mostre cada parte."
        ],
        "expected": "São mostradas três partes: `[3, 6]`, `[9, 12]` e `[15]`.",
        "solution": "def em_partes(dados, tamanho):\n    for inicio in range(0, len(dados), tamanho):\n        yield dados[inicio:inicio + tamanho]\n\nfor parte in em_partes([3, 6, 9, 12, 15], 2):\n    print(parte)",
        "explanation": "O gerador produz cada recorte somente quando o `for` pede o próximo. Assim, os dados são apresentados em partes, inclusive a última parte menor que o tamanho solicitado."
      }
    ]
  },
  "15": {
    "title": "Decoradores e contexto",
    "exercises": [
      {
        "title": "Anuncie uma chamada",
        "guide": [
          "Defina `avisar` como uma função que recebe outra função.",
          "Dentro dela, crie `envolvida` para mostrar `Iniciando` e depois chamar a função recebida.",
          "Retorne `envolvida`, aplique `@avisar` a `saudar` e chame `saudar()`."
        ],
        "expected": "Aparecem duas linhas, nesta ordem: `Iniciando` e `Olá!`.",
        "solution": "def avisar(funcao):\n    def envolvida():\n        print(\"Iniciando\")\n        funcao()\n    return envolvida\n\n@avisar\ndef saudar():\n    print(\"Olá!\")\n\nsaudar()",
        "explanation": "A sintaxe `@avisar` aplica o decorador à função `saudar`. A chamada passa pela função envolvida, que acrescenta a mensagem antes de executar a original."
      },
      {
        "title": "Acrescente uma mensagem final",
        "guide": [
          "Crie um decorador que execute a função recebida e depois mostre `Concluído`.",
          "Use `@` para decorar uma função que mostra `Tarefa feita`.",
          "Chame a função decorada uma vez."
        ],
        "expected": "Aparecem `Tarefa feita` e, na linha seguinte, `Concluído`.",
        "solution": "def finalizar(funcao):\n    def envolvida():\n        funcao()\n        print(\"Concluído\")\n    return envolvida\n\n@finalizar\ndef tarefa():\n    print(\"Tarefa feita\")\n\ntarefa()",
        "explanation": "O decorador chama primeiro a função original e depois acrescenta um comportamento. A ordem dessas instruções determina a ordem das mensagens."
      },
      {
        "title": "Decore uma função com argumento",
        "guide": [
          "Faça a função interna do decorador aceitar um argumento chamado `nome`.",
          "Antes de chamar a função original, mostre `Visitante:` e o nome recebido.",
          "Decore `boas_vindas(nome)`, que mostra `Olá,` e o nome, e chame-a com `Lia`."
        ],
        "expected": "A saída é `Visitante: Lia` e depois `Olá, Lia`.",
        "solution": "def identificar(funcao):\n    def envolvida(nome):\n        print(\"Visitante:\", nome)\n        funcao(nome)\n    return envolvida\n\n@identificar\ndef boas_vindas(nome):\n    print(\"Olá,\", nome)\n\nboas_vindas(\"Lia\")",
        "explanation": "O argumento recebido pela função decorada também precisa ser recebido pela função envolvida e repassado à função original."
      },
      {
        "title": "Conte chamadas de uma função",
        "guide": [
          "Crie um decorador que guarde um contador iniciado em zero.",
          "A cada chamada da função envolvida, some um ao contador e mostre o total de execuções.",
          "Decore uma função que mostra `Salve!` e chame-a duas vezes."
        ],
        "expected": "São mostrados `Execução: 1`, `Salve!`, `Execução: 2` e `Salve!`, nessa ordem.",
        "solution": "def contar(funcao):\n    total = 0\n    def envolvida():\n        nonlocal total\n        total += 1\n        print(\"Execução:\", total)\n        funcao()\n    return envolvida\n\n@contar\ndef mensagem():\n    print(\"Salve!\")\n\nmensagem()\nmensagem()",
        "explanation": "O contador fica associado ao decorador e permanece disponível entre chamadas. `nonlocal` permite atualizar, dentro da função envolvida, a variável definida na função externa."
      },
      {
        "title": "Meça uma duração fixa",
        "guide": [
          "Defina um decorador que registre um valor de início igual a `2.0` antes da chamada.",
          "Após chamar a função, registre um valor final igual a `2.75` e mostre a diferença.",
          "Decore uma função que mostra `Processamento concluído` e execute-a."
        ],
        "expected": "A função mostra `Processamento concluído` e o decorador informa `Duração: 0.75 segundos`.",
        "solution": "def medir(funcao):\n    def envolvida():\n        inicio = 2.0\n        funcao()\n        fim = 2.75\n        print(\"Duração:\", fim - inicio, \"segundos\")\n    return envolvida\n\n@medir\ndef processar():\n    print(\"Processamento concluído\")\n\nprocessar()",
        "explanation": "A diferença entre os valores fixos ilustra o cálculo do tempo decorrido de forma determinística, sem depender do relógio ou da velocidade do computador."
      },
      {
        "title": "Prepare um recurso simples",
        "guide": [
          "Crie uma classe `Sessao` cujo `__enter__` mostre `Sessão aberta`.",
          "Faça `__enter__` devolver o próprio objeto e defina `__exit__` para mostrar `Sessão encerrada`.",
          "Use `with Sessao() as sessao` e, dentro do bloco, mostre `Trabalho em andamento`."
        ],
        "expected": "Aparecem `Sessão aberta`, `Trabalho em andamento` e `Sessão encerrada`, nessa ordem.",
        "solution": "class Sessao:\n    def __enter__(self):\n        print(\"Sessão aberta\")\n        return self\n\n    def __exit__(self, tipo, valor, traceback):\n        print(\"Sessão encerrada\")\n\nwith Sessao() as sessao:\n    print(\"Trabalho em andamento\")",
        "explanation": "Ao entrar no `with`, Python chama `__enter__`; ao sair do bloco, chama `__exit__`. Devolver `self` permite associar o objeto à variável `sessao`."
      },
      {
        "title": "Use um valor durante o bloco",
        "guide": [
          "Faça uma classe `Etiqueta` receber um texto no `__init__` e guardá-lo em `texto`.",
          "No `__enter__`, devolva `texto`; no `__exit__`, mostre `Fim do uso`.",
          "Use o objeto com `with` e mostre o valor associado à variável do bloco."
        ],
        "expected": "Aparecem `Relatório semanal` e depois `Fim do uso`.",
        "solution": "class Etiqueta:\n    def __init__(self, texto):\n        self.texto = texto\n\n    def __enter__(self):\n        return self.texto\n\n    def __exit__(self, tipo, valor, traceback):\n        print(\"Fim do uso\")\n\nwith Etiqueta(\"Relatório semanal\") as texto:\n    print(texto)",
        "explanation": "O valor devolvido por `__enter__` é colocado depois de `as`. O método `__exit__` é chamado automaticamente quando o bloco termina."
      },
      {
        "title": "Feche mesmo ao sair antes",
        "guide": [
          "Implemente `__enter__` para mostrar `Recurso pronto` e `__exit__` para mostrar `Recurso fechado`.",
          "Dentro de `with`, mostre `Saída antecipada` e use `break` em um laço de uma única repetição.",
          "Depois do bloco, mostre `Depois do bloco`."
        ],
        "expected": "Aparecem, nessa ordem, `Recurso pronto`, `Saída antecipada`, `Recurso fechado` e `Depois do bloco`.",
        "solution": "class Recurso:\n    def __enter__(self):\n        print(\"Recurso pronto\")\n        return self\n\n    def __exit__(self, tipo, valor, traceback):\n        print(\"Recurso fechado\")\n\nwith Recurso():\n    for tentativa in range(1):\n        print(\"Saída antecipada\")\n        break\n\nprint(\"Depois do bloco\")",
        "explanation": "Mesmo quando `break` encerra o laço e o bloco `with` termina antes do fluxo normal interno, Python chama `__exit__` antes de continuar."
      },
      {
        "title": "Observe a saída de um bloco",
        "guide": [
          "Crie uma classe cujo `__enter__` mostre `Entrada` e cujo `__exit__` mostre `Saída`.",
          "Use uma instância no `with` e mostre `Dentro` no corpo do bloco.",
          "Após o bloco, mostre `Fora`."
        ],
        "expected": "A ordem exata é `Entrada`, `Dentro`, `Saída`, `Fora`.",
        "solution": "class Marcador:\n    def __enter__(self):\n        print(\"Entrada\")\n        return self\n\n    def __exit__(self, tipo, valor, traceback):\n        print(\"Saída\")\n\nwith Marcador():\n    print(\"Dentro\")\n\nprint(\"Fora\")",
        "explanation": "A sequência mostra os três momentos do contexto: entrada, execução do corpo e encerramento automático antes da próxima instrução."
      },
      {
        "title": "Conte um intervalo de uso",
        "guide": [
          "Implemente um contexto cujo `__enter__` devolva o número `4`.",
          "No `__exit__`, mostre `Intervalo finalizado`.",
          "Use `with` para guardar o valor devolvido e mostre o número somado a `3`."
        ],
        "expected": "O programa mostra `7` e depois `Intervalo finalizado`.",
        "solution": "class Intervalo:\n    def __enter__(self):\n        return 4\n\n    def __exit__(self, tipo, valor, traceback):\n        print(\"Intervalo finalizado\")\n\nwith Intervalo() as inicio:\n    print(inicio + 3)",
        "explanation": "O valor devolvido por `__enter__` é usado como `inicio`; o bloco calcula `4 + 3`. Ao encerrar o bloco, `__exit__` executa o fechamento."
      }
    ]
  },
  "16": {
    "title": "Tipagem",
    "exercises": [
      {
        "title": "Anote uma lista de temperaturas",
        "guide": [
          "Crie uma lista chamada `temperaturas` com os valores `22.5`, `24.0` e `21.5`, usando `List[float]`.",
          "Importe `List` de `typing` e mostre a lista.",
          "Salve o código como `temperaturas.py` e confira com `python -m mypy temperaturas.py` depois de instalar mypy, se necessário."
        ],
        "expected": "A lista exibida é `[22.5, 24.0, 21.5]`; mypy informa `Success: no issues found in 1 source file`.",
        "solution": "from typing import List\n\ntemperaturas: List[float] = [22.5, 24.0, 21.5]\nprint(temperaturas)",
        "explanation": "`List[float]` declara que a lista foi pensada para guardar números decimais. A anotação esclarece a intenção e o mypy pode conferir se os valores combinam com ela."
      },
      {
        "title": "Descreva um cadastro",
        "guide": [
          "Importe `Dict` de `typing`.",
          "Crie `estoque` com chaves de texto e quantidades inteiras: `caderno` com 4 e `caneta` com 9.",
          "Anote o dicionário com `Dict[str, int]` e mostre o valor associado a `caneta`."
        ],
        "expected": "O acesso à chave `caneta` mostra `9`; mypy não encontra incompatibilidades no arquivo.",
        "solution": "from typing import Dict\n\nestoque: Dict[str, int] = {\"caderno\": 4, \"caneta\": 9}\nprint(estoque[\"caneta\"])",
        "explanation": "Em `Dict[str, int]`, o primeiro tipo descreve as chaves e o segundo descreve os valores. Assim, o cadastro aceita nomes como chaves e quantidades inteiras como valores."
      },
      {
        "title": "Calcule com uma lista anotada",
        "guide": [
          "Importe `List` de `typing`.",
          "Defina `somar_pontos` para receber `List[int]` e devolver um `int`.",
          "Some os valores `3`, `5` e `2` e mostre o resultado."
        ],
        "expected": "A chamada `somar_pontos([3, 5, 2])` mostra `10`; mypy aceita os tipos declarados.",
        "solution": "from typing import List\n\ndef somar_pontos(pontos: List[int]) -> int:\n    return sum(pontos)\n\nprint(somar_pontos([3, 5, 2]))",
        "explanation": "A anotação no parâmetro indica uma lista de inteiros, e `-> int` registra o tipo do resultado. Isso torna a função mais fácil de entender e verificar."
      },
      {
        "title": "Represente uma informação opcional",
        "guide": [
          "Importe `Optional` de `typing`.",
          "Defina uma função que recebe `Optional[str]` e devolve um texto.",
          "Se receber `None`, devolva `Sem observação`; caso contrário, devolva o texto recebido. Teste com `None`."
        ],
        "expected": "O teste com `None` mostra `Sem observação`; mypy aceita o código.",
        "solution": "from typing import Optional\n\ndef mostrar_observacao(observacao: Optional[str]) -> str:\n    if observacao is None:\n        return \"Sem observação\"\n    return observacao\n\nprint(mostrar_observacao(None))",
        "explanation": "`Optional[str]` representa um texto ou a ausência de valor (`None`). A condição separa os casos antes de devolver o texto, deixando explícito como a ausência é tratada."
      },
      {
        "title": "Aceite dois tipos de código",
        "guide": [
          "Importe `Union` de `typing`.",
          "Anote `codigo` como `Union[int, str]` e atribua o valor inteiro `204`.",
          "Mostre o código e rode mypy para conferir que o inteiro e a anotação são compatíveis."
        ],
        "expected": "O programa mostra `204`; mypy conclui sem apontar problemas.",
        "solution": "from typing import Union\n\ncodigo: Union[int, str] = 204\nprint(codigo)",
        "explanation": "`Union[int, str]` permite que o valor seja um inteiro ou um texto. A anotação registra essas alternativas, em vez de deixar implícito quais valores são esperados."
      },
      {
        "title": "Marque um valor ainda não especificado",
        "guide": [
          "Importe `Any` de `typing`.",
          "Anote `resposta` como `Any` e atribua o texto `aguardando`.",
          "Mostre o valor e execute mypy no arquivo."
        ],
        "expected": "A tela mostra `aguardando` e mypy aceita o arquivo. A anotação `Any` representa um valor sem tipo específico conhecido.",
        "solution": "from typing import Any\n\nresposta: Any = \"aguardando\"\nprint(resposta)",
        "explanation": "`Any` pode ser útil durante uma migração gradual, quando ainda não se conhece o tipo de um dado. Como ele reduz as verificações de tipo naquele valor, é melhor usá-lo de forma consciente e limitada."
      },
      {
        "title": "Anote os dois lados de uma função",
        "guide": [
          "Defina `preco_com_taxa` com parâmetros `preco` e `taxa`, ambos anotados como `float`.",
          "Anote o retorno como `float` e devolva `preco + taxa`.",
          "Chame a função com `12.5` e `1.5` e verifique o resultado com mypy."
        ],
        "expected": "A função mostra `14.0`; mypy não relata incompatibilidades.",
        "solution": "def preco_com_taxa(preco: float, taxa: float) -> float:\n    return preco + taxa\n\nprint(preco_com_taxa(12.5, 1.5))",
        "explanation": "As anotações nos parâmetros descrevem os dados de entrada; a seta `-> float` descreve o valor devolvido. As anotações não convertem valores automaticamente em tempo de execução."
      },
      {
        "title": "Tipifique um resumo de medidas",
        "guide": [
          "Importe `Dict` e `List` de `typing`.",
          "Crie uma função que recebe `Dict[str, List[int]]` e devolve um `int`.",
          "Some a lista associada à chave `manha` e teste com os valores `6` e `8`."
        ],
        "expected": "A chamada com `manha` contendo `[6, 8]` mostra `14`; mypy aceita os tipos do dicionário, da lista e do retorno.",
        "solution": "from typing import Dict, List\n\ndef total_da_manha(medidas: Dict[str, List[int]]) -> int:\n    return sum(medidas[\"manha\"])\n\nregistro: Dict[str, List[int]] = {\"manha\": [6, 8]}\nprint(total_da_manha(registro))",
        "explanation": "Os tipos podem ser combinados: este dicionário tem chaves `str` e valores que são listas de `int`. A anotação do retorno informa que a função entrega um inteiro."
      },
      {
        "title": "Confira um arquivo com mypy",
        "guide": [
          "Crie `saudacao.py` com a função anotada abaixo e salve o arquivo.",
          "Se mypy ainda não estiver instalado, instale-o com `python -m pip install mypy` no ambiente ativo.",
          "Execute `python -m mypy saudacao.py` no diretório do arquivo."
        ],
        "expected": "O comando termina com `Success: no issues found in 1 source file` e a função, quando chamada com `\"Lia\"`, devolve `Olá, Lia!`.",
        "solution": "def criar_saudacao(nome: str) -> str:\n    return \"Olá, \" + nome + \"!\"\n\nprint(criar_saudacao(\"Lia\"))",
        "explanation": "mypy é uma ferramenta externa que examina as anotações sem executar a função. O tipo `str` no parâmetro e no retorno deixa clara a entrada e a saída esperadas."
      },
      {
        "title": "Revise tipos incompatíveis",
        "guide": [
          "Salve a função abaixo em `quantidade.py`; ela espera um inteiro, mas a chamada usa texto.",
          "Instale mypy com `python -m pip install mypy`, se necessário, e execute `python -m mypy quantidade.py`.",
          "Corrija a chamada para passar o número `7`, sem aspas, e rode mypy novamente."
        ],
        "expected": "Antes da correção, mypy aponta que `str` não é compatível com o parâmetro `int`. Depois de trocar `\"7\"` por `7`, a função retorna `14` e mypy informa `Success: no issues found in 1 source file`.",
        "solution": "def dobrar(quantidade: int) -> int:\n    return quantidade * 2\n\nprint(dobrar(7))",
        "explanation": "A chamada original passa texto, embora a função declare que recebe um inteiro. mypy detecta essa incompatibilidade antes da execução; corrigir o argumento mantém os tipos coerentes."
      }
    ]
  },
  "17": {
    "title": "Testes automatizados",
    "exercises": [
      {
        "title": "Confirme uma regra com assert",
        "guide": [
          "Crie `eh_par(numero)` para retornar se o resto da divisão por 2 é zero.",
          "Use `assert` para conferir um valor par e um ímpar.",
          "Execute o arquivo com Python; nenhuma mensagem indica que as duas verificações passaram."
        ],
        "expected": "O programa termina sem erro: `eh_par(8)` é `True` e `eh_par(5)` é `False`.",
        "solution": "def eh_par(numero):\n    return numero % 2 == 0\n\nassert eh_par(8) is True\nassert eh_par(5) is False",
        "explanation": "`assert` verifica se uma condição é verdadeira e interrompe a execução com `AssertionError` se não for. Aqui ele protege dois comportamentos da função."
      },
      {
        "title": "Execute um teste com pytest",
        "guide": [
          "Instale pytest no ambiente ativo com `python -m pip install pytest`; pytest não faz parte da biblioteca padrão.",
          "Salve a solução em `test_texto.py`.",
          "No terminal, na pasta do arquivo, execute `python -m pytest test_texto.py`."
        ],
        "expected": "O pytest encontra `test_quantidade_letras` e informa `1 passed`.",
        "solution": "def contar_letras(texto):\n    return len(texto)\n\ndef test_quantidade_letras():\n    assert contar_letras(\"sol\") == 3",
        "explanation": "O pytest descobre funções cujo nome começa com `test_`. O `assert` dentro do teste compara o resultado real com o valor esperado."
      },
      {
        "title": "Teste uma conversão inválida",
        "guide": [
          "Instale pytest com `python -m pip install pytest` se ainda não estiver instalado.",
          "Salve a solução em `test_medida.py`.",
          "Execute `python -m pytest test_medida.py` para verificar o caso inválido."
        ],
        "expected": "O teste passa porque `converter_medida(\"abc\")` levanta `ValueError`, conforme esperado.",
        "solution": "import pytest\n\ndef converter_medida(texto):\n    return float(texto)\n\ndef test_texto_invalido_gera_erro():\n    with pytest.raises(ValueError):\n        converter_medida(\"abc\")",
        "explanation": "`pytest.raises(ValueError)` faz o teste passar quando a operação dentro do bloco levanta esse tipo de erro; se não houver erro, o teste falha."
      },
      {
        "title": "Verifique vários tamanhos",
        "guide": [
          "Instale pytest usando `python -m pip install pytest`.",
          "Salve a solução em `test_tamanhos.py`.",
          "Rode `python -m pytest test_tamanhos.py` e observe os três casos parametrizados."
        ],
        "expected": "O pytest executa três casos: tamanhos 0, 1 e 4, todos aprovados (3 passed).",
        "solution": "import pytest\n\n@pytest.mark.parametrize(\"itens, esperado\", [([], 0), ([\"a\"], 1), ([1, 2, 3, 4], 4)])\ndef test_tamanho_da_lista(itens, esperado):\n    assert len(itens) == esperado",
        "explanation": "`pytest.mark.parametrize` repete a mesma função de teste com diferentes pares de entrada e resultado esperado. Assim, uma regra simples recebe várias verificações."
      },
      {
        "title": "Confira o resultado decimal",
        "guide": [
          "Instale pytest com `python -m pip install pytest`.",
          "Salve a solução em `test_media.py`.",
          "Execute `python -m pytest test_media.py`."
        ],
        "expected": "O teste passa: a média de 6 e 7 é aproximadamente `6.5`.",
        "solution": "import pytest\n\ndef calcular_media(a, b):\n    return (a + b) / 2\n\ndef test_media_decimal():\n    assert calcular_media(6, 7) == pytest.approx(6.5)",
        "explanation": "`pytest.approx` compara valores decimais com uma pequena tolerância, evitando falhas por diferenças internas de representação de ponto flutuante."
      },
      {
        "title": "Proteja a ordem de uma lista",
        "guide": [
          "Instale pytest com `python -m pip install pytest`.",
          "Salve a solução em `test_lista.py`.",
          "Rode `python -m pytest test_lista.py` para conferir quantidade e ordem."
        ],
        "expected": "O teste passa: a lista resultante é `[\"caderno\", \"caneta\", \"régua\"]` e contém 3 itens.",
        "solution": "def ordenar_materiais(materiais):\n    return sorted(materiais)\n\ndef test_materiais_em_ordem():\n    resultado = ordenar_materiais([\"régua\", \"caderno\", \"caneta\"])\n    assert resultado == [\"caderno\", \"caneta\", \"régua\"]\n    assert len(resultado) == 3",
        "explanation": "Duas verificações testam aspectos diferentes do comportamento: a ordem dos itens e a quantidade preservada na lista."
      },
      {
        "title": "Teste uma condição de limite",
        "guide": [
          "Instale pytest com `python -m pip install pytest`.",
          "Salve a solução em `test_frete.py`.",
          "Execute `python -m pytest test_frete.py` e confira os dois valores de fronteira."
        ],
        "expected": "Os dois testes passam: pedido de 99 paga frete 12; pedido de 100 paga frete 0.",
        "solution": "def calcular_frete(total):\n    if total >= 100:\n        return 0\n    return 12\n\ndef test_frete_abaixo_do_limite():\n    assert calcular_frete(99) == 12\n\ndef test_frete_no_limite():\n    assert calcular_frete(100) == 0",
        "explanation": "Testar valores imediatamente abaixo e no limite ajuda a detectar regressões em uma condição de negócio. Cada função `test_` verifica um caso específico."
      },
      {
        "title": "Leia a saída detalhada",
        "guide": [
          "Instale pytest com `python -m pip install pytest`.",
          "Salve a solução em `test_saudacao.py`.",
          "Execute `python -m pytest -v test_saudacao.py` para mostrar o nome do teste."
        ],
        "expected": "A execução detalhada lista `test_montar_saudacao` como aprovado e termina com `1 passed`.",
        "solution": "def montar_saudacao(nome):\n    return f\"Olá, {nome}!\"\n\ndef test_montar_saudacao():\n    assert montar_saudacao(\"Bia\") == \"Olá, Bia!\"",
        "explanation": "A opção `-v` ativa o modo verboso: o pytest mostra os nomes dos testes além do resumo, o que facilita acompanhar uma suíte maior."
      },
      {
        "title": "Evite regressão na pontuação",
        "guide": [
          "Instale pytest com `python -m pip install pytest`.",
          "Salve a solução em `test_pontos.py`.",
          "Rode `python -m pytest test_pontos.py`; depois, altere temporariamente a fórmula para perceber a falha."
        ],
        "expected": "O teste passa com resultado `13`: 2 pontos por acerto e 3 pontos extras por bônus.",
        "solution": "def calcular_pontos(acertos, bonus):\n    return acertos * 2 + bonus\n\ndef test_pontos_com_bonus():\n    assert calcular_pontos(5, 3) == 13",
        "explanation": "Um teste de regressão registra um comportamento correto para que uma alteração futura não o quebre sem ser percebida. O valor esperado vem da regra definida."
      },
      {
        "title": "Meça cobertura do módulo",
        "guide": [
          "Instale pytest e o complemento externo de cobertura com `python -m pip install pytest pytest-cov`.",
          "Crie `preco.py` com a função indicada e `test_preco.py` com o teste abaixo.",
          "Na pasta desses arquivos, rode `python -m pytest --cov=preco test_preco.py`."
        ],
        "expected": "O teste passa e o relatório de cobertura inclui o módulo `preco.py` com 100% de cobertura das suas linhas executáveis.",
        "solution": "# Arquivo preco.py\ndef preco_com_desconto(preco, desconto):\n    return preco - desconto\n\n# Arquivo test_preco.py\nfrom preco import preco_com_desconto\n\ndef test_preco_com_desconto():\n    assert preco_com_desconto(50, 8) == 42",
        "explanation": "`pytest --cov=preco` usa o plugin pytest-cov para indicar quais linhas do módulo `preco` foram executadas pelos testes. Cobertura ajuda a localizar trechos não exercitados, mas não prova sozinha que a lógica está correta."
      }
    ]
  },
  "18": {
    "title": "Qualidade de código",
    "exercises": [
      {
        "title": "Deixe o cálculo legível com Black",
        "guide": [
          "No terminal, crie uma pasta chamada `pratica_black` e entre nela.",
          "Crie `preco.py` com o código inicial mostrado na solução.",
          "Se ainda não tiver Black instalado, rode `python -m pip install black`; depois execute `black preco.py`.",
          "Execute o arquivo Python e confira o valor calculado."
        ],
        "expected": "Black padroniza os espaços nas atribuições e na soma de `preco.py`; ao executar o programa, aparece `15`.",
        "solution": "mkdir -p pratica_black\ncd pratica_black\nprintf 'preco=10\\nfrete=5\\ntotal=preco+frete\\nprint(total)\\n' > preco.py\npython -m pip install black\nblack preco.py\npython preco.py",
        "explanation": "Black aplica um estilo consistente automaticamente. Ele ajusta a apresentação sem mudar o cálculo realizado pelo programa."
      },
      {
        "title": "Encontre um nome não utilizado com Ruff",
        "guide": [
          "Crie `pratica_ruff` e salve nela o arquivo `mensagem.py` conforme a solução.",
          "Instale Ruff com `python -m pip install ruff`, se necessário.",
          "Execute `ruff check mensagem.py`, leia o aviso, remova a linha da variável não usada e verifique novamente."
        ],
        "expected": "A checagem inicial aponta `F841` para `rascunho`. Depois de remover essa atribuição, Ruff informa `All checks passed!`; a execução imprime `Olá, Bia!`.",
        "solution": "mkdir -p pratica_ruff\ncd pratica_ruff\nprintf 'rascunho = 3\\nnome = \\\"Bia\\\"\\nprint(f\\\"Olá, {nome}!\\\")\\n' > mensagem.py\npython -m pip install ruff\nruff check mensagem.py\n# Remova a linha rascunho = 3 de mensagem.py.\nruff check mensagem.py\npython mensagem.py",
        "explanation": "Ruff verifica regras de qualidade e aponta problemas como uma variável local sem uso. Remover uma instrução desnecessária deixa o arquivo mais claro."
      },
      {
        "title": "Padronize a formatação com Ruff",
        "guide": [
          "Crie `pratica_format` e, dentro dela, `medidas.py` com o código da solução.",
          "Instale Ruff com `python -m pip install ruff`, caso ainda não esteja disponível.",
          "Rode `ruff format medidas.py`, confira o arquivo e execute-o."
        ],
        "expected": "Ruff formata `medidas.py`; a execução calcula a área e exibe `12`.",
        "solution": "mkdir -p pratica_format\ncd pratica_format\nprintf 'largura=4\\naltura=3\\narea=largura*altura\\nprint( area )\\n' > medidas.py\npython -m pip install ruff\nruff format medidas.py\npython medidas.py",
        "explanation": "`ruff format` reorganiza a aparência do código conforme um estilo consistente, preservando a operação e o resultado."
      },
      {
        "title": "Organize imports com isort",
        "guide": [
          "Crie `pratica_imports` e salve nela `resumo.py` com os imports inicialmente fora de ordem mostrados na solução.",
          "Instale isort com `python -m pip install isort`, se necessário.",
          "Execute `isort resumo.py` e confira se agora a ordem das linhas é `import json`, `import math`, `from pathlib import Path`.",
          "Rode o arquivo para verificar que continua funcionando."
        ],
        "expected": "Os imports passam a aparecer nesta ordem: `import json`, `import math`, `from pathlib import Path`. O programa imprime `3`.",
        "solution": "mkdir -p pratica_imports\ncd pratica_imports\nprintf 'from pathlib import Path\\nimport math\\nimport json\\n\\nprint(len(json.loads(\"[1, 2, 3]\")))\\n' > resumo.py\npython -m pip install isort\nisort resumo.py\npython resumo.py",
        "explanation": "isort organiza imports para facilitar a localização das dependências. A ferramenta muda a ordem das linhas, não o resultado do programa."
      },
      {
        "title": "Veja avisos antes de corrigir",
        "guide": [
          "Crie a pasta `pratica_revisao` e salve `contagem.py` conforme a solução.",
          "Instale Ruff com `python -m pip install ruff`, se necessário.",
          "Execute `ruff check contagem.py` e observe os dois avisos.",
          "Remova o import e a variável não utilizados e rode a checagem outra vez."
        ],
        "expected": "A primeira checagem aponta `F401` para o import não utilizado e `F841` para `total`. Após remover as duas linhas, Ruff informa `All checks passed!` e o programa imprime `3`.",
        "solution": "mkdir -p pratica_revisao\ncd pratica_revisao\nprintf 'import math\\n\\nquantidade = 3\\ntotal = quantidade\\nprint(quantidade)\\n' > contagem.py\npython -m pip install ruff\nruff check contagem.py\n# Remova import math e total = quantidade de contagem.py.\nruff check contagem.py\npython contagem.py",
        "explanation": "A revisão automática encontra imports e variáveis sem utilidade. A correção mantém somente as instruções necessárias para a saída pretendida."
      },
      {
        "title": "Confira a formatação sem modificar",
        "guide": [
          "Crie a pasta `pratica_conferencia` e salve nela `saudacao.py` com o conteúdo da solução.",
          "Instale Ruff usando `python -m pip install ruff`, caso necessário.",
          "Execute `ruff format --check saudacao.py` antes de formatar.",
          "Aplique `ruff format saudacao.py` e repita a checagem."
        ],
        "expected": "Antes de formatar, a checagem indica que `saudacao.py` precisa ser formatado. Depois, `ruff format --check saudacao.py` informa `1 file already formatted`.",
        "solution": "mkdir -p pratica_conferencia\ncd pratica_conferencia\nprintf 'nome=\\\"Lia\\\"\\nprint(  \\\"Oi,\\\",nome )\\n' > saudacao.py\npython -m pip install ruff\nruff format --check saudacao.py\nruff format saudacao.py\nruff format --check saudacao.py",
        "explanation": "A opção `--check` verifica a formatação sem reescrever o arquivo. Se houver diferenças, o comando de formatação as aplica."
      },
      {
        "title": "Formate todos os arquivos da pasta",
        "guide": [
          "Crie a pasta `pratica_projeto` e dois arquivos Python nela, usando os conteúdos da solução.",
          "Instale Black com `python -m pip install black`, caso necessário.",
          "Dentro da pasta, execute `black .`.",
          "Confira o estado final com `black --check .`."
        ],
        "expected": "`black .` formata os dois arquivos Python da pasta. `black --check .` confirma que os dois já estão formatados.",
        "solution": "mkdir -p pratica_projeto\ncd pratica_projeto\nprintf 'item=\\\"caderno\\\"\\nprint(item)\\n' > item.py\nprintf 'quantidade=2\\nprint(quantidade)\\n' > estoque.py\npython -m pip install black\nblack .\nblack --check .",
        "explanation": "O ponto em `black .` representa a pasta atual. O formatador percorre o projeto e padroniza os arquivos Python que encontra ali."
      },
      {
        "title": "Revise os arquivos do projeto com Ruff",
        "guide": [
          "Crie `pratica_check` e salve nela os dois arquivos Python mostrados na solução.",
          "Instale Ruff com `python -m pip install ruff`, caso ainda não esteja instalado.",
          "Execute `ruff check .` dentro da pasta e observe o aviso em `dados.py`.",
          "Remova a variável sem uso e execute `ruff check .` novamente."
        ],
        "expected": "Na primeira checagem, Ruff informa que `rascunho` não é usado em `dados.py`. Depois da remoção, `ruff check .` informa `All checks passed!`.",
        "solution": "mkdir -p pratica_check\ncd pratica_check\nprintf 'cidade = \\\"Recife\\\"\\nprint(cidade)\\n' > local.py\nprintf 'rascunho = 8\\nvalor = 4\\nprint(valor)\\n' > dados.py\npython -m pip install ruff\nruff check .\n# Remova a linha rascunho = 8 de dados.py.\nruff check .",
        "explanation": "`ruff check .` revisa os arquivos da pasta atual, sem exigir que cada nome seja informado. O aviso aponta a correção necessária."
      },
      {
        "title": "Formate e confira o estado final",
        "guide": [
          "Crie `pratica_estilo` e salve nela `totais.py` com o código da solução.",
          "Instale Ruff e Black com `python -m pip install ruff black`, se necessário.",
          "Aplique `ruff format .` e confira com `ruff format --check .`.",
          "Valide também com `black --check .` e execute o arquivo."
        ],
        "expected": "Ruff formata `totais.py`; as checagens `ruff format --check .` e `black --check .` não encontram alterações necessárias. A execução imprime `15`.",
        "solution": "mkdir -p pratica_estilo\ncd pratica_estilo\nprintf 'primeiro=6\\nsegundo=9\\ntotal=primeiro+segundo\\nprint(total)\\n' > totais.py\npython -m pip install ruff black\nruff format .\nruff format --check .\nblack --check .\npython totais.py",
        "explanation": "Ruff e Black verificam formatação. Escolher um formatador para aplicar e usar as checagens depois ajuda a manter o projeto consistente."
      },
      {
        "title": "Organize imports e revise o arquivo",
        "guide": [
          "Crie `pratica_final` e salve `lista.py` com os imports inicialmente fora de ordem mostrados na solução.",
          "Instale Ruff e isort com `python -m pip install ruff isort`, se necessário.",
          "Execute `isort lista.py`; depois confira se `import json` aparece antes de `import math` e rode `ruff check lista.py`.",
          "Rode o programa para conferir a saída."
        ],
        "expected": "Os imports ficam em ordem alfabética: `import json` antes de `import math`. Ruff informa `All checks passed!` e a execução imprime `['azul', 'verde']`.",
        "solution": "mkdir -p pratica_final\ncd pratica_final\nprintf 'import math\\nimport json\\n\\ncores = json.loads(\"[\\\"azul\\\", \\\"verde\\\"]\")\\nprint(cores)\\n' > lista.py\npython -m pip install ruff isort\nisort lista.py\nruff check lista.py\npython lista.py",
        "explanation": "isort organiza as dependências e Ruff revisa regras de qualidade. Aplicar ferramentas com funções distintas facilita a manutenção do projeto."
      }
    ]
  },
  "19": {
    "title": "Debug e logs",
    "exercises": [
      {
        "title": "Registre o início de uma tarefa",
        "guide": [
          "Importe `logging` e configure o nível `INFO` com formato `%(levelname)s: %(message)s`.",
          "Registre que o relatório diário começou a ser preparado.",
          "Execute o arquivo e confira a linha exibida no terminal."
        ],
        "expected": "O terminal mostra exatamente `INFO: Preparando relatório diário`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\nlogging.info(\"Preparando relatório diário\")",
        "explanation": "`logging.info()` registra uma informação útil sobre o andamento do programa. O formato configurado deixa o nível e a mensagem visíveis sem acrescentar horários variáveis."
      },
      {
        "title": "Anote o carregamento de uma lista",
        "guide": [
          "Configure `logging` para mostrar mensagens `INFO` no formato `%(levelname)s: %(message)s`.",
          "Crie uma lista local com os nomes `Lia` e `Rui`.",
          "Registre com `logging.info()` quantos nomes foram carregados, usando `len()` e um f-string."
        ],
        "expected": "O terminal mostra exatamente `INFO: 2 nomes carregados`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\nnomes = [\"Lia\", \"Rui\"]\nlogging.info(f\"{len(nomes)} nomes carregados\")",
        "explanation": "Uma mensagem de log pode incluir um valor calculado. `len(nomes)` conta os elementos e `logging.info()` registra essa informação de execução."
      },
      {
        "title": "Registre uma condição de erro",
        "guide": [
          "Configure `logging` para mostrar mensagens `ERROR` e use o formato `%(levelname)s: %(message)s`.",
          "Considere que uma quantidade negativa é inválida para o estoque.",
          "Use `logging.error()` para registrar a mensagem `Quantidade inválida: -3`."
        ],
        "expected": "O terminal mostra exatamente `ERROR: Quantidade inválida: -3`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.ERROR, format=\"%(levelname)s: %(message)s\")\nquantidade = -3\nlogging.error(f\"Quantidade inválida: {quantidade}\")",
        "explanation": "`logging.error()` destaca uma situação problemática. O nível configurado como `ERROR` permite exibir essa mensagem de erro."
      },
      {
        "title": "Compare informação e erro",
        "guide": [
          "Configure o nível `INFO` e o formato `%(levelname)s: %(message)s`.",
          "Registre que a conferência começou com `logging.info()`.",
          "Registre com `logging.error()` que o código do item `A7` não foi encontrado."
        ],
        "expected": "Aparecem, nesta ordem, `INFO: Conferência iniciada` e `ERROR: Código A7 não encontrado`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\nlogging.info(\"Conferência iniciada\")\ncodigo = \"A7\"\nlogging.error(f\"Código {codigo} não encontrado\")",
        "explanation": "Os níveis ajudam a distinguir uma informação normal de um problema. Com o nível mínimo `INFO`, tanto mensagens `INFO` quanto `ERROR` são exibidas."
      },
      {
        "title": "Inspecione uma variável com breakpoint",
        "guide": [
          "Crie um arquivo Python com `subtotal = 12` e `frete = 3`.",
          "Calcule `total = subtotal + frete` e coloque `breakpoint()` na linha seguinte.",
          "Execute no terminal e, quando aparecer o prompt do depurador, digite `p total` e depois `c`."
        ],
        "expected": "O depurador mostra `15` para `p total`; após `c`, o programa termina normalmente.",
        "solution": "subtotal = 12\nfrete = 3\ntotal = subtotal + frete\nbreakpoint()\nprint(total)",
        "explanation": "`breakpoint()` pausa o programa e abre o depurador interativo. O comando `p total` consulta o valor naquele ponto, e `c` continua a execução."
      },
      {
        "title": "Confira o valor antes do cálculo",
        "guide": [
          "Atribua `preco = 8` e `unidades = 4`.",
          "Coloque `breakpoint()` antes da multiplicação `total = preco * unidades`.",
          "Execute o arquivo, consulte `p preco` e `p unidades`, e continue com `c`."
        ],
        "expected": "No depurador, `p preco` mostra `8` e `p unidades` mostra `4`; depois da continuação, o terminal mostra `32`.",
        "solution": "preco = 8\nunidades = 4\nbreakpoint()\ntotal = preco * unidades\nprint(total)",
        "explanation": "Uma pausa antes do cálculo permite verificar as entradas antes de investigar o resultado. O depurador mostra as variáveis existentes naquele ponto do programa."
      },
      {
        "title": "Use a pausa explícita do pdb",
        "guide": [
          "Importe `pdb` e defina `pontos = [2, 5, 7]`.",
          "Calcule `maior = max(pontos)` e coloque `pdb.set_trace()` logo depois.",
          "Execute, digite `p maior` no prompt do depurador e então `c`."
        ],
        "expected": "O depurador mostra `7` para `p maior`; a execução continua e imprime `Maior pontuação: 7`.",
        "solution": "import pdb\npontos = [2, 5, 7]\nmaior = max(pontos)\npdb.set_trace()\nprint(f\"Maior pontuação: {maior}\")",
        "explanation": "`pdb.set_trace()` cria uma pausa explícita no depurador da biblioteca padrão. Assim é possível inspecionar `maior` antes de deixar o programa seguir."
      },
      {
        "title": "Encontre um divisor trocado",
        "guide": [
          "Use os valores locais `total = 20` e `partes = 4` para reproduzir uma divisão com defeito.",
          "Insira `breakpoint()` depois do cálculo e execute o arquivo.",
          "No depurador, consulte `p resultado` e `p partes`; corrija a expressão para dividir `total` por `partes` e rode novamente sem a pausa."
        ],
        "expected": "A expressão corrigida produz `5.0`, exibido como `Resultado por parte: 5.0`.",
        "solution": "total = 20\npartes = 4\nresultado = total / total\n# Durante a investigação, breakpoint() aqui mostra que resultado vale 1.0.\n# Correção: dividir por partes.\nresultado = total / partes\nprint(f\"Resultado por parte: {resultado}\")",
        "explanation": "O depurador ajuda a conferir se o valor calculado faz sentido; comparar `resultado` com `partes` revela o denominador repetido por engano. A linha corrigida usa a variável certa."
      },
      {
        "title": "Registre o valor investigado",
        "guide": [
          "Configure o nível `INFO` e o formato `%(levelname)s: %(message)s`.",
          "Defina `temperatura = 21` e registre com `logging.info()` o valor lido.",
          "Mostre em seguida a mensagem `Leitura concluída`."
        ],
        "expected": "Aparecem, nesta ordem, `INFO: Temperatura lida: 21` e `Leitura concluída`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\ntemperatura = 21\nlogging.info(f\"Temperatura lida: {temperatura}\")\nprint(\"Leitura concluída\")",
        "explanation": "O log preserva um dado útil para investigar a execução, enquanto `print()` informa a conclusão ao usuário. Os dois podem coexistir com propósitos diferentes."
      },
      {
        "title": "Investigue e registre uma falha local",
        "guide": [
          "Configure `logging` no nível `INFO`, usando o formato `%(levelname)s: %(message)s`.",
          "Defina `codigo = \"X0\"` e use `breakpoint()` antes de registrar o problema.",
          "Execute, confira `p codigo` no depurador, continue com `c` e observe o log de erro."
        ],
        "expected": "O depurador mostra `'X0'`; ao continuar, aparece `ERROR: Código X0 ausente no catálogo local`.",
        "solution": "import logging\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\ncodigo = \"X0\"\nbreakpoint()\nlogging.error(f\"Código {codigo} ausente no catálogo local\")",
        "explanation": "A pausa permite inspecionar o dado antes de prosseguir. Depois, `logging.error()` registra uma falha concreta com o valor que ajudou a identificá-la."
      }
    ]
  },
  "20": {
    "title": "Banco de dados",
    "exercises": [
      {
        "title": "Abra um banco temporário",
        "guide": [
          "Importe `sqlite3` e conecte-se ao banco em memória usando `sqlite3.connect(\":memory:\")`.",
          "Guarde a conexão em `conexao` e mostre se ela foi criada com `print(conexao is not None)`.",
          "Feche a conexão com `conexao.close()` ao terminar."
        ],
        "expected": "A tela deve mostrar `True`. O banco existe apenas durante a execução e não cria um arquivo no computador.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\nprint(conexao is not None)\nconexao.close()",
        "explanation": "`sqlite3.connect()` abre uma conexão SQLite. O caminho especial `:memory:` cria um banco temporário em memória, útil para praticar sem deixar arquivos no disco."
      },
      {
        "title": "Crie uma tabela de livros",
        "guide": [
          "Conecte-se a `:memory:` e crie um cursor com `conexao.cursor()`.",
          "Use `cursor.execute()` para criar a tabela `livros`, com `titulo` como texto e `paginas` como inteiro.",
          "Consulte `sqlite_master` para conferir as tabelas e mostre os nomes encontrados."
        ],
        "expected": "A consulta deve mostrar uma lista contendo somente a tabela criada: `[('livros',)]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE livros (titulo TEXT, paginas INTEGER)\")\ncursor.execute(\"SELECT name FROM sqlite_master WHERE type = 'table'\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "Uma tabela organiza dados em colunas. `CREATE TABLE` define sua estrutura, e `fetchall()` retorna todas as linhas produzidas pela consulta."
      },
      {
        "title": "Registre uma tarefa",
        "guide": [
          "Crie em memória a tabela `tarefas`, com as colunas `descricao` e `concluida`.",
          "Insira a tarefa `Estudar SQL` com valor `0` para indicar que ainda não foi concluída.",
          "Use `commit()` para confirmar a alteração e consulte os dados com `fetchall()`."
        ],
        "expected": "A consulta deve retornar ` [('Estudar SQL', 0)]` (sem o espaço inicial): `[('Estudar SQL', 0)]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE tarefas (descricao TEXT, concluida INTEGER)\")\ncursor.execute(\"INSERT INTO tarefas VALUES (?, ?)\", (\"Estudar SQL\", 0))\nconexao.commit()\ncursor.execute(\"SELECT descricao, concluida FROM tarefas\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "`INSERT INTO` grava uma linha; os `?` recebem os valores da tupla, sem montar SQL juntando textos. `commit()` confirma a mudança na transação."
      },
      {
        "title": "Cadastre duas cidades",
        "guide": [
          "Crie uma tabela `cidades` com as colunas `nome` e `estado`.",
          "Insira Recife/PE e Manaus/AM usando `cursor.execute()` para cada registro.",
          "Confirme com `commit()` e consulte todas as linhas em ordem de nome."
        ],
        "expected": "O resultado deve ser `[('Manaus', 'AM'), ('Recife', 'PE')]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE cidades (nome TEXT, estado TEXT)\")\ncursor.execute(\"INSERT INTO cidades VALUES (?, ?)\", (\"Recife\", \"PE\"))\ncursor.execute(\"INSERT INTO cidades VALUES (?, ?)\", (\"Manaus\", \"AM\"))\nconexao.commit()\ncursor.execute(\"SELECT nome, estado FROM cidades ORDER BY nome\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "Cada comando `INSERT` acrescenta um registro. `ORDER BY nome` define uma ordem previsível para a consulta; `fetchall()` devolve todas as linhas nessa ordem."
      },
      {
        "title": "Consulte produtos de uma categoria",
        "guide": [
          "Crie a tabela `produtos` com `nome`, `categoria` e `preco`.",
          "Cadastre `Caneca`, categoria `cozinha`, preço 25, e `Caderno`, categoria `papelaria`, preço 12.",
          "Use `SELECT` com `WHERE` para consultar apenas os produtos de `cozinha` e mostre `fetchall()`."
        ],
        "expected": "A consulta deve mostrar apenas `[('Caneca', 25.0)]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE produtos (nome TEXT, categoria TEXT, preco REAL)\")\ncursor.execute(\"INSERT INTO produtos VALUES (?, ?, ?)\", (\"Caneca\", \"cozinha\", 25.0))\ncursor.execute(\"INSERT INTO produtos VALUES (?, ?, ?)\", (\"Caderno\", \"papelaria\", 12.0))\nconexao.commit()\ncursor.execute(\"SELECT nome, preco FROM produtos WHERE categoria = ?\", (\"cozinha\",))\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "`WHERE` filtra as linhas de acordo com uma condição. O valor da categoria é passado como parâmetro, assim como os valores usados na inserção."
      },
      {
        "title": "Conte inscrições por status",
        "guide": [
          "Crie uma tabela `inscricoes` com `aluno` e `status`.",
          "Insira Ana e Beto com status `ativa`, e Caio com status `pendente`.",
          "Consulte quantas inscrições estão ativas usando `COUNT(*)` e mostre o resultado."
        ],
        "expected": "A consulta retorna `[(2,)]`, pois duas inscrições têm status `ativa`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE inscricoes (aluno TEXT, status TEXT)\")\ncursor.execute(\"INSERT INTO inscricoes VALUES (?, ?)\", (\"Ana\", \"ativa\"))\ncursor.execute(\"INSERT INTO inscricoes VALUES (?, ?)\", (\"Beto\", \"ativa\"))\ncursor.execute(\"INSERT INTO inscricoes VALUES (?, ?)\", (\"Caio\", \"pendente\"))\nconexao.commit()\ncursor.execute(\"SELECT COUNT(*) FROM inscricoes WHERE status = ?\", (\"ativa\",))\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "`COUNT(*)` pede ao SQLite a quantidade de linhas que atende ao filtro. Mesmo quando a consulta agrega dados, `fetchall()` devolve o resultado como uma lista de tuplas."
      },
      {
        "title": "Atualize o estoque",
        "guide": [
          "Crie uma tabela `estoque` com `item` e `quantidade`, e cadastre 8 cadernos.",
          "Use `UPDATE` para mudar a quantidade de `Caderno` para 5.",
          "Confirme com `commit()` e consulte o registro atualizado."
        ],
        "expected": "A consulta deve retornar `[('Caderno', 5)]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE estoque (item TEXT, quantidade INTEGER)\")\ncursor.execute(\"INSERT INTO estoque VALUES (?, ?)\", (\"Caderno\", 8))\nconexao.commit()\ncursor.execute(\"UPDATE estoque SET quantidade = ? WHERE item = ?\", (5, \"Caderno\"))\nconexao.commit()\ncursor.execute(\"SELECT item, quantidade FROM estoque\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "`UPDATE` altera uma linha existente. A condição `WHERE item = ?` limita a mudança ao caderno, e `commit()` confirma o novo valor."
      },
      {
        "title": "Remova um convite específico",
        "guide": [
          "Crie a tabela `convites` e cadastre os códigos `A10` e `B20`.",
          "Use `DELETE` com uma condição para remover somente o código `A10`.",
          "Confirme a alteração e consulte os códigos restantes em ordem alfabética."
        ],
        "expected": "Depois da remoção, o resultado é `[('B20',)]`.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE convites (codigo TEXT)\")\ncursor.execute(\"INSERT INTO convites VALUES (?)\", (\"A10\",))\ncursor.execute(\"INSERT INTO convites VALUES (?)\", (\"B20\",))\nconexao.commit()\ncursor.execute(\"DELETE FROM convites WHERE codigo = ?\", (\"A10\",))\nconexao.commit()\ncursor.execute(\"SELECT codigo FROM convites ORDER BY codigo\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "`DELETE` remove registros que correspondem à condição. Usar `WHERE` evita apagar todos os convites; a consulta final confirma exatamente qual linha permaneceu."
      },
      {
        "title": "Some valores armazenados",
        "guide": [
          "Crie uma tabela `vendas` com as colunas `produto` e `valor`.",
          "Insira `Livro` por 30.0 e `Caneta` por 5.0, depois confirme com `commit()`.",
          "Consulte `SUM(valor)` e `COUNT(*)` para obter o total e a quantidade de vendas."
        ],
        "expected": "A consulta retorna `[(35.0, 2)]`: o valor somado é 35.0 e há 2 vendas.",
        "solution": "import sqlite3\n\nconexao = sqlite3.connect(\":memory:\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE vendas (produto TEXT, valor REAL)\")\ncursor.execute(\"INSERT INTO vendas VALUES (?, ?)\", (\"Livro\", 30.0))\ncursor.execute(\"INSERT INTO vendas VALUES (?, ?)\", (\"Caneta\", 5.0))\nconexao.commit()\ncursor.execute(\"SELECT SUM(valor), COUNT(*) FROM vendas\")\nprint(cursor.fetchall())\nconexao.close()",
        "explanation": "SQLite pode calcular valores diretamente na consulta: `SUM` soma a coluna e `COUNT(*)` conta registros. O resultado da consulta continua sendo obtido com `fetchall()`."
      },
      {
        "title": "Consulte com SQLAlchemy",
        "guide": [
          "Instale a dependência externa no ambiente Python com `python -m pip install sqlalchemy`; ela não faz parte da biblioteca padrão.",
          "Use `create_engine()` com `sqlite:///:memory:` e o bloco `engine.begin()` para executar as instruções na transação.",
          "Crie uma tabela, insira `Lia` e consulte os nomes com `text()`; mostre as linhas retornadas."
        ],
        "expected": "Com SQLAlchemy instalado, o programa mostra `[('Lia',)]`.",
        "solution": "from sqlalchemy import create_engine, text\n\nengine = create_engine(\"sqlite:///:memory:\")\nwith engine.begin() as conexao:\n    conexao.execute(text(\"CREATE TABLE alunos (nome TEXT)\"))\n    conexao.execute(text(\"INSERT INTO alunos (nome) VALUES (:nome)\"), {\"nome\": \"Lia\"})\n    resultado = conexao.execute(text(\"SELECT nome FROM alunos\"))\n    print(resultado.fetchall())\nengine.dispose()",
        "explanation": "SQLAlchemy é uma biblioteca externa que oferece uma camada de conexão e execução de SQL. `engine.begin()` administra a transação e confirma as alterações ao sair do bloco sem erro; `fetchall()` reúne as linhas consultadas."
      }
    ]
  },
  "21": {
    "title": "APIs e requisições",
    "exercises": [
      {
        "title": "Prepare uma resposta simulada",
        "guide": [
          "Instale `requests` no ambiente ativo com `python -m pip install requests`; ele não faz parte da biblioteca padrão.",
          "Crie uma resposta simulada com código HTTP 200 e passe-a para `requests.get()` usando `unittest.mock.patch`.",
          "Mostre o `status_code` retornado sem acessar a internet."
        ],
        "expected": "A saída deve ser `200`, e nenhuma conexão remota deve ser feita.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nresposta_simulada = Mock(status_code=200)\nwith patch(\"requests.get\", return_value=resposta_simulada):\n    resposta = requests.get(\"https://api.exemplo.test/status\", timeout=3)\n    print(resposta.status_code)",
        "explanation": "`requests.get()` representa uma consulta GET. O `patch` faz a chamada receber uma resposta local simulada, e `status_code` informa o código HTTP; assim, é possível praticar sem depender da rede."
      },
      {
        "title": "Verifique se a consulta deu certo",
        "guide": [
          "Simule com `Mock` uma resposta de GET cujo `status_code` seja 200.",
          "Use `if` para mostrar uma mensagem de sucesso quando o código for 200.",
          "Mantenha a chamada interceptada com `patch` para não acessar a internet."
        ],
        "expected": "A saída deve ser `Consulta concluída com sucesso.`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nresposta_simulada = Mock(status_code=200)\nwith patch(\"requests.get\", return_value=resposta_simulada):\n    resposta = requests.get(\"https://api.exemplo.test/saude\", timeout=3)\n    if resposta.status_code == 200:\n        print(\"Consulta concluída com sucesso.\")",
        "explanation": "A resposta HTTP tem um código que o programa pode conferir. `status_code == 200` é uma verificação simples de sucesso; a resposta simulada torna o resultado previsível."
      },
      {
        "title": "Reconheça uma página não encontrada",
        "guide": [
          "Prepare uma resposta simulada de GET com `status_code` igual a 404.",
          "Faça a chamada dentro de um `patch` e verifique o código com `if` e `else`.",
          "Mostre a mensagem correspondente ao resultado."
        ],
        "expected": "A saída deve ser `Recurso não encontrado (404).`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nresposta_simulada = Mock(status_code=404)\nwith patch(\"requests.get\", return_value=resposta_simulada):\n    resposta = requests.get(\"https://api.exemplo.test/livro\", timeout=3)\n    if resposta.status_code == 200:\n        print(\"Consulta concluída.\")\n    else:\n        print(\"Recurso não encontrado (404).\")",
        "explanation": "O código 404 indica que o recurso não foi encontrado. O `if` avalia o status recebido e o `else` trata o caso diferente de 200, sem precisar consultar um servidor real."
      },
      {
        "title": "Confira o endereço da consulta",
        "guide": [
          "Defina o endereço de exemplo `https://api.exemplo.test/clima` em uma variável.",
          "Simule uma resposta 200 e use `patch` para interceptar `requests.get()`.",
          "Mostre o endereço passado à chamada e o código da resposta."
        ],
        "expected": "A saída deve ter duas linhas: `https://api.exemplo.test/clima` e `200`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nurl = \"https://api.exemplo.test/clima\"\nresposta_simulada = Mock(status_code=200)\nwith patch(\"requests.get\", return_value=resposta_simulada) as consulta:\n    resposta = requests.get(url, timeout=3)\n    print(consulta.call_args.args[0])\n    print(resposta.status_code)",
        "explanation": "A variável `url` guarda o endereço usado pela requisição. O mock registra os argumentos recebidos, permitindo conferir o destino e o `status_code` de forma local e determinística."
      },
      {
        "title": "Consulte dois endereços de exemplo",
        "guide": [
          "Prepare duas respostas simuladas com status 200 e 404, nessa ordem.",
          "Faça duas chamadas GET sob o mesmo `patch`, com `timeout` em cada uma.",
          "Mostre o `status_code` de cada resposta, sem usar um laço."
        ],
        "expected": "A saída deve ser `200` na primeira linha e `404` na segunda.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nrespostas_simuladas = [Mock(status_code=200), Mock(status_code=404)]\nwith patch(\"requests.get\", side_effect=respostas_simuladas):\n    primeira = requests.get(\"https://api.exemplo.test/itens\", timeout=3)\n    segunda = requests.get(\"https://api.exemplo.test/itens/99\", timeout=3)\n    print(primeira.status_code)\n    print(segunda.status_code)",
        "explanation": "`side_effect` fornece uma resposta simulada diferente para cada chamada. Cada GET recebe um `status_code` próprio, mostrando que consultas distintas podem ter resultados HTTP distintos."
      },
      {
        "title": "Envie dados com POST",
        "guide": [
          "Monte um dicionário de demonstração com `nome` igual a `Lia`.",
          "Simule o POST com uma resposta de status 201 e intercepte `requests.post()` usando `patch`.",
          "Passe o dicionário em `json` e mostre o código retornado."
        ],
        "expected": "A saída deve ser `201`; a chamada simulada deve receber `{'nome': 'Lia'}` no argumento `json`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\ndados_demo = {\"nome\": \"Lia\"}\nresposta_simulada = Mock(status_code=201)\nwith patch(\"requests.post\", return_value=resposta_simulada) as envio:\n    resposta = requests.post(\"https://api.exemplo.test/pessoas\", json=dados_demo, timeout=3)\n    print(resposta.status_code)\n    print(envio.call_args.kwargs[\"json\"])",
        "explanation": "`requests.post()` envia dados ao endereço indicado; `json` contém os dados de demonstração. O status 201 é usado aqui para representar uma criação aceita. O mock evita enviar qualquer dado a um serviço externo."
      },
      {
        "title": "Compare GET e POST",
        "guide": [
          "Simule uma resposta 200 para GET e uma resposta 201 para POST.",
          "Intercepte as duas funções com `patch` e faça uma chamada de cada tipo, com timeout.",
          "Mostre primeiro o status do GET e depois o do POST."
        ],
        "expected": "A primeira linha deve ser `GET: 200` e a segunda `POST: 201`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nwith patch(\"requests.get\", return_value=Mock(status_code=200)), patch(\"requests.post\", return_value=Mock(status_code=201)):\n    resposta_get = requests.get(\"https://api.exemplo.test/registro\", timeout=3)\n    resposta_post = requests.post(\"https://api.exemplo.test/registro\", json={\"nome\": \"Rui\"}, timeout=3)\n    print(\"GET:\", resposta_get.status_code)\n    print(\"POST:\", resposta_post.status_code)",
        "explanation": "GET e POST são métodos de requisição diferentes. Aqui cada método recebe uma resposta simulada independente, e `status_code` permite observar o resultado de cada chamada."
      },
      {
        "title": "Trate um erro de servidor",
        "guide": [
          "Crie uma resposta de GET simulada com status 503.",
          "Use `patch` para garantir que a requisição não saia do computador.",
          "Mostre uma mensagem específica quando o código for 503 e uma mensagem alternativa nos demais casos."
        ],
        "expected": "A saída deve ser `Serviço indisponível (503).`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nwith patch(\"requests.get\", return_value=Mock(status_code=503)):\n    resposta = requests.get(\"https://api.exemplo.test/relatorio\", timeout=3)\n    if resposta.status_code == 503:\n        print(\"Serviço indisponível (503).\")\n    else:\n        print(\"Outro resultado HTTP.\")",
        "explanation": "O status 503 representa indisponibilidade temporária do serviço. Conferir o código recebido antes de decidir a mensagem é uma forma inicial de tratar respostas HTTP."
      },
      {
        "title": "Confirme os dados enviados",
        "guide": [
          "Crie um dicionário fixo de demonstração com `produto` igual a `caderno` e `quantidade` igual a 2.",
          "Faça um POST simulado e confira os argumentos registrados pelo mock.",
          "Mostre o dicionário enviado e o status 201 recebido."
        ],
        "expected": "A saída deve mostrar `{'produto': 'caderno', 'quantidade': 2}` e depois `201`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\ndados_demo = {\"produto\": \"caderno\", \"quantidade\": 2}\nwith patch(\"requests.post\", return_value=Mock(status_code=201)) as envio:\n    resposta = requests.post(\"https://api.exemplo.test/pedidos\", json=dados_demo, timeout=3)\n    print(envio.call_args.kwargs[\"json\"])\n    print(resposta.status_code)",
        "explanation": "O mock permite inspecionar o argumento `json` recebido por `requests.post()` sem transmitir os dados. O dicionário fixo é apenas demonstração, e o código 201 é a resposta simulada."
      },
      {
        "title": "Escolha a mensagem pelo status",
        "guide": [
          "Prepare duas respostas GET simuladas: uma com status 200 e outra com status 500.",
          "Faça as chamadas com `patch` e `timeout`, verificando cada `status_code` com condicionais.",
          "Mostre uma mensagem de sucesso para 200 e uma mensagem de falha para 500."
        ],
        "expected": "A saída deve ser `Dados recebidos.` e, na linha seguinte, `Falha no serviço (500).`.",
        "solution": "import requests\nfrom unittest.mock import Mock, patch\n\nrespostas_simuladas = [Mock(status_code=200), Mock(status_code=500)]\nwith patch(\"requests.get\", side_effect=respostas_simuladas):\n    resposta_ok = requests.get(\"https://api.exemplo.test/dados\", timeout=3)\n    resposta_erro = requests.get(\"https://api.exemplo.test/dados\", timeout=3)\n    if resposta_ok.status_code == 200:\n        print(\"Dados recebidos.\")\n    if resposta_erro.status_code == 500:\n        print(\"Falha no serviço (500).\")",
        "explanation": "As chamadas têm resultados diferentes e determinísticos. As condicionais usam `status_code` para escolher a mensagem adequada; nenhuma delas acessa a rede."
      }
    ]
  },
  "22": {
    "title": "JSON e APIs web",
    "exercises": [
      {
        "title": "Transforme um dicionário em JSON",
        "guide": [
          "Importe o módulo `json`, que faz parte do Python.",
          "Crie um dicionário com o nome `Nina` e a pontuação `12`.",
          "Use `json.dumps()` para transformar o dicionário em texto e mostre o resultado."
        ],
        "expected": "A linha exibida é `{\"nome\": \"Nina\", \"pontos\": 12}`.",
        "solution": "import json\n\naluno = {\"nome\": \"Nina\", \"pontos\": 12}\ntexto_json = json.dumps(aluno)\nprint(texto_json)",
        "explanation": "`json.dumps()` converte um valor Python compatível, como um dicionário, em uma string no formato JSON. A string pode ser exibida ou enviada por uma API."
      },
      {
        "title": "Leia dados JSON",
        "guide": [
          "Importe `json` e prepare uma string JSON com `produto` igual a `caderno` e `estoque` igual a `8`.",
          "Use `json.loads()` para converter a string em um valor Python.",
          "Mostre o nome do produto e a quantidade em linhas separadas."
        ],
        "expected": "A primeira linha exibida é `caderno` e a segunda é `8`.",
        "solution": "import json\n\ntexto_json = '{\"produto\": \"caderno\", \"estoque\": 8}'\ndados = json.loads(texto_json)\nprint(dados[\"produto\"])\nprint(dados[\"estoque\"])",
        "explanation": "`json.loads()` lê uma string JSON e cria valores Python correspondentes. Neste exemplo, o objeto JSON vira um dicionário, acessado pelas chaves `produto` e `estoque`."
      },
      {
        "title": "Faça uma ida e volta JSON",
        "guide": [
          "Crie um dicionário chamado `pedido` com o item `chá` e a quantidade `2`.",
          "Converta o dicionário para texto com `json.dumps()` e depois retorne a um valor Python com `json.loads()`.",
          "Mostre o item, a quantidade e o tipo do valor recuperado."
        ],
        "expected": "O programa mostra `chá`, `2` e `<class 'dict'>`, nessa ordem.",
        "solution": "import json\n\npedido = {\"item\": \"chá\", \"quantidade\": 2}\ntexto_json = json.dumps(pedido, ensure_ascii=False)\npedido_recuperado = json.loads(texto_json)\nprint(pedido_recuperado[\"item\"])\nprint(pedido_recuperado[\"quantidade\"])\nprint(type(pedido_recuperado))",
        "explanation": "`dumps()` serializa o dicionário como texto; `loads()` faz a conversão inversa. `ensure_ascii=False` mantém caracteres acentuados legíveis no texto JSON."
      },
      {
        "title": "Converta uma lista de cidades",
        "guide": [
          "Crie uma lista Python com `Belém` e `Natal`.",
          "Use `json.dumps()` para obter o texto JSON da lista.",
          "Use `json.loads()` nesse texto e mostre o segundo elemento recuperado."
        ],
        "expected": "A saída é `Natal`.",
        "solution": "import json\n\ncidades = [\"Belém\", \"Natal\"]\ntexto_json = json.dumps(cidades, ensure_ascii=False)\ncidades_lidas = json.loads(texto_json)\nprint(cidades_lidas[1])",
        "explanation": "Uma lista Python é representada como um array JSON e volta a ser uma lista quando lida com `loads()`. O índice `1` seleciona o segundo elemento."
      },
      {
        "title": "Escolha o formato do JSON",
        "guide": [
          "Importe `json` e crie um dicionário com `ativo` como `True` e `tentativas` como `3`.",
          "Converta-o usando `json.dumps()` com `indent=2`.",
          "Mostre o texto para observar a organização em várias linhas."
        ],
        "expected": "O texto exibido contém quatro linhas: `{`, `  \"ativo\": true,`, `  \"tentativas\": 3` e `}`. No JSON, o booleano aparece como `true` em minúsculas.",
        "solution": "import json\n\nconfiguracao = {\"ativo\": True, \"tentativas\": 3}\ntexto_json = json.dumps(configuracao, indent=2)\nprint(texto_json)",
        "explanation": "O argumento `indent=2` deixa o texto JSON mais fácil de ler. A conversão também traduz valores booleanos Python (`True` e `False`) para os valores JSON (`true` e `false`)."
      },
      {
        "title": "Crie uma rota Flask de status",
        "guide": [
          "Instale o Flask no ambiente ativo com `python -m pip install flask`; ele não faz parte da biblioteca padrão.",
          "Salve o código como `app.py` e crie uma rota `/status` que devolva um dicionário com `servico` e `online`.",
          "No terminal, na pasta do arquivo, execute `flask --app app run` e abra `http://127.0.0.1:5000/status` no navegador."
        ],
        "expected": "A rota local responde com JSON equivalente a `{'online': True, 'servico': 'PyTrilha'}` (no corpo HTTP, JSON válido: `\"online\": true` e `\"servico\": \"PyTrilha\"`).",
        "solution": "from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/status\")\ndef status():\n    return {\"servico\": \"PyTrilha\", \"online\": True}\n\n# Salve como app.py e execute na pasta do arquivo:\n# flask --app app run",
        "explanation": "Flask é um pacote externo. A rota associa o caminho `/status` a uma função; ao devolver um dicionário, Flask o transforma em uma resposta JSON."
      },
      {
        "title": "Personalize uma saudação Flask",
        "guide": [
          "Com Flask instalado, salve o exemplo como `app.py`.",
          "Defina a rota `/ola/<nome>` e faça a função receber o trecho `nome` do caminho.",
          "Execute `flask --app app run` e visite `http://127.0.0.1:5000/ola/Lia`."
        ],
        "expected": "Para o caminho `/ola/Lia`, a resposta JSON contém a chave `mensagem` com o valor `Olá, Lia!`.",
        "solution": "from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/ola/<nome>\")\ndef ola(nome):\n    return {\"mensagem\": f\"Olá, {nome}!\"}\n\n# Salve como app.py e execute na pasta do arquivo:\n# flask --app app run",
        "explanation": "O trecho `<nome>` da rota é um parâmetro de caminho: Flask o entrega à função como texto. A função monta um dicionário, convertido em JSON na resposta."
      },
      {
        "title": "Abra uma rota FastAPI",
        "guide": [
          "Instale as dependências externas com `python -m pip install fastapi uvicorn`.",
          "Salve o código em `main.py` e declare uma rota `/` que retorne uma mensagem curta.",
          "Na pasta do arquivo, execute `uvicorn main:app --reload` e acesse `http://127.0.0.1:8000/`."
        ],
        "expected": "A resposta da rota `/` é JSON com `mensagem` igual a `API pronta`.",
        "solution": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/\")\ndef inicio():\n    return {\"mensagem\": \"API pronta\"}\n\n# Salve como main.py e execute na pasta do arquivo:\n# uvicorn main:app --reload",
        "explanation": "FastAPI e Uvicorn são dependências externas. `@app.get(\"/\")` registra uma rota GET, e o dicionário retornado é enviado como JSON."
      },
      {
        "title": "Receba um número na rota",
        "guide": [
          "Use FastAPI instalado e crie, em `main.py`, a rota `/dobro/{numero}`.",
          "Faça a função receber `numero` como inteiro e retornar o valor recebido e seu dobro em um dicionário.",
          "Execute `uvicorn main:app --reload` e abra `http://127.0.0.1:8000/dobro/6`."
        ],
        "expected": "A resposta JSON tem `numero` igual a `6` e `dobro` igual a `12`.",
        "solution": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/dobro/{numero}\")\ndef dobro(numero: int):\n    return {\"numero\": numero, \"dobro\": numero * 2}\n\n# Salve como main.py e execute na pasta do arquivo:\n# uvicorn main:app --reload",
        "explanation": "O parâmetro entre chaves faz parte do caminho da rota. A anotação `int` indica que FastAPI deve interpretar esse trecho como inteiro; a função monta os dados JSON usando esse valor."
      },
      {
        "title": "Combine rota e dados JSON",
        "guide": [
          "Com FastAPI e Uvicorn instalados, crie em `main.py` uma rota GET `/perfil`.",
          "Retorne um dicionário com `nome` igual a `Ravi` e `trilhas_concluidas` igual a `4`.",
          "Execute `uvicorn main:app --reload` e consulte `http://127.0.0.1:8000/perfil`."
        ],
        "expected": "A rota `/perfil` responde com JSON equivalente a `{'nome': 'Ravi', 'trilhas_concluidas': 4}`; no corpo JSON, a chave `trilhas_concluidas` tem o número `4`.",
        "solution": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/perfil\")\ndef perfil():\n    return {\"nome\": \"Ravi\", \"trilhas_concluidas\": 4}\n\n# Salve como main.py e execute na pasta do arquivo:\n# uvicorn main:app --reload",
        "explanation": "Uma API web organiza respostas em rotas. Nesta, a função associada a `/perfil` devolve um dicionário Python que FastAPI converte em JSON para a resposta."
      }
    ]
  },
  "23": {
    "title": "Web scraping",
    "exercises": [
      {
        "title": "Encontre títulos no HTML",
        "guide": [
          "Instale a dependência externa BeautifulSoup com `python -m pip install beautifulsoup4` se ainda não estiver disponível.",
          "Crie uma string HTML local com dois elementos `<h2>` e use `BeautifulSoup` para analisá-la.",
          "Selecione os elementos com `find_all()` e mostre o texto de cada um."
        ],
        "expected": "A saída tem duas linhas: `Python básico` e `Prática diária`, nessa ordem.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<h2>Python básico</h2><h2>Prática diária</h2>\"\nsopa = BeautifulSoup(html, \"html.parser\")\nfor titulo in sopa.find_all(\"h2\"):\n    print(titulo.get_text())",
        "explanation": "BeautifulSoup transforma o HTML em uma estrutura pesquisável. `find_all(\"h2\")` seleciona todos os títulos desse tipo; o HTML fica local, então o exemplo não acessa nenhum site."
      },
      {
        "title": "Extraia links e rótulos",
        "guide": [
          "Use uma string HTML local com dois links `<a>` e seus atributos `href`.",
          "Analise a string com `BeautifulSoup` e percorra os links encontrados.",
          "Mostre o texto visível e o endereço de cada link."
        ],
        "expected": "Aparecem `Documentação — /docs` e `Exercícios — /pratica`, cada par em sua própria linha.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = '<a href=\"/docs\">Documentação</a><a href=\"/pratica\">Exercícios</a>'\nsopa = BeautifulSoup(html, \"html.parser\")\nfor link in sopa.find_all(\"a\"):\n    print(f\"{link.get_text()} — {link.get('href')}\")",
        "explanation": "Cada elemento de link tem texto visível e atributos. `get_text()` lê o rótulo, enquanto `get('href')` obtém o destino sem precisar visitar esse endereço."
      },
      {
        "title": "Leia uma página de teste local",
        "guide": [
          "Crie um objeto `requests.Response` de demonstração com `requests.models.Response()`; isso não faz uma chamada à internet.",
          "Defina `status_code` como `200` e `_content` como bytes de um pequeno HTML local.",
          "Passe o texto da resposta ao BeautifulSoup e mostre o título da página."
        ],
        "expected": "A saída é `Guia local`.",
        "solution": "import requests\nfrom bs4 import BeautifulSoup\n\nresposta = requests.models.Response()\nresposta.status_code = 200\nresposta._content = b\"<html><title>Guia local</title></html>\"\nsopa = BeautifulSoup(resposta.text, \"html.parser\")\nprint(sopa.title.get_text())",
        "explanation": "`requests` fornece o formato de resposta e `BeautifulSoup` interpreta o HTML. A resposta é construída no próprio programa; uma coleta real só deve ser feita em páginas públicas cuja consulta seja permitida."
      },
      {
        "title": "Confira o status antes de analisar",
        "guide": [
          "Crie uma resposta de demonstração local com código de status `404` e corpo HTML vazio.",
          "Use uma condição para analisar o conteúdo apenas quando o status for `200`.",
          "Mostre uma mensagem curta para o status diferente de sucesso."
        ],
        "expected": "A saída é `Página indisponível: 404`; nenhum título é processado.",
        "solution": "import requests\nfrom bs4 import BeautifulSoup\n\nresposta = requests.models.Response()\nresposta.status_code = 404\nresposta._content = b\"\"\nif resposta.status_code == 200:\n    sopa = BeautifulSoup(resposta.text, \"html.parser\")\n    print(sopa.title.get_text())\nelse:\n    print(f\"Página indisponível: {resposta.status_code}\")",
        "explanation": "Verificar `status_code` antes do parsing evita tratar como página válida uma resposta de erro. A resposta simulada deixa o resultado previsível e não envia requisições."
      },
      {
        "title": "Respeite uma pausa entre consultas",
        "guide": [
          "Monte uma lista local com três páginas de exemplo e seus intervalos de pausa planejados.",
          "Calcule o tempo total de espera somando os intervalos; não é necessário aguardar de verdade.",
          "Mostre o número de páginas e o total calculado."
        ],
        "expected": "A saída é `3 páginas; pausa total planejada: 3 segundos`.",
        "solution": "paginas = [\n    {\"nome\": \"A\", \"pausa\": 1},\n    {\"nome\": \"B\", \"pausa\": 1},\n    {\"nome\": \"C\", \"pausa\": 1},\n]\ntotal_pausa = sum(pagina[\"pausa\"] for pagina in paginas)\nprint(f\"{len(paginas)} páginas; pausa total planejada: {total_pausa} segundos\")",
        "explanation": "Consultas automatizadas não devem sobrecarregar um site. Este exercício calcula uma pausa planejada sem fazer consultas nem atrasar a execução. Respeite sempre os termos e limites publicados pelo site."
      },
      {
        "title": "Filtre títulos vazios",
        "guide": [
          "Crie HTML local com três elementos `<h3>`, deixando um deles sem texto.",
          "Use BeautifulSoup para localizar os elementos e obter o texto com espaços removidos.",
          "Mostre somente os títulos que não ficaram vazios."
        ],
        "expected": "A saída tem duas linhas: `Introdução` e `Resumo`.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<h3> Introdução </h3><h3>   </h3><h3>Resumo</h3>\"\nsopa = BeautifulSoup(html, \"html.parser\")\nfor elemento in sopa.find_all(\"h3\"):\n    titulo = elemento.get_text(strip=True)\n    if titulo:\n        print(titulo)",
        "explanation": "`get_text(strip=True)` remove espaços ao redor do texto. A condição ignora strings vazias, evitando salvar títulos sem conteúdo."
      },
      {
        "title": "Salve os títulos extraídos",
        "guide": [
          "Analise uma string HTML local que contenha dois elementos `<h2>`.",
          "Reúna os textos dos títulos em uma lista e grave um título por linha no arquivo local `titulos_pratica.txt`.",
          "Leia o arquivo logo depois para conferir exatamente o que foi salvo."
        ],
        "expected": "O arquivo `titulos_pratica.txt` contém `Leitura` e `Revisão`, um em cada linha, nessa ordem.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<h2>Leitura</h2><h2>Revisão</h2>\"\nsopa = BeautifulSoup(html, \"html.parser\")\ntitulos = [item.get_text() for item in sopa.find_all(\"h2\")]\nwith open(\"titulos_pratica.txt\", \"w\", encoding=\"utf-8\") as arquivo:\n    arquivo.write(\"\\n\".join(titulos) + \"\\n\")\nwith open(\"titulos_pratica.txt\", encoding=\"utf-8\") as arquivo:\n    print(arquivo.read(), end=\"\")",
        "explanation": "A lista guarda os textos extraídos e `write()` grava cada item em uma linha. A codificação UTF-8 preserva acentos; tanto a entrada HTML quanto o arquivo são locais."
      },
      {
        "title": "Escolha o seletor correto",
        "guide": [
          "Use HTML local com um `<h1>` de nome `principal` e dois `<p>` de classe `nota`.",
          "Analise o HTML e localize somente os parágrafos pela classe usando `select()`.",
          "Mostre o texto dos parágrafos encontrados."
        ],
        "expected": "A saída é `Dica um` e `Dica dois`, nessa ordem; o título não aparece.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<h1 id='principal'>Página</h1><p class='nota'>Dica um</p><p class='nota'>Dica dois</p>\"\nsopa = BeautifulSoup(html, \"html.parser\")\nfor paragrafo in sopa.select(\"p.nota\"):\n    print(paragrafo.get_text())",
        "explanation": "O seletor CSS `p.nota` corresponde a elementos `<p>` que têm a classe `nota`. Escolher um seletor específico ajuda a coletar somente os dados desejados."
      },
      {
        "title": "Teste um seletor sem navegador",
        "guide": [
          "Prepare uma amostra HTML local que simula o trecho já renderizado de uma página, com dois cartões e seus títulos.",
          "Use BeautifulSoup e `select()` para extrair os títulos dentro de `.cartao h2`.",
          "Confira os nomes sem iniciar um navegador Selenium."
        ],
        "expected": "A saída é `Trilha A` e `Trilha B`, cada título em uma linha.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<section class='cartao'><h2>Trilha A</h2></section><section class='cartao'><h2>Trilha B</h2></section>\"\nsopa = BeautifulSoup(html, \"html.parser\")\nfor titulo in sopa.select(\".cartao h2\"):\n    print(titulo.get_text())",
        "explanation": "`requests` e BeautifulSoup atendem páginas cujo HTML já contém o conteúdo. Selenium, dependência externa que também precisa de navegador e driver compatíveis, pode ser considerado quando o conteúdo só aparece após a execução de JavaScript; aqui o teste local permite validar a seleção sem navegador ou conexão."
      },
      {
        "title": "Evite duplicar títulos",
        "guide": [
          "Analise HTML local com três títulos, incluindo uma repetição de `Introdução`.",
          "Percorra os títulos na ordem original e adicione à lista apenas os que ainda não apareceram.",
          "Mostre a lista final com `print()`."
        ],
        "expected": "A lista mostrada é `['Introdução', 'Exemplos', 'Conclusão']`.",
        "solution": "from bs4 import BeautifulSoup\n\nhtml = \"<h2>Introdução</h2><h2>Exemplos</h2><h2>Introdução</h2><h2>Conclusão</h2>\"\nsopa = BeautifulSoup(html, \"html.parser\")\ntitulos = []\nfor item in sopa.find_all(\"h2\"):\n    texto = item.get_text(strip=True)\n    if texto and texto not in titulos:\n        titulos.append(texto)\nprint(titulos)",
        "explanation": "A lista mantém a ordem em que os títulos aparecem. A condição `texto not in titulos` evita repetir um mesmo título, e o teste de texto vazio descarta elementos sem conteúdo."
      }
    ]
  },
  "24": {
    "title": "Dados e planilhas",
    "exercises": [
      {
        "title": "Monte uma tabela numérica",
        "guide": [
          "Instale as dependências externas no ambiente Python ativo com `python -m pip install pandas numpy`.",
          "Crie uma tabela pandas com os nomes de três produtos e seus preços usando os dados do código.",
          "Mostre a tabela e confira os valores exibidos."
        ],
        "expected": "A tabela tem três linhas, com Chá a 8, Café a 12 e Suco a 6, e as colunas `produto` e `preco`.",
        "solution": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"produto\": [\"Chá\", \"Café\", \"Suco\"],\n    \"preco\": [8, 12, 6]\n})\nprint(df)",
        "explanation": "`DataFrame` organiza valores em linhas e colunas. pandas é uma biblioteca externa, por isso precisa estar instalada antes de ser importada."
      },
      {
        "title": "Leia um CSV em texto",
        "guide": [
          "Use `io.StringIO` para fornecer ao pandas o conteúdo CSV local definido no código.",
          "Leia o conteúdo com `pd.read_csv()` e guarde a tabela em `df`.",
          "Mostre a tabela para conferir cabeçalhos e linhas."
        ],
        "expected": "A tabela lida tem as colunas `dia` e `vendas` e contém segunda-feira com 4 e terça-feira com 7.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"dia,vendas\\nsegunda-feira,4\\nterça-feira,7\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nprint(df)",
        "explanation": "`pd.read_csv()` interpreta linhas separadas por vírgulas como uma tabela. `StringIO` fornece texto local como se fosse um arquivo, sem internet nem arquivo prévio."
      },
      {
        "title": "Escolha uma coluna",
        "guide": [
          "Leia com `pd.read_csv()` o CSV local do código.",
          "Acesse somente a coluna `temperatura` e guarde-a em `valores`.",
          "Mostre os valores dessa coluna."
        ],
        "expected": "A coluna exibida contém, nesta ordem, `20`, `22` e `19`.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"cidade,temperatura\\nNatal,20\\nRecife,22\\nBelém,19\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nvalores = df[\"temperatura\"]\nprint(valores)",
        "explanation": "Usar `df[\"temperatura\"]` seleciona uma coluna pelo nome. O resultado é uma série pandas com os valores correspondentes às linhas da tabela."
      },
      {
        "title": "Remova linhas incompletas",
        "guide": [
          "Leia o CSV local, que tem uma avaliação ausente na terceira linha.",
          "Aplique `df.dropna()` e guarde a tabela resultante em `limpo`.",
          "Mostre a tabela limpa."
        ],
        "expected": "A tabela limpa mantém apenas Ana com nota 8 e Beto com nota 6; a linha de Caio é removida.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"aluno,nota\\nAna,8\\nBeto,6\\nCaio,\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nlimpo = df.dropna()\nprint(limpo)",
        "explanation": "Por padrão, `dropna()` devolve uma tabela sem as linhas que têm valores ausentes. A variável original `df` continua disponível; `limpo` recebe o resultado."
      },
      {
        "title": "Conte valores ausentes",
        "guide": [
          "Leia os registros locais com as colunas `item` e `quantidade`.",
          "Use `df.dropna()` para criar uma tabela sem quantidades ausentes.",
          "Mostre quantas linhas restaram usando `len()`."
        ],
        "expected": "Restam `2` registros completos.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"item,quantidade\\nLápis,5\\nCaderno,\\nBorracha,2\\n\"\ndf = pd.read_csv(io.StringIO(csv))\ncompletos = df.dropna()\nprint(len(completos))",
        "explanation": "`dropna()` remove a linha incompleta, e `len()` conta quantas linhas restaram. Assim, a limpeza pode ser conferida com um número concreto."
      },
      {
        "title": "Some por categoria",
        "guide": [
          "Leia o CSV local de pedidos com as colunas `categoria` e `unidades`.",
          "Agrupe as linhas pela categoria com `df.groupby()` e some as unidades.",
          "Mostre a soma de cada categoria."
        ],
        "expected": "As unidades somadas são `5` para Fruta e `5` para Grão.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"categoria,unidades\\nFruta,2\\nGrão,3\\nFruta,3\\nGrão,2\\n\"\ndf = pd.read_csv(io.StringIO(csv))\ntotais = df.groupby(\"categoria\")[\"unidades\"].sum()\nprint(totais)",
        "explanation": "`groupby(\"categoria\")` reúne linhas com a mesma categoria; selecionar `unidades` e aplicar `sum()` calcula o total de cada grupo."
      },
      {
        "title": "Calcule a média por turma",
        "guide": [
          "Leia as notas e turmas do CSV local usando `pd.read_csv()`.",
          "Agrupe as linhas pela coluna `turma`.",
          "Calcule e mostre a média da coluna `nota` em cada turma."
        ],
        "expected": "A média da turma A é `7.0` e a da turma B é `8.0`.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"turma,nota\\nA,6\\nB,9\\nA,8\\nB,7\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nmedias = df.groupby(\"turma\")[\"nota\"].mean()\nprint(medias)",
        "explanation": "O agrupamento separa as notas por turma, e `mean()` calcula a média de cada grupo: (6 + 8) / 2 e (9 + 7) / 2."
      },
      {
        "title": "Calcule uma média com NumPy",
        "guide": [
          "Importe NumPy pelo apelido convencional `np`.",
          "Use `np.array()` para guardar as três medidas do código em um vetor.",
          "Calcule e mostre a média com `np.mean()`."
        ],
        "expected": "A média das medidas 10, 14 e 12 é `12.0`.",
        "solution": "import numpy as np\n\nmedidas = np.array([10, 14, 12])\nmedia = np.mean(medidas)\nprint(media)",
        "explanation": "NumPy é uma biblioteca externa para operações numéricas. `np.mean()` calcula a média dos valores do array sem precisar somá-los manualmente."
      },
      {
        "title": "Crie uma coluna de valor",
        "guide": [
          "Leia o CSV local de itens e preços com `pd.read_csv()`.",
          "Crie a coluna `total` multiplicando `preco` por `quantidade` em cada linha.",
          "Mostre as colunas `item` e `total`."
        ],
        "expected": "A coluna `total` mostra 6 para Caneta e 10 para Régua.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"item,preco,quantidade\\nCaneta,2,3\\nRégua,5,2\\n\"\ndf = pd.read_csv(io.StringIO(csv))\ndf[\"total\"] = df[\"preco\"] * df[\"quantidade\"]\nprint(df[[\"item\", \"total\"]])",
        "explanation": "Operações entre colunas pandas são aplicadas linha a linha. A multiplicação produz uma nova coluna com o total de cada item."
      },
      {
        "title": "Prepare um resumo CSV",
        "guide": [
          "Leia com `pd.read_csv()` os registros locais de visitas por setor.",
          "Agrupe por `setor`, some `visitas` e transforme o resultado em tabela com `reset_index()`.",
          "Converta o resumo em texto CSV com `to_csv(index=False)` e mostre esse texto."
        ],
        "expected": "O texto CSV exibido tem o cabeçalho `setor,visitas` e as linhas `Biblioteca,5` e `Laboratório,5`, nessa ordem.",
        "solution": "import io\nimport pandas as pd\n\ncsv = \"setor,visitas\\nBiblioteca,2\\nLaboratório,3\\nBiblioteca,3\\nLaboratório,2\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nresumo = df.groupby(\"setor\")[\"visitas\"].sum().reset_index()\ntexto_csv = resumo.to_csv(index=False)\nprint(texto_csv, end=\"\")",
        "explanation": "O agrupamento e a soma produzem uma linha por setor. `reset_index()` devolve o nome do grupo como coluna, e `to_csv(index=False)` cria o conteúdo CSV sem acrescentar uma coluna de índice."
      }
    ]
  },
  "25": {
    "title": "Git e GitHub",
    "exercises": [
      {
        "title": "Inicie um repositório de anotações",
        "guide": [
          "No terminal, crie a pasta `/tmp/pytrilha-git-01` para este exercício.",
          "Use `git init` nessa pasta para começar um repositório local.",
          "Confira o estado com `git status` e observe que ainda não há arquivos rastreados."
        ],
        "expected": "A pasta `/tmp/pytrilha-git-01` passa a conter um repositório Git vazio; `git status --short` não exibe linhas.",
        "solution": "mkdir -p /tmp/pytrilha-git-01\ngit -C /tmp/pytrilha-git-01 init -q\ngit -C /tmp/pytrilha-git-01 status --short",
        "explanation": "`git init` cria os metadados que permitem ao Git acompanhar versões dentro daquela pasta. A opção `-C` indica a pasta de prática sem trocar o diretório do terminal."
      },
      {
        "title": "Veja um arquivo não rastreado",
        "guide": [
          "Crie a pasta de prática `/tmp/pytrilha-git-02` e inicialize nela um repositório.",
          "Crie o arquivo `ideia.txt` com o texto `Lista de leitura`.",
          "Use `git status --short` para conferir o arquivo antes de adicioná-lo."
        ],
        "expected": "O status curto mostra `?? ideia.txt`, indicando que o arquivo ainda não foi adicionado ao controle de versão.",
        "solution": "mkdir -p /tmp/pytrilha-git-02\ngit -C /tmp/pytrilha-git-02 init -q\nprintf 'Lista de leitura\\n' > /tmp/pytrilha-git-02/ideia.txt\ngit -C /tmp/pytrilha-git-02 status --short",
        "explanation": "Um arquivo recém-criado é não rastreado. `git status` ajuda a distinguir arquivos existentes na pasta daqueles que já foram preparados para uma versão."
      },
      {
        "title": "Prepare somente a lista",
        "guide": [
          "Crie e inicialize o repositório `/tmp/pytrilha-git-03`.",
          "Crie `lista.txt` com `Chá` e `rascunho.txt` com `Ideia inicial`.",
          "Use `git add lista.txt` e confira o status curto para ver qual arquivo foi preparado."
        ],
        "expected": "O status curto mostra `A  lista.txt` e `?? rascunho.txt`: apenas `lista.txt` foi preparado para uma versão.",
        "solution": "mkdir -p /tmp/pytrilha-git-03\ngit -C /tmp/pytrilha-git-03 init -q\nprintf 'Chá\\n' > /tmp/pytrilha-git-03/lista.txt\nprintf 'Ideia inicial\\n' > /tmp/pytrilha-git-03/rascunho.txt\ngit -C /tmp/pytrilha-git-03 add lista.txt\ngit -C /tmp/pytrilha-git-03 status --short",
        "explanation": "`git add` escolhe arquivos para a próxima versão. Preparar um arquivo pelo nome, em vez de adicionar tudo, permite revisar o que entrará no registro."
      },
      {
        "title": "Registre a primeira anotação",
        "guide": [
          "Crie e inicialize `/tmp/pytrilha-git-04` e escreva `Pão` em `compras.txt`.",
          "Adicione esse arquivo com `git add`.",
          "Crie um commit com a mensagem `Adiciona primeira lista` e consulte `git status --short`."
        ],
        "expected": "O repositório contém um commit chamado `Adiciona primeira lista`; `git status --short` não mostra alterações pendentes.",
        "solution": "mkdir -p /tmp/pytrilha-git-04\ngit -C /tmp/pytrilha-git-04 init -q\nprintf 'Pão\\n' > /tmp/pytrilha-git-04/compras.txt\ngit -C /tmp/pytrilha-git-04 add compras.txt\ngit -C /tmp/pytrilha-git-04 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Adiciona primeira lista'\ngit -C /tmp/pytrilha-git-04 status --short\ngit -C /tmp/pytrilha-git-04 log -1 --format=%s",
        "explanation": "`git commit` registra como uma versão os arquivos preparados por `git add`. A identidade informada vale apenas para esse commit de demonstração e não configura credenciais."
      },
      {
        "title": "Separe duas versões",
        "guide": [
          "Inicialize `/tmp/pytrilha-git-05`, crie `plano.txt` com `Rascunho` e registre a primeira versão.",
          "Troque o conteúdo do arquivo para `Plano revisado` e confira o status.",
          "Adicione a mudança, registre outro commit e confira quantas versões existem."
        ],
        "expected": "Há dois commits no histórico; o conteúdo atual de `plano.txt` é `Plano revisado` e o status curto está vazio.",
        "solution": "mkdir -p /tmp/pytrilha-git-05\ngit -C /tmp/pytrilha-git-05 init -q\nprintf 'Rascunho\\n' > /tmp/pytrilha-git-05/plano.txt\ngit -C /tmp/pytrilha-git-05 add plano.txt\ngit -C /tmp/pytrilha-git-05 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Cria rascunho'\nprintf 'Plano revisado\\n' > /tmp/pytrilha-git-05/plano.txt\ngit -C /tmp/pytrilha-git-05 status --short\ngit -C /tmp/pytrilha-git-05 add plano.txt\ngit -C /tmp/pytrilha-git-05 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Revisa plano'\ngit -C /tmp/pytrilha-git-05 status --short\ngit -C /tmp/pytrilha-git-05 rev-list --count HEAD\ncat /tmp/pytrilha-git-05/plano.txt",
        "explanation": "Cada commit preserva um registro separado. Depois de editar um arquivo já rastreado, `git status` mostra a mudança; é preciso adicioná-la e criar outro commit para registrá-la."
      },
      {
        "title": "Revise antes de registrar",
        "guide": [
          "Crie o repositório `/tmp/pytrilha-git-06` e o arquivo `tarefas.txt` com `Separar livros`.",
          "Adicione o arquivo e verifique `git status` antes do commit.",
          "Registre-o com a mensagem `Anota tarefa` e confira que não restaram mudanças."
        ],
        "expected": "Antes do commit, `tarefas.txt` aparece como preparado; após o commit, `git status --short` fica vazio.",
        "solution": "mkdir -p /tmp/pytrilha-git-06\ngit -C /tmp/pytrilha-git-06 init -q\nprintf 'Separar livros\\n' > /tmp/pytrilha-git-06/tarefas.txt\ngit -C /tmp/pytrilha-git-06 add tarefas.txt\ngit -C /tmp/pytrilha-git-06 status --short\ngit -C /tmp/pytrilha-git-06 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Anota tarefa'\ngit -C /tmp/pytrilha-git-06 status --short",
        "explanation": "Conferir o status antes de criar um commit é uma revisão simples: confirma quais alterações foram selecionadas e evita registrar algo sem perceber."
      },
      {
        "title": "Inclua instruções de leitura",
        "guide": [
          "Inicialize `/tmp/pytrilha-git-07` e crie `README.md` com o título `# Clube de leitura` e a linha `Lista de livros do mês.`.",
          "Adicione o README e crie um commit chamado `Documenta clube de leitura`.",
          "Confira o texto salvo e o estado do repositório."
        ],
        "expected": "`README.md` contém `# Clube de leitura` e `Lista de livros do mês.` em linhas separadas; há um commit com a mensagem indicada e nenhuma alteração pendente.",
        "solution": "mkdir -p /tmp/pytrilha-git-07\ngit -C /tmp/pytrilha-git-07 init -q\nprintf '# Clube de leitura\\nLista de livros do mês.\\n' > /tmp/pytrilha-git-07/README.md\ngit -C /tmp/pytrilha-git-07 add README.md\ngit -C /tmp/pytrilha-git-07 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Documenta clube de leitura'\ncat /tmp/pytrilha-git-07/README.md\ngit -C /tmp/pytrilha-git-07 status --short\ngit -C /tmp/pytrilha-git-07 log -1 --format=%s",
        "explanation": "O README apresenta o conteúdo do projeto a quem abre a pasta. Adicioná-lo e registrá-lo em um commit permite acompanhar sua versão junto com os demais arquivos."
      },
      {
        "title": "Faça commits com mensagens claras",
        "guide": [
          "Crie `/tmp/pytrilha-git-08`, inicialize Git e prepare `receita.txt` com `Misturar frutas`.",
          "Registre a primeira versão com a mensagem `Adiciona receita de frutas`.",
          "Acrescente `Servir gelado` em uma nova linha, adicione a mudança e registre `Indica como servir`.",
          "Consulte as duas mensagens mais recentes em ordem do mais novo para o mais antigo."
        ],
        "expected": "O histórico mostra `Indica como servir` primeiro e `Adiciona receita de frutas` em seguida; `receita.txt` tem as duas linhas e não há alterações pendentes.",
        "solution": "mkdir -p /tmp/pytrilha-git-08\ngit -C /tmp/pytrilha-git-08 init -q\nprintf 'Misturar frutas\\n' > /tmp/pytrilha-git-08/receita.txt\ngit -C /tmp/pytrilha-git-08 add receita.txt\ngit -C /tmp/pytrilha-git-08 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Adiciona receita de frutas'\nprintf 'Servir gelado\\n' >> /tmp/pytrilha-git-08/receita.txt\ngit -C /tmp/pytrilha-git-08 add receita.txt\ngit -C /tmp/pytrilha-git-08 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Indica como servir'\ngit -C /tmp/pytrilha-git-08 log -2 --format=%s\ncat /tmp/pytrilha-git-08/receita.txt\ngit -C /tmp/pytrilha-git-08 status --short",
        "explanation": "Mensagens que descrevem a mudança tornam o histórico mais fácil de entender. Cada commit corresponde a uma alteração preparada, e `git log` permite consultar os registros."
      },
      {
        "title": "Envie para um remoto local",
        "guide": [
          "Crie uma pasta de prática e um repositório remoto local vazio com `git init --bare`.",
          "Inicialize o repositório de trabalho na branch `main`, crie `nota.txt`, adicione-o e faça um commit.",
          "Cadastre a pasta remota como `origin` e envie a branch `main` com `git push -u origin main`.",
          "Confira a mensagem de envio e a branch existente no remoto local."
        ],
        "expected": "O push local cria `main` no repositório bare `/tmp/pytrilha-git-09-remoto`; a saída indica que `main` foi enviada e configurada para acompanhar `origin/main`.",
        "solution": "mkdir -p /tmp/pytrilha-git-09\ngit init --bare -q /tmp/pytrilha-git-09-remoto\ngit -C /tmp/pytrilha-git-09 init -q -b main\nprintf 'Estudar versões\\n' > /tmp/pytrilha-git-09/nota.txt\ngit -C /tmp/pytrilha-git-09 add nota.txt\ngit -C /tmp/pytrilha-git-09 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Cria nota de estudo'\ngit -C /tmp/pytrilha-git-09 remote add origin /tmp/pytrilha-git-09-remoto\ngit -C /tmp/pytrilha-git-09 push -u origin main\ngit --git-dir=/tmp/pytrilha-git-09-remoto branch --list",
        "explanation": "`git push` envia commits para um repositório remoto. Aqui o destino é outra pasta local criada só para o exercício: assim a ideia de envio pode ser testada sem internet, conta ou credenciais."
      },
      {
        "title": "Publique uma atualização localmente",
        "guide": [
          "Crie `/tmp/pytrilha-git-10` e o remoto bare local `/tmp/pytrilha-git-10-remoto`; inicialize o repositório de trabalho na branch `main`.",
          "Crie um README com `# Horta` e `Registro de plantio.`, adicione-o e faça um commit chamado `Documenta horta`.",
          "Cadastre o remoto como `origin` e envie `main` com `git push -u origin main`; depois acrescente ao README `Primeira semente: manjericão.`, adicione e registre a mudança.",
          "Envie a atualização com `git push`; confira o número de commits no remoto e o estado local."
        ],
        "expected": "O README tem três linhas conforme descrito; o remoto local recebeu dois commits na branch `main` e `git status --short` não mostra mudanças pendentes.",
        "solution": "mkdir -p /tmp/pytrilha-git-10\ngit init --bare -q /tmp/pytrilha-git-10-remoto\ngit -C /tmp/pytrilha-git-10 init -q -b main\nprintf '# Horta\\nRegistro de plantio.\\n' > /tmp/pytrilha-git-10/README.md\ngit -C /tmp/pytrilha-git-10 add README.md\ngit -C /tmp/pytrilha-git-10 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Documenta horta'\ngit -C /tmp/pytrilha-git-10 remote add origin /tmp/pytrilha-git-10-remoto\ngit -C /tmp/pytrilha-git-10 push -q -u origin main\nprintf 'Primeira semente: manjericão.\\n' >> /tmp/pytrilha-git-10/README.md\ngit -C /tmp/pytrilha-git-10 add README.md\ngit -C /tmp/pytrilha-git-10 -c user.name='Pessoa de Prática' -c user.email='pratica@example.invalid' commit -q -m 'Registra primeira semente'\ngit -C /tmp/pytrilha-git-10 push -q\ngit --git-dir=/tmp/pytrilha-git-10-remoto rev-list --count main\ncat /tmp/pytrilha-git-10/README.md\ngit -C /tmp/pytrilha-git-10 status --short",
        "explanation": "Depois do primeiro envio com `-u`, Git associa a branch local ao destino remoto. Um novo commit pode ser publicado com `git push`; o histórico do remoto preserva as duas versões."
      }
    ]
  },
  "26": {
    "title": "Linux e terminal",
    "exercises": [
      {
        "title": "Confira onde você está",
        "guide": [
          "No terminal, crie a pasta `pytrilha-pratica/e01` com `mkdir -p`.",
          "Entre nela com `cd` e execute `pwd` para conferir o caminho atual."
        ],
        "expected": "A última linha exibida por `pwd` termina com `/pytrilha-pratica/e01`, dentro da sua pasta pessoal.",
        "solution": "mkdir -p ~/pytrilha-pratica/e01\ncd ~/pytrilha-pratica/e01\npwd",
        "explanation": "`mkdir -p` cria a pasta de prática, `cd` muda para ela e `pwd` mostra o caminho absoluto do diretório atual."
      },
      {
        "title": "Liste uma pasta organizada",
        "guide": [
          "Crie a pasta `pytrilha-pratica/e02` e, dentro dela, as pastas `dados` e `notas`.",
          "Entre em `e02` e use `ls` para listar o conteúdo."
        ],
        "expected": "A listagem mostra as duas pastas: `dados` e `notas`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e02/dados ~/pytrilha-pratica/e02/notas\ncd ~/pytrilha-pratica/e02\nls",
        "explanation": "`mkdir -p` cria os caminhos indicados, inclusive a pasta-pai; `ls` lista os nomes que estão dentro do diretório atual."
      },
      {
        "title": "Explore uma subpasta",
        "guide": [
          "Crie `pytrilha-pratica/e03/relatorios` usando `mkdir -p`.",
          "Entre primeiro em `e03` e depois em `relatorios`, usando `cd`.",
          "Execute `pwd` para verificar a pasta final."
        ],
        "expected": "O caminho mostrado por `pwd` termina com `/pytrilha-pratica/e03/relatorios`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e03/relatorios\ncd ~/pytrilha-pratica/e03\ncd relatorios\npwd",
        "explanation": "`cd` aceita um caminho relativo ao diretório atual. Ao entrar em cada nível, `pwd` confirma a localização resultante."
      },
      {
        "title": "Prepare pastas por categoria",
        "guide": [
          "Crie a pasta `pytrilha-pratica/e04`.",
          "Dentro dela, crie `entrada`, `processados` e `arquivo` com um único comando `mkdir -p`.",
          "Liste o conteúdo de `e04` com `ls`."
        ],
        "expected": "A listagem contém exatamente as pastas `arquivo`, `entrada` e `processados`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e04/entrada ~/pytrilha-pratica/e04/processados ~/pytrilha-pratica/e04/arquivo\nls ~/pytrilha-pratica/e04",
        "explanation": "É possível passar vários caminhos para `mkdir -p` no mesmo comando. `ls` recebe o caminho da pasta que deve listar, sem exigir que você entre nela."
      },
      {
        "title": "Faça uma cópia de segurança",
        "guide": [
          "Crie `pytrilha-pratica/e05` e um arquivo de texto chamado `rascunho.txt` com o conteúdo `ideia inicial`.",
          "Use `cp` para copiar o arquivo para `rascunho-copia.txt` na mesma pasta.",
          "Liste a pasta para conferir os dois nomes."
        ],
        "expected": "A pasta contém `rascunho.txt` e `rascunho-copia.txt`; ambos têm o conteúdo `ideia inicial`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e05\nprintf 'ideia inicial\\n' > ~/pytrilha-pratica/e05/rascunho.txt\ncp ~/pytrilha-pratica/e05/rascunho.txt ~/pytrilha-pratica/e05/rascunho-copia.txt\nls ~/pytrilha-pratica/e05",
        "explanation": "`cp` cria uma segunda cópia e mantém o arquivo de origem. O redirecionamento cria o arquivo de demonstração dentro da pasta de prática."
      },
      {
        "title": "Dê um nome melhor ao arquivo",
        "guide": [
          "Crie `pytrilha-pratica/e06` e um arquivo `dados-antigos.csv` com a linha `item,quantidade`.",
          "Use `mv` para renomeá-lo como `estoque.csv` na mesma pasta.",
          "Use `ls` para conferir o nome atual."
        ],
        "expected": "A listagem mostra `estoque.csv`; `dados-antigos.csv` não aparece mais nessa pasta.",
        "solution": "mkdir -p ~/pytrilha-pratica/e06\nprintf 'item,quantidade\\n' > ~/pytrilha-pratica/e06/dados-antigos.csv\nmv ~/pytrilha-pratica/e06/dados-antigos.csv ~/pytrilha-pratica/e06/estoque.csv\nls ~/pytrilha-pratica/e06",
        "explanation": "Quando origem e destino estão na mesma pasta, `mv` troca o nome do arquivo. Ele não mantém uma segunda cópia como `cp`."
      },
      {
        "title": "Encontre uma palavra no arquivo",
        "guide": [
          "Crie `pytrilha-pratica/e07/tarefas.txt` com as linhas `revisar notas`, `testar busca` e `enviar resumo`.",
          "Use `grep` para procurar a palavra `busca` nesse arquivo.",
          "Confira a linha que o comando encontrou."
        ],
        "expected": "O resultado é a linha `testar busca`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e07\nprintf 'revisar notas\\ntestar busca\\nenviar resumo\\n' > ~/pytrilha-pratica/e07/tarefas.txt\ngrep 'busca' ~/pytrilha-pratica/e07/tarefas.txt",
        "explanation": "`grep` examina o conteúdo do arquivo e exibe as linhas que contêm o texto procurado."
      },
      {
        "title": "Localize arquivos pelo nome",
        "guide": [
          "Crie `pytrilha-pratica/e08/docs` e `pytrilha-pratica/e08/codigo`.",
          "Crie os arquivos vazios `leia.txt` em `docs` e `app.py` em `codigo`.",
          "Use `find` a partir de `e08` para localizar arquivos com o nome `leia.txt`."
        ],
        "expected": "O resultado contém exatamente `pytrilha-pratica/e08/docs/leia.txt`, exibido com `./` no início quando executado conforme a solução.",
        "solution": "mkdir -p ~/pytrilha-pratica/e08/docs ~/pytrilha-pratica/e08/codigo\ntouch ~/pytrilha-pratica/e08/docs/leia.txt ~/pytrilha-pratica/e08/codigo/app.py\ncd ~/pytrilha-pratica/e08\nfind . -name leia.txt",
        "explanation": "`find` percorre a pasta indicada e suas subpastas. A opção `-name` limita os resultados ao nome informado; `touch` cria arquivos vazios para a prática."
      },
      {
        "title": "Mova um arquivo para outra pasta",
        "guide": [
          "Crie as pastas `pytrilha-pratica/e09/entrada` e `pytrilha-pratica/e09/prontos`.",
          "Crie `resumo.txt` em `entrada` com o conteúdo `pronto para revisar`.",
          "Use `mv` para levar o arquivo a `prontos` e liste essa pasta."
        ],
        "expected": "A pasta `prontos` contém `resumo.txt` com o conteúdo `pronto para revisar`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e09/entrada ~/pytrilha-pratica/e09/prontos\nprintf 'pronto para revisar\\n' > ~/pytrilha-pratica/e09/entrada/resumo.txt\nmv ~/pytrilha-pratica/e09/entrada/resumo.txt ~/pytrilha-pratica/e09/prontos/resumo.txt\nls ~/pytrilha-pratica/e09/prontos",
        "explanation": "`mv` também desloca um arquivo entre pastas quando o destino é um caminho diferente. A pasta original deixa de conter esse arquivo."
      },
      {
        "title": "Busque arquivos de Python",
        "guide": [
          "Crie `pytrilha-pratica/e10/scripts` e `pytrilha-pratica/e10/textos`.",
          "Crie `inicio.py` em `scripts` e `leia.txt` em `textos`.",
          "A partir de `e10`, use `find` para localizar todos os nomes terminados em `.py`."
        ],
        "expected": "`find` retorna somente `./scripts/inicio.py`.",
        "solution": "mkdir -p ~/pytrilha-pratica/e10/scripts ~/pytrilha-pratica/e10/textos\ntouch ~/pytrilha-pratica/e10/scripts/inicio.py ~/pytrilha-pratica/e10/textos/leia.txt\ncd ~/pytrilha-pratica/e10\nfind . -name '*.py'",
        "explanation": "`find` procura recursivamente a partir de `.` (a pasta atual). As aspas protegem `*.py` para que o padrão seja interpretado por `find` e não expandido pelo shell antes do comando."
      }
    ]
  },
  "27": {
    "title": "Concorrência",
    "exercises": [
      {
        "title": "Inicie uma tarefa em outra thread",
        "guide": [
          "Importe `threading` e crie uma função chamada `avisar`.",
          "Dentro dela, atribua `feito = True` a um dicionário compartilhado.",
          "Crie e inicie uma thread com essa função, espere com `join()` e só então mostre o valor."
        ],
        "expected": "Depois que a thread terminar, o programa mostra `True`.",
        "solution": "import threading\n\nestado = {\"feito\": False}\n\ndef avisar():\n    estado[\"feito\"] = True\n\nthread = threading.Thread(target=avisar)\nthread.start()\nthread.join()\nprint(estado[\"feito\"])",
        "explanation": "`start()` inicia a função em uma thread separada. `join()` espera essa tarefa terminar antes da leitura, então o valor impresso já foi atualizado."
      },
      {
        "title": "Espere duas tarefas terminarem",
        "guide": [
          "Crie uma função que receba um nome e o acrescente a uma lista compartilhada.",
          "Crie duas threads para os nomes `Ana` e `Beto` e inicie ambas.",
          "Espere pelas duas com `join()` e mostre os nomes em ordem alfabética."
        ],
        "expected": "A lista mostrada é `['Ana', 'Beto']`, independentemente de qual thread terminou primeiro.",
        "solution": "import threading\n\nconcluidos = []\n\ndef concluir(nome):\n    concluidos.append(nome)\n\nthreads = [\n    threading.Thread(target=concluir, args=(\"Ana\",)),\n    threading.Thread(target=concluir, args=(\"Beto\",)),\n]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(sorted(concluidos))",
        "explanation": "As duas threads podem terminar em ordens diferentes. Ordenar a lista depois de `join()` torna a saída previsível sem presumir a ordem de execução."
      },
      {
        "title": "Divida uma soma entre threads",
        "guide": [
          "Defina duas funções: uma soma os três primeiros números e outra soma os dois últimos.",
          "Faça cada thread guardar seu subtotal em uma posição própria de uma lista.",
          "Inicie e aguarde as threads; some os subtotais e mostre o total."
        ],
        "expected": "Para os valores `[2, 4, 6, 8, 10]`, os subtotais são `12` e `18`, e o total é `30`.",
        "solution": "import threading\n\nvalores = [2, 4, 6, 8, 10]\nsubtotais = [0, 0]\n\ndef somar(parte, indice):\n    subtotais[indice] = sum(parte)\n\nthreads = [\n    threading.Thread(target=somar, args=(valores[:3], 0)),\n    threading.Thread(target=somar, args=(valores[3:], 1)),\n]\nfor thread in threads:\n    thread.start()\nfor thread in threads:\n    thread.join()\nprint(subtotais)\nprint(sum(subtotais))",
        "explanation": "Cada thread trabalha em uma parte dos dados e grava em uma posição diferente. A soma final só é calculada após ambas terminarem."
      },
      {
        "title": "Calcule valores em processos",
        "guide": [
          "Importe `Pool` de `multiprocessing` e defina uma função que dobre um número.",
          "Dentro do bloco `if __name__ == '__main__':`, aplique a função aos valores `[1, 2, 3, 4]` com `Pool.map()`.",
          "Mostre a lista retornada."
        ],
        "expected": "A saída é `[2, 4, 6, 8]`.",
        "solution": "from multiprocessing import Pool\n\ndef dobrar(numero):\n    return numero * 2\n\nif __name__ == \"__main__\":\n    with Pool(processes=2) as pool:\n        resultados = pool.map(dobrar, [1, 2, 3, 4])\n    print(resultados)",
        "explanation": "`Pool` distribui chamadas da função entre processos. `map()` devolve os resultados na mesma ordem dos valores de entrada; o bloco principal também evita iniciar processos indevidamente em alguns sistemas."
      },
      {
        "title": "Compare trabalho sequencial e concorrente",
        "guide": [
          "Defina uma função que calcule o quadrado de um número.",
          "Use `Pool.map()` com três valores dentro da proteção `__main__`.",
          "Mostre a quantidade de resultados e a soma deles."
        ],
        "expected": "Para `[2, 3, 4]`, aparecem `3` resultados e a soma `29`.",
        "solution": "from multiprocessing import Pool\n\ndef quadrado(numero):\n    return numero ** 2\n\nif __name__ == \"__main__\":\n    with Pool(processes=2) as pool:\n        resultados = pool.map(quadrado, [2, 3, 4])\n    print(len(resultados))\n    print(sum(resultados))",
        "explanation": "Os processos executam a mesma função para entradas diferentes. `map()` reúne os resultados no processo principal, onde `len()` e `sum()` podem ser usados normalmente."
      },
      {
        "title": "Envie dados para um processo",
        "guide": [
          "Importe `Process` e `Queue` de `multiprocessing` e defina uma função que receba uma fila e um número.",
          "Na função, coloque na fila o número multiplicado por ele mesmo.",
          "Dentro de `if __name__ == '__main__':`, inicie o processo, espere com `join()` e leia o resultado da fila."
        ],
        "expected": "Com o valor `7`, o processo devolve `49`, que é mostrado na tela.",
        "solution": "from multiprocessing import Process, Queue\n\ndef calcular(fila, numero):\n    fila.put(numero * numero)\n\nif __name__ == \"__main__\":\n    fila = Queue()\n    processo = Process(target=calcular, args=(fila, 7))\n    processo.start()\n    processo.join()\n    print(fila.get())",
        "explanation": "Processos têm espaços de memória separados. A `Queue` permite devolver o resultado ao programa principal; `join()` espera o processo terminar antes da leitura."
      },
      {
        "title": "Crie sua primeira corrotina",
        "guide": [
          "Importe `asyncio` e defina `mostrar_mensagem` com `async def`.",
          "Faça a corrotina mostrar `Tarefa concluída`.",
          "Execute-a com `asyncio.run()` e observe a mensagem."
        ],
        "expected": "O programa mostra `Tarefa concluída` uma vez.",
        "solution": "import asyncio\n\nasync def mostrar_mensagem():\n    print(\"Tarefa concluída\")\n\nasyncio.run(mostrar_mensagem())",
        "explanation": "Uma função definida com `async def` é uma corrotina. `asyncio.run()` inicia o ciclo assíncrono e aguarda a corrotina até o fim."
      },
      {
        "title": "Aguarde um pequeno intervalo assíncrono",
        "guide": [
          "Defina uma corrotina que use `await asyncio.sleep(0)` e depois retorne o texto `pronto`.",
          "Na corrotina principal, aguarde a função com `await`.",
          "Mostre o valor recebido e inicie o programa com `asyncio.run()`."
        ],
        "expected": "A saída é `pronto`.",
        "solution": "import asyncio\n\nasync def preparar():\n    await asyncio.sleep(0)\n    return \"pronto\"\n\nasync def principal():\n    resultado = await preparar()\n    print(resultado)\n\nasyncio.run(principal())",
        "explanation": "`await` suspende a corrotina atual enquanto outra operação assíncrona termina. `asyncio.sleep(0)` cede o controle sem esperar por serviço externo."
      },
      {
        "title": "Reúna resultados de corrotinas",
        "guide": [
          "Crie uma corrotina `triplicar` que receba um número e retorne seu triplo.",
          "Na corrotina principal, use `asyncio.gather()` com as chamadas para `2`, `3` e `4`.",
          "Mostre a lista retornada e execute a principal com `asyncio.run()`."
        ],
        "expected": "A lista exibida é `[6, 9, 12]`.",
        "solution": "import asyncio\n\nasync def triplicar(numero):\n    return numero * 3\n\nasync def principal():\n    resultados = await asyncio.gather(\n        triplicar(2), triplicar(3), triplicar(4)\n    )\n    print(resultados)\n\nasyncio.run(principal())",
        "explanation": "`gather()` agenda várias corrotinas e entrega seus resultados na ordem em que foram fornecidas, o que deixa a lista determinística."
      },
      {
        "title": "Distribua tarefas com uma fila assíncrona",
        "guide": [
          "Crie uma `asyncio.Queue` e coloque nela os nomes `caderno`, `lápis` e `borracha`.",
          "Crie uma corrotina trabalhadora que retire itens com `get()`, registre cada um e chame `task_done()`; use `None` para sinalizar o fim.",
          "Inicie duas trabalhadoras, aguarde `queue.join()`, envie um sinal para cada uma, aguarde ambas e mostre os itens em ordem alfabética."
        ],
        "expected": "A saída é `['borracha', 'caderno', 'lápis']`; cada item da fila foi processado uma vez.",
        "solution": "import asyncio\n\nasync def principal():\n    fila = asyncio.Queue()\n    processados = []\n    for item in [\"caderno\", \"lápis\", \"borracha\"]:\n        await fila.put(item)\n\n    async def trabalhador():\n        while True:\n            item = await fila.get()\n            try:\n                if item is None:\n                    return\n                processados.append(item)\n            finally:\n                fila.task_done()\n\n    trabalhadores = [asyncio.create_task(trabalhador()) for _ in range(2)]\n    await fila.join()\n    for _ in trabalhadores:\n        await fila.put(None)\n    await asyncio.gather(*trabalhadores)\n    print(sorted(processados))\n\nasyncio.run(principal())",
        "explanation": "A fila entrega os itens disponíveis às corrotinas trabalhadoras. `task_done()` permite que `join()` saiba quando os itens foram tratados; os sinais `None` encerram os trabalhadores, e a ordenação torna a saída independente da ordem de processamento."
      }
    ]
  },
  "28": {
    "title": "Segurança",
    "exercises": [
      {
        "title": "Gere a impressão digital de um texto",
        "guide": [
          "Importe `hashlib` e guarde o texto de demonstração `PyTrilha` em uma variável.",
          "Calcule o resumo com `hashlib.sha256()` e converta-o para hexadecimal com `hexdigest()`.",
          "Mostre o resumo completo.",
          "Use esse exemplo apenas para entender hashes; SHA-256 simples não deve ser usado para armazenar senhas."
        ],
        "expected": "O resumo SHA-256 de `PyTrilha` é `89502fa304dfa89ddb72192ca3ce401d8177c01d35b702fb162db95b54dcb4b9`.",
        "solution": "import hashlib\n\ntexto = b\"PyTrilha\"\nresumo = hashlib.sha256(texto).hexdigest()\nprint(resumo)",
        "explanation": "`sha256()` produz um resumo de tamanho fixo, e `hexdigest()` o apresenta como texto hexadecimal. O exemplo é para dados de demonstração, não um método adequado para guardar senhas."
      },
      {
        "title": "Derive um hash de senha com salt",
        "guide": [
          "Importe `hashlib` e use a senha didática `cafe-com-leite` e o salt fixo indicado no código.",
          "Derive o resultado com `hashlib.pbkdf2_hmac()`, usando SHA-256 e 100000 iterações.",
          "Exiba o resultado hexadecimal e observe que o salt fixo serve só para reproduzir o exemplo."
        ],
        "expected": "O valor hexadecimal exibido é `a291ac0f355bd79eed833ec245f0226efe90fcaea8c8ccaa10d74d31d3fb0649`.",
        "solution": "import hashlib\n\nsenha = b\"cafe-com-leite\"\nsalt = bytes.fromhex(\"00112233445566778899aabbccddeeff\")\nresumo = hashlib.pbkdf2_hmac(\"sha256\", senha, salt, 100000)\nprint(resumo.hex())",
        "explanation": "PBKDF2 repete o cálculo para tornar a verificação de senha mais custosa. Em um sistema real, cada senha precisa de um salt aleatório guardado junto ao hash; o salt fixo aqui é apenas didático. Nunca use MD5 para senhas."
      },
      {
        "title": "Confira uma senha sem guardar o texto original",
        "guide": [
          "Use `hashlib` para derivar o hash da senha cadastrada e o da senha digitada, com o mesmo salt didático.",
          "Compare os bytes derivados com `hmac.compare_digest()`.",
          "Mostre o resultado booleano. O salt é fixo apenas para esta demonstração."
        ],
        "expected": "Com senha cadastrada e digitada iguais a `manga-segura`, o programa mostra `True`.",
        "solution": "import hashlib\nimport hmac\n\nsalt = bytes.fromhex(\"00112233445566778899aabbccddeeff\")\nsenha_cadastrada = b\"manga-segura\"\nsenha_digitada = b\"manga-segura\"\nhash_cadastrado = hashlib.pbkdf2_hmac(\"sha256\", senha_cadastrada, salt, 100000)\nhash_digitado = hashlib.pbkdf2_hmac(\"sha256\", senha_digitada, salt, 100000)\nprint(hmac.compare_digest(hash_cadastrado, hash_digitado))",
        "explanation": "A verificação compara os hashes derivados em vez de guardar a senha em texto. `compare_digest()` é apropriado para comparar valores de autenticação. Em produção, use um salt aleatório armazenado com o hash."
      },
      {
        "title": "Crie um segredo aleatório",
        "guide": [
          "Importe `secrets` e gere um token com `secrets.token_hex(16)`, que usa 16 bytes aleatórios.",
          "Mostre quantos caracteres tem o token, sem precisar revelar o valor gerado.",
          "Lembre-se de que cada execução gera um token diferente."
        ],
        "expected": "O programa mostra `32`, pois a representação hexadecimal de 16 bytes tem 32 caracteres.",
        "solution": "import secrets\n\ntoken = secrets.token_hex(16)\nprint(len(token))",
        "explanation": "`secrets` fornece aleatoriedade apropriada para tokens e outros segredos. `token_hex(16)` gera 16 bytes representados por 32 caracteres hexadecimais; o valor muda em cada execução."
      },
      {
        "title": "Escolha uma opção com segurança",
        "guide": [
          "Crie a lista `opcoes` com `azul`, `verde` e `laranja`.",
          "Use `secrets.choice()` para selecionar uma opção da lista.",
          "Mostre o resultado e confira que pertence à lista."
        ],
        "expected": "A opção mostrada será exatamente uma entre `azul`, `verde` ou `laranja`; o valor pode variar a cada execução.",
        "solution": "import secrets\n\nopcoes = [\"azul\", \"verde\", \"laranja\"]\nescolhida = secrets.choice(opcoes)\nprint(escolhida)",
        "explanation": "`secrets.choice()` escolhe um item usando aleatoriedade indicada para decisões ligadas a segurança. Como a escolha é aleatória, o resultado esperado é pertencer à lista, não ser sempre o mesmo item."
      },
      {
        "title": "Crie uma senha temporária",
        "guide": [
          "Importe `secrets` e gere um token textual com `token_urlsafe(12)`.",
          "Mostre o tamanho do token, não o segredo em si.",
          "Use-o apenas como exemplo de valor temporário; não o publique nem o reutilize como senha pessoal."
        ],
        "expected": "O programa mostra `16`, pois a representação URL-safe de 12 bytes tem 16 caracteres.",
        "solution": "import secrets\n\ntoken_temporario = secrets.token_urlsafe(12)\nprint(len(token_temporario))",
        "explanation": "`token_urlsafe()` gera um token aleatório que pode ser usado em contextos apropriados como valor temporário. O token real varia, mas com 12 bytes de origem sua representação tem 16 caracteres."
      },
      {
        "title": "Assine uma mensagem de demonstração",
        "guide": [
          "Importe `hmac` e `hashlib`; use a chave e a mensagem de demonstração definidas no código.",
          "Gere a assinatura com HMAC e SHA-256.",
          "Exiba a assinatura hexadecimal. A chave incluída é pública e não serve para proteger dados reais."
        ],
        "expected": "A assinatura exibida é `272956122f02b60d677ab4ea1c49a7eae4e57a98a1dc207f6518941cfe78481d`.",
        "solution": "import hashlib\nimport hmac\n\nchave_demo = b\"chave-de-demonstracao\"\nmensagem = b\"pedido=42&valor=19.90\"\nassinatura = hmac.new(chave_demo, mensagem, hashlib.sha256).hexdigest()\nprint(assinatura)",
        "explanation": "HMAC combina uma chave secreta com uma mensagem para produzir uma assinatura verificável. Esta chave literal é apenas didática; em aplicações reais, não deixe chaves no código-fonte."
      },
      {
        "title": "Detecte uma mensagem alterada",
        "guide": [
          "Calcule com HMAC-SHA-256 a assinatura de `status=ok`, usando uma chave explícita de demonstração.",
          "Calcule outra assinatura para `status=erro` com a mesma chave.",
          "Compare as assinaturas com `hmac.compare_digest()` e mostre o resultado."
        ],
        "expected": "Como o conteúdo foi alterado, o resultado da comparação é `False`.",
        "solution": "import hashlib\nimport hmac\n\nchave_demo = b\"chave-de-teste-nao-secreta\"\nassinatura_original = hmac.new(chave_demo, b\"status=ok\", hashlib.sha256).digest()\nassinatura_alterada = hmac.new(chave_demo, b\"status=erro\", hashlib.sha256).digest()\nprint(hmac.compare_digest(assinatura_original, assinatura_alterada))",
        "explanation": "Uma mudança na mensagem resulta em outra assinatura, então a comparação indica que os dados não correspondem. `compare_digest()` compara os bytes sem depender de uma comparação comum; a chave explícita é apenas para demonstração."
      },
      {
        "title": "Leia uma senha sem exibi-la",
        "guide": [
          "Importe `getpass` e leia uma senha com `getpass.getpass()`.",
          "Digite `trilha123` quando o programa solicitar; o terminal não mostrará os caracteres enquanto você digita.",
          "Mostre somente a quantidade de caracteres, nunca a senha."
        ],
        "expected": "Ao digitar `trilha123`, o programa mostra `9`; durante a digitação, os caracteres não aparecem no terminal compatível.",
        "solution": "import getpass\n\nsenha = getpass.getpass(\"Senha de demonstração: \" )\nprint(len(senha))",
        "explanation": "`getpass.getpass()` solicita texto sem exibi-lo durante a digitação em terminais compatíveis. Não imprima nem registre a senha; este exercício apenas conta caracteres da entrada."
      },
      {
        "title": "Gere um salt diferente para cada cadastro",
        "guide": [
          "Importe `secrets` e `hashlib`; use a senha didática `uva-roxa`.",
          "Gere um salt de 16 bytes com `secrets.token_bytes()` e derive o hash com PBKDF2-HMAC e SHA-256.",
          "Mostre os tamanhos do salt e do hash, sem exibir a senha. Os tamanhos são fixos, embora os valores aleatórios mudem."
        ],
        "expected": "São mostrados `16` para o tamanho do salt e `32` para o tamanho do hash derivado.",
        "solution": "import hashlib\nimport secrets\n\nsenha = b\"uva-roxa\"\nsalt = secrets.token_bytes(16)\nhash_senha = hashlib.pbkdf2_hmac(\"sha256\", senha, salt, 100000)\nprint(len(salt))\nprint(len(hash_senha))",
        "explanation": "O salt aleatório impede que senhas iguais produzam necessariamente o mesmo hash. Para verificar uma senha mais tarde, é preciso guardar o salt junto ao hash. A senha literal é apenas demonstração; não use MD5 para senhas."
      }
    ]
  },
  "29": {
    "title": "Deploy e produção",
    "exercises": [
      {
        "title": "Registre as dependências do ambiente",
        "guide": [
          "Crie uma pasta chamada `pratica_deploy` e entre nela pelo terminal.",
          "Crie um ambiente virtual Python novo e ative-o; não instale pacotes nele.",
          "Execute `python -m pip freeze > requirements.txt` dentro do ambiente ativo.",
          "Abra `requirements.txt` para conferir o que foi registrado."
        ],
        "expected": "Em um ambiente virtual novo sem pacotes adicionais, `requirements.txt` é criado e fica vazio: o próprio pip não aparece nessa lista.",
        "solution": "python -m venv .venv\n. .venv/bin/activate\npython -m pip freeze > requirements.txt",
        "explanation": "`pip freeze` registra os pacotes instalados no ambiente Python ativo em um formato que pode ser salvo em `requirements.txt`. Um ambiente limpo ajuda a evitar registrar dependências que o projeto não usa."
      },
      {
        "title": "Reinstale a partir de uma lista",
        "guide": [
          "Na pasta de prática, crie `requirements.txt` com uma dependência de demonstração: `colorama==0.4.6`.",
          "No ambiente virtual do exercício, execute `python -m pip install -r requirements.txt`.",
          "Confira a instalação executando `python -m pip show colorama`."
        ],
        "expected": "Com acesso ao índice de pacotes e instalação concluída, o ambiente contém `colorama` na versão `0.4.6`; a saída de `pip show` identifica esse nome e essa versão.",
        "solution": "# requirements.txt\ncolorama==0.4.6\n\n# No terminal, com o ambiente virtual ativado:\npython -m pip install -r requirements.txt\npython -m pip show colorama",
        "explanation": "A opção `-r` faz o pip ler uma lista de dependências, e a versão fixada torna explícita a versão solicitada. `colorama` é um pacote externo: ele não vem na biblioteca padrão do Python e sua instalação requer acesso ao índice de pacotes."
      },
      {
        "title": "Prepare os arquivos de um pacote",
        "guide": [
          "Crie a pasta `saudacao_pkg` e, dentro dela, o arquivo `__init__.py`.",
          "No arquivo, defina a variável `mensagem` com o texto `Olá do pacote!`.",
          "Crie na pasta principal um `pyproject.toml` com os metadados mínimos mostrados na solução."
        ],
        "expected": "A pasta contém `saudacao_pkg/__init__.py` com `mensagem = \"Olá do pacote!\"` e um `pyproject.toml` que identifica o projeto como `saudacao-pytrilha`, versão `0.1.0`.",
        "solution": "# saudacao_pkg/__init__.py\nmensagem = \"Olá do pacote!\"\n\n# pyproject.toml\n[build-system]\nrequires = [\"setuptools>=61\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"saudacao-pytrilha\"\nversion = \"0.1.0\"\n\n[tool.setuptools]\npackages = [\"saudacao_pkg\"]",
        "explanation": "O diretório com `__init__.py` representa o pacote, e `pyproject.toml` declara como construí-lo e seus metadados. Esses arquivos são a base para produzir uma distribuição instalável."
      },
      {
        "title": "Gere uma distribuição Python",
        "guide": [
          "Use os arquivos `pyproject.toml` e `saudacao_pkg/__init__.py` do exercício anterior.",
          "Instale a ferramenta externa de construção com `python -m pip install build` no ambiente ativo.",
          "Na pasta que contém `pyproject.toml`, execute `python -m build`.",
          "Confira os arquivos criados na pasta `dist`."
        ],
        "expected": "Se a construção terminar sem erros, `dist` contém `saudacao_pytrilha-0.1.0.tar.gz` e um arquivo wheel com nome iniciado por `saudacao_pytrilha-0.1.0-` e terminado em `.whl`.",
        "solution": "python -m pip install build\npython -m build\nls dist",
        "explanation": "O módulo externo `build` lê a configuração do projeto e cria distribuições fonte e wheel em `dist`. O comando deve ser executado na pasta do projeto; instale `build` primeiro, pois ele não faz parte da biblioteca padrão."
      },
      {
        "title": "Confira o conteúdo da distribuição",
        "guide": [
          "Gere o pacote `saudacao-pytrilha` com `python -m build`.",
          "Observe os nomes dos dois arquivos criados dentro de `dist`.",
          "Relacione a versão declarada no `pyproject.toml` com o nome dos arquivos."
        ],
        "expected": "As duas distribuições correspondem à versão `0.1.0`: há um arquivo `.tar.gz` e um `.whl`, ambos com o nome normalizado `saudacao_pytrilha-0.1.0` como início.",
        "solution": "python -m build\nls dist",
        "explanation": "`python -m build` cria formatos diferentes para distribuir o mesmo projeto. A versão e o nome nos artefatos permitem identificar qual distribuição está sendo entregue; para repetir esta validação, a ferramenta externa `build` precisa estar instalada."
      },
      {
        "title": "Crie um contêiner para um script",
        "guide": [
          "Crie `app.py` com um programa que mostre `Aplicação pronta`.",
          "Na mesma pasta, crie um `Dockerfile` usando a imagem `python:3.12-slim`.",
          "Configure o contêiner para executar `app.py` ao iniciar, como na solução."
        ],
        "expected": "O `Dockerfile` usa `python:3.12-slim`, copia `app.py` para `/app.py` e define `python /app.py` como comando padrão.",
        "solution": "# app.py\nprint(\"Aplicação pronta\")\n\n# Dockerfile\nFROM python:3.12-slim\nWORKDIR /app\nCOPY app.py /app.py\nCMD [\"python\", \"/app.py\"]",
        "explanation": "O `Dockerfile` descreve as instruções para criar uma imagem. `FROM` escolhe a base, `COPY` inclui o programa local e `CMD` informa qual comando será executado quando o contêiner iniciar. Docker deve estar instalado para construir ou executar esse contêiner."
      },
      {
        "title": "Monte uma imagem local",
        "guide": [
          "Com `app.py` e `Dockerfile` na pasta atual, abra um terminal nessa pasta.",
          "Execute `docker build -t pratica-saudacao:1.0 .`.",
          "Confira se a construção terminou sem erro; o ponto final indica o contexto da pasta atual."
        ],
        "expected": "Com Docker instalado e disponível, a construção bem-sucedida cria localmente a imagem identificada como `pratica-saudacao:1.0`.",
        "solution": "docker build -t pratica-saudacao:1.0 .",
        "explanation": "`docker build` lê o `Dockerfile` no contexto informado e constrói uma imagem. `-t` atribui um nome e uma etiqueta local para que seja mais simples referenciá-la depois."
      },
      {
        "title": "Execute o programa no contêiner",
        "guide": [
          "Construa a imagem local com `docker build -t pratica-saudacao:1.0 .`.",
          "Execute `docker run --rm pratica-saudacao:1.0`.",
          "Confira a mensagem impressa pelo programa."
        ],
        "expected": "O contêiner imprime exatamente `Aplicação pronta` e é removido ao terminar por causa de `--rm`.",
        "solution": "docker build -t pratica-saudacao:1.0 .\ndocker run --rm pratica-saudacao:1.0",
        "explanation": "`docker run` cria e inicia um contêiner a partir da imagem indicada. O `CMD` do Dockerfile executa o script; `--rm` remove o contêiner temporário após o encerramento, sem apagar a imagem."
      },
      {
        "title": "Inclua uma dependência na imagem",
        "guide": [
          "Crie `requirements.txt` com `colorama==0.4.6` e atualize `app.py` para mostrar `Aplicação pronta` sem importar pacotes.",
          "Altere o `Dockerfile` para copiar a lista de dependências e instalá-la antes de copiar `app.py`.",
          "Construa a imagem como `pratica-com-dependencia:1.0` e execute-a."
        ],
        "expected": "Com Docker e acesso ao índice de pacotes durante a construção, a imagem é criada e, ao executar o contêiner, aparece `Aplicação pronta`; o pacote instalado na imagem é `colorama==0.4.6`.",
        "solution": "# requirements.txt\ncolorama==0.4.6\n\n# app.py\nprint(\"Aplicação pronta\")\n\n# Dockerfile\nFROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN python -m pip install --no-cache-dir -r requirements.txt\nCOPY app.py .\nCMD [\"python\", \"app.py\"]\n\n# No terminal, na pasta dos arquivos:\ndocker build -t pratica-com-dependencia:1.0 .\ndocker run --rm pratica-com-dependencia:1.0",
        "explanation": "O arquivo `requirements.txt` declara o pacote externo, e o Dockerfile instala essa lista dentro da imagem. Copiar primeiro a lista e executar a instalação torna explícita a etapa de preparação das dependências; a construção precisa acessar o índice de pacotes para baixar `colorama`."
      },
      {
        "title": "Escreva instruções reproduzíveis",
        "guide": [
          "Crie um arquivo `README.md` na pasta do projeto.",
          "Documente os comandos para instalar dependências, construir a imagem e executar o contêiner.",
          "Inclua o resultado que a pessoa verá ao executar o exemplo."
        ],
        "expected": "O README informa que Docker precisa estar instalado, mostra `docker build -t pratica-saudacao:1.0 .` e `docker run --rm pratica-saudacao:1.0`, e prevê a saída `Aplicação pronta`.",
        "solution": "# Executar a aplicação\n\nPré-requisito: Docker instalado e disponível no terminal.\n\nNa pasta que contém `Dockerfile` e `app.py`, construa a imagem:\n\n    docker build -t pratica-saudacao:1.0 .\n\nInicie o contêiner:\n\n    docker run --rm pratica-saudacao:1.0\n\nSaída esperada:\n\n    Aplicação pronta",
        "explanation": "Instruções com pré-requisitos, comandos em ordem e resultado esperado ajudam outra pessoa a repetir a execução no próprio ambiente. O nome da imagem usado no `docker run` precisa ser igual ao criado por `docker build`."
      }
    ]
  },
  "30": {
    "title": "Automação",
    "exercises": [
      {
        "title": "Liste arquivos de uma pasta de teste",
        "guide": [
          "Crie uma pasta temporária e dois arquivos de texto nela usando `pathlib`.",
          "Use `os.listdir()` para obter os nomes e ordene a lista antes de exibi-la.",
          "Execute o script e confira os dois nomes, sem incluir caminhos completos."
        ],
        "expected": "A saída é `['anotacoes.txt', 'lembrete.txt']`.",
        "solution": "import os\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    pasta = Path(pasta_temporaria)\n    (pasta / \"lembrete.txt\").write_text(\"Comprar pão\", encoding=\"utf-8\")\n    (pasta / \"anotacoes.txt\").write_text(\"Revisar aula\", encoding=\"utf-8\")\n    nomes = sorted(os.listdir(pasta))\n    print(nomes)",
        "explanation": "`pathlib` monta caminhos e cria os arquivos de teste; `os.listdir()` lista o conteúdo da pasta. Ordenar os nomes deixa a saída previsível."
      },
      {
        "title": "Separe arquivos por extensão",
        "guide": [
          "Monte, em uma pasta temporária, os caminhos `foto.jpg`, `guia.txt` e `tabela.csv`.",
          "Use `Path.suffix` para coletar e ordenar as extensões encontradas.",
          "Mostre a lista para conferir o resultado."
        ],
        "expected": "A lista exibida é `['.csv', '.jpg', '.txt']`.",
        "solution": "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    pasta = Path(pasta_temporaria)\n    nomes = [\"foto.jpg\", \"guia.txt\", \"tabela.csv\"]\n    extensoes = sorted((pasta / nome).suffix for nome in nomes)\n    print(extensoes)",
        "explanation": "A propriedade `suffix` de `Path` devolve a extensão do nome. Aqui os caminhos servem apenas para demonstrar a análise, sem mexer em arquivos do aluno."
      },
      {
        "title": "Conte somente arquivos de texto",
        "guide": [
          "Crie uma pasta temporária com dois arquivos `.txt` e um `.csv`.",
          "Use `Path.iterdir()` para percorrer os itens e mantenha apenas os que terminam em `.txt`.",
          "Exiba a quantidade encontrada."
        ],
        "expected": "A quantidade exibida é `2`.",
        "solution": "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    pasta = Path(pasta_temporaria)\n    for nome in (\"a.txt\", \"b.txt\", \"dados.csv\"):\n        (pasta / nome).write_text(\"exemplo\", encoding=\"utf-8\")\n    arquivos_txt = [item for item in pasta.iterdir() if item.is_file() and item.suffix == \".txt\"]\n    print(len(arquivos_txt))",
        "explanation": "`iterdir()` fornece os itens da pasta e `suffix` permite selecionar a extensão desejada. A lista é limitada à pasta temporária criada pelo próprio exercício."
      },
      {
        "title": "Copie um relatório de exemplo",
        "guide": [
          "Crie pastas temporárias de origem e destino e escreva `Resumo da semana` em `relatorio.txt` na origem.",
          "Use `shutil.copy2()` para copiar o arquivo para a pasta de destino.",
          "Leia a cópia e mostre seu conteúdo."
        ],
        "expected": "O conteúdo mostrado é `Resumo da semana`.",
        "solution": "import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as area_temporaria:\n    base = Path(area_temporaria)\n    origem = base / \"origem\"\n    destino = base / \"destino\"\n    origem.mkdir()\n    destino.mkdir()\n    arquivo = origem / \"relatorio.txt\"\n    arquivo.write_text(\"Resumo da semana\", encoding=\"utf-8\")\n    copia = Path(shutil.copy2(arquivo, destino))\n    print(copia.read_text(encoding=\"utf-8\"))",
        "explanation": "`shutil.copy2()` copia um arquivo e seus metadados básicos para o destino. As duas pastas são temporárias, então o exemplo não toca em documentos pessoais."
      },
      {
        "title": "Crie uma pasta de saída se faltar",
        "guide": [
          "Dentro de uma pasta temporária, escolha o caminho `saida/2026` sem criá-lo manualmente.",
          "Use `Path.mkdir()` com `parents=True` e `exist_ok=True` para preparar os diretórios.",
          "Confira com `is_dir()` se o caminho final existe como pasta."
        ],
        "expected": "O programa mostra `True`.",
        "solution": "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    saida = Path(pasta_temporaria) / \"saida\" / \"2026\"\n    saida.mkdir(parents=True, exist_ok=True)\n    print(saida.is_dir())",
        "explanation": "`mkdir()` prepara o destino e `parents=True` permite criar os diretórios intermediários. `exist_ok=True` evita erro se a pasta já estiver criada."
      },
      {
        "title": "Mova um arquivo entre pastas de teste",
        "guide": [
          "Crie duas pastas dentro de uma área temporária e escreva `rascunho.txt` na primeira.",
          "Use `shutil.move()` para transferir o arquivo para a segunda pasta.",
          "Confira se o arquivo não está mais na origem e se está no destino."
        ],
        "expected": "As verificações são `False` para a origem e `True` para o destino.",
        "solution": "import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as area_temporaria:\n    base = Path(area_temporaria)\n    origem = base / \"rascunhos\"\n    destino = base / \"prontos\"\n    origem.mkdir()\n    destino.mkdir()\n    arquivo = origem / \"rascunho.txt\"\n    arquivo.write_text(\"Versão de teste\", encoding=\"utf-8\")\n    shutil.move(str(arquivo), str(destino / arquivo.name))\n    print(arquivo.exists())\n    print((destino / \"rascunho.txt\").exists())",
        "explanation": "`shutil.move()` transfere o arquivo para o novo caminho. O movimento ocorre somente entre pastas temporárias criadas no próprio script."
      },
      {
        "title": "Prepare uma cópia antes de substituir",
        "guide": [
          "Crie arquivos `atual.txt` e `novo.txt` numa pasta temporária com conteúdos conhecidos.",
          "Copie `atual.txt` para `atual.bak.txt` usando `shutil.copy2()` antes de atualizar o arquivo atual com `shutil.copyfile()`.",
          "Mostre os conteúdos da cópia de segurança e do arquivo atualizado."
        ],
        "expected": "A primeira linha é `Versão antiga` e a segunda é `Versão nova`.",
        "solution": "import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    pasta = Path(pasta_temporaria)\n    atual = pasta / \"atual.txt\"\n    novo = pasta / \"novo.txt\"\n    backup = pasta / \"atual.bak.txt\"\n    atual.write_text(\"Versão antiga\", encoding=\"utf-8\")\n    novo.write_text(\"Versão nova\", encoding=\"utf-8\")\n    shutil.copy2(atual, backup)\n    shutil.copyfile(novo, atual)\n    print(backup.read_text(encoding=\"utf-8\"))\n    print(atual.read_text(encoding=\"utf-8\"))",
        "explanation": "O exemplo cria uma cópia de segurança antes de atualizar o arquivo de teste. `shutil` automatiza as cópias; os nomes e conteúdos explícitos tornam a operação revisável."
      },
      {
        "title": "Execute uma verificação local",
        "guide": [
          "Importe `subprocess` e `sys` no script.",
          "Use `subprocess.run()` para chamar o próprio Python e imprimir `verificacao concluida`, capturando a saída e sem abrir uma janela de terminal.",
          "Mostre o código de retorno e a saída capturada."
        ],
        "expected": "A primeira linha é `0` e a segunda é `verificacao concluida`.",
        "solution": "import subprocess\nimport sys\n\nresultado = subprocess.run(\n    [sys.executable, \"-c\", \"print('verificacao concluida')\"],\n    capture_output=True,\n    text=True,\n    check=True,\n)\nprint(resultado.returncode)\nprint(resultado.stdout.strip())",
        "explanation": "`subprocess.run()` inicia um comando local com argumentos separados, sem montar uma linha de shell. `capture_output=True` permite revisar a saída e `check=True` sinaliza falha do comando."
      },
      {
        "title": "Confira o tamanho de um arquivo",
        "guide": [
          "Crie um arquivo temporário chamado `nota.txt` com o texto `Oi` em UTF-8.",
          "Use `os.path.getsize()` para consultar o tamanho do arquivo em bytes.",
          "Mostre o número retornado."
        ],
        "expected": "O programa mostra `2`, pois `Oi` ocupa dois bytes em UTF-8.",
        "solution": "import os\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as pasta_temporaria:\n    arquivo = Path(pasta_temporaria) / \"nota.txt\"\n    arquivo.write_text(\"Oi\", encoding=\"utf-8\")\n    print(os.path.getsize(arquivo))",
        "explanation": "`os.path.getsize()` informa o tamanho de um arquivo em bytes. O exemplo usa texto ASCII simples e uma pasta temporária para que o resultado seja previsível e seguro."
      },
      {
        "title": "Agende uma tarefa que roda uma vez",
        "guide": [
          "Instale a dependência externa `schedule` no ambiente ativo com `python -m pip install schedule`; ela não faz parte da biblioteca padrão.",
          "Agende uma função que acrescenta `checagem` a uma lista, com intervalo de um dia.",
          "Use `schedule.run_all()` para executá-la uma única vez agora e mostre a lista; não use um laço infinito."
        ],
        "expected": "A saída é `['checagem']`.",
        "solution": "import schedule\n\nregistros = []\nschedule.every(1).days.do(lambda: registros.append(\"checagem\"))\nschedule.run_all()\nprint(registros)",
        "explanation": "`schedule.every(1).days.do()` registra a tarefa, enquanto `run_all()` executa os trabalhos agendados uma vez para permitir um teste imediato e finito. `schedule` precisa ser instalado separadamente."
      }
    ]
  },
  "31": {
    "title": "Projetos profissionais",
    "exercises": [
      {
        "title": "Defina o escopo do miniapp",
        "guide": [
          "Crie um arquivo `main.py` para uma pequena aplicação de controle de tarefas.",
          "Use uma lista inicial com as tarefas `Estudar Python` e `Revisar código`.",
          "Mostre quantas tarefas existem e confira que o programa termina sem pedir dados externos."
        ],
        "expected": "A execução de `python main.py` mostra exatamente `Tarefas cadastradas: 2`.",
        "solution": "tarefas = [\"Estudar Python\", \"Revisar código\"]\nprint(f\"Tarefas cadastradas: {len(tarefas)}\")",
        "explanation": "Um projeto profissional começa com um escopo pequeno e verificável. A lista é dado local e o ponto de entrada mostra um resultado concreto ao executar o arquivo."
      },
      {
        "title": "Separe o resumo em uma função",
        "guide": [
          "No `main.py`, crie uma função chamada `resumir` que receba uma lista de tarefas.",
          "Faça a função devolver uma frase com a quantidade de itens.",
          "Chame a função com três tarefas fixas e execute `python main.py`."
        ],
        "expected": "O programa imprime exatamente `Resumo: 3 tarefas`.",
        "solution": "def resumir(tarefas):\n    return f\"Resumo: {len(tarefas)} tarefas\"\n\ntarefas = [\"Planejar\", \"Implementar\", \"Revisar\"]\nprint(resumir(tarefas))",
        "explanation": "A função concentra uma regra que pode ser reaproveitada e deixa o ponto de entrada simples. O valor esperado é determinado pela lista usada na chamada."
      },
      {
        "title": "Execute um módulo pelo pacote",
        "guide": [
          "Em uma pasta de prática vazia, crie `relatorio/__init__.py` e `relatorio/__main__.py`.",
          "No `__main__.py`, escreva uma instrução que mostre `Relatório local pronto`.",
          "A partir da pasta que contém `relatorio`, execute `python -m relatorio`."
        ],
        "expected": "O comando `python -m relatorio` mostra `Relatório local pronto` e termina sem erro.",
        "solution": "# relatorio/__init__.py\n\n# relatorio/__main__.py\nprint(\"Relatório local pronto\")",
        "explanation": "O arquivo `__main__.py` define o que acontece quando o pacote é iniciado com `python -m`. Os dois arquivos ficam em uma pasta local; nenhum serviço externo é necessário."
      },
      {
        "title": "Reaproveite a regra em outro módulo",
        "guide": [
          "Crie `resumo.py` com uma função `contar_abertas` que receba uma lista de estados.",
          "Faça a função contar quantas vezes aparece o texto `aberta`.",
          "Em `main.py`, importe a função, use os estados `aberta`, `feita`, `aberta` e execute `python main.py`."
        ],
        "expected": "O programa imprime exatamente `Abertas: 2`.",
        "solution": "# resumo.py\ndef contar_abertas(estados):\n    return estados.count(\"aberta\")\n\n# main.py\nfrom resumo import contar_abertas\n\nestados = [\"aberta\", \"feita\", \"aberta\"]\nprint(f\"Abertas: {contar_abertas(estados)}\")",
        "explanation": "Separar uma regra em módulo permite importá-la pelo ponto de entrada. A lista fixa torna o resultado previsível e facilita a conferência."
      },
      {
        "title": "Proteja a contagem com um teste",
        "guide": [
          "Instale `pytest` no ambiente ativo com `python -m pip install pytest`; ele não faz parte da biblioteca padrão.",
          "Salve a função `contar_abertas` em `resumo.py` e crie `test_resumo.py` na mesma pasta.",
          "No teste, verifique o resultado para uma lista com duas tarefas abertas e execute `python -m pytest -q`."
        ],
        "expected": "O pytest conclui com `1 passed` para o único teste, confirmando que a contagem é `2`.",
        "solution": "# resumo.py\ndef contar_abertas(estados):\n    return estados.count(\"aberta\")\n\n# test_resumo.py\nfrom resumo import contar_abertas\n\ndef test_conta_tarefas_abertas():\n    assert contar_abertas([\"aberta\", \"feita\", \"aberta\"]) == 2",
        "explanation": "Um teste automatizado registra o comportamento esperado e pode ser repetido após alterações. `pytest` é uma dependência externa, instalada no ambiente do projeto."
      },
      {
        "title": "Registre os dados resumidos",
        "guide": [
          "Crie um arquivo `main.py` usando o módulo `csv`, que já acompanha o Python.",
          "Use os registros fixos `Ana,aberta` e `Beto,feita` e grave cabeçalho e linhas em `tarefas.csv`.",
          "Abra o CSV criado e confira a primeira linha de dados."
        ],
        "expected": "O arquivo local `tarefas.csv` contém as linhas `nome,status`, `Ana,aberta` e `Beto,feita`, nessa ordem.",
        "solution": "import csv\n\nregistros = [(\"Ana\", \"aberta\"), (\"Beto\", \"feita\")]\nwith open(\"tarefas.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as arquivo:\n    escritor = csv.writer(arquivo)\n    escritor.writerow([\"nome\", \"status\"])\n    escritor.writerows(registros)",
        "explanation": "O CSV conecta os dados da aplicação a um formato simples de planilha. O módulo `csv` é da biblioteca padrão e o arquivo é criado localmente com valores determinados."
      },
      {
        "title": "Documente como iniciar o projeto",
        "guide": [
          "Crie um arquivo `README.md` na pasta do projeto.",
          "Escreva o nome `Lista local` e uma instrução para executar `python main.py`.",
          "Inclua que os dados de exemplo são locais e confira o conteúdo salvo."
        ],
        "expected": "O README contém o título `# Lista local`, o comando `python main.py` e a frase `Os dados de exemplo ficam no próprio computador.`.",
        "solution": "# Lista local\n\nUma aplicação pequena para resumir tarefas de exemplo.\n\n## Como executar\n\nNa pasta do projeto, rode:\n\n    python main.py\n\nOs dados de exemplo ficam no próprio computador.\n",
        "explanation": "A documentação deve ajudar outra pessoa a entender o propósito e iniciar o programa. A instrução corresponde ao ponto de entrada deste projeto."
      },
      {
        "title": "Crie um histórico Git isolado",
        "guide": [
          "Crie e acesse a pasta local `pratica-git-etapa31`, usada somente para este exercício.",
          "Inicialize nela um repositório Git e configure nome e e-mail fictícios apenas para esse repositório.",
          "Crie `README.md`, registre-o em um commit e confira o estado com `git status`."
        ],
        "expected": "O repositório de prática tem um commit chamado `Adiciona README de prática` e `git status` informa `nothing to commit, working tree clean`.",
        "solution": "mkdir -p pratica-git-etapa31\ncd pratica-git-etapa31\ngit init\ngit config user.name \"Pessoa de Prática\"\ngit config user.email pratica@example.invalid\nprintf '# Projeto de prática\\n' > README.md\ngit add README.md\ngit commit -m \"Adiciona README de prática\"\ngit status",
        "explanation": "O histórico registra uma mudança identificável. Todos os comandos ficam restritos à pasta de teste; a identidade fictícia é configurada localmente e não altera as configurações globais."
      },
      {
        "title": "Revise o projeto antes de compartilhar",
        "guide": [
          "Na pasta do projeto, confirme que `main.py` imprime o resumo com três tarefas.",
          "Se estiver usando os testes do exercício, instale `pytest` no ambiente ativo e rode `python -m pytest -q`.",
          "Confira que `README.md` descreve a execução local e que o teste passa antes de considerar compartilhar o projeto."
        ],
        "expected": "A aplicação mostra `Resumo: 3 tarefas`; o teste do exercício anterior termina com `1 passed`; o README orienta executar `python main.py`.",
        "solution": "# main.py\ndef resumir(tarefas):\n    return f\"Resumo: {len(tarefas)} tarefas\"\n\ntarefas = [\"Planejar\", \"Implementar\", \"Revisar\"]\nprint(resumir(tarefas))\n\n# Verificações no terminal, na pasta do projeto:\npython main.py\npython -m pytest -q",
        "explanation": "Uma revisão final combina execução, teste e instruções de uso. `pytest` precisa estar instalado; verificar tudo localmente reduz surpresas antes de compartilhar."
      },
      {
        "title": "Prepare uma publicação consciente",
        "guide": [
          "Use somente o repositório isolado `pratica-git-etapa31` do exercício Git e confira `git status`.",
          "Veja o histórico com `git log -1 --oneline` e confirme que há um commit local.",
          "Só execute `git push` se você tiver configurado intencionalmente um remoto próprio; sem remoto, encerre após conferir o histórico."
        ],
        "expected": "No repositório recém-criado sem remoto, `git status` mostra a árvore limpa e `git log -1 --oneline` mostra `Adiciona README de prática`; não ocorre envio para a internet.",
        "solution": "cd pratica-git-etapa31\ngit status\ngit log -1 --oneline\n# Não execute git push: este exercício não configura remoto.",
        "explanation": "`git push` publica commits em um remoto configurado, por isso não é necessário nem seguro inventar um destino. Primeiro confira o histórico e pratique somente na pasta descartável deste exercício."
      }
    ]
  }
};
