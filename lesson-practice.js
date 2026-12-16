const lessonPractice = [
  {
    "cardNumber": 1,
    "exerciseSteps": [
      "Planeje uma saudação em três ações: receber um nome, guardar esse nome e mostrar uma saudação usando-o.",
      "Numere as ações na ordem em que devem acontecer; confira que o nome recebe um valor antes de ser usado.",
      "Escreva o algoritmo em frases curtas e específicas, sem instruções vagas como “fazer a saudação”."
    ],
    "expectedResult": "Outra pessoa consegue seguir seus passos sem adivinhar; a saudação só é mostrada depois que o nome foi recebido.",
    "question": "Uma sequência precisa receber um nome e depois mostrar uma saudação usando esse nome. Qual ordem de passos funciona?",
    "options": [
      "Mostrar a saudação usando o nome; depois receber o nome.",
      "Receber o nome; depois mostrar a saudação usando-o.",
      "Mostrar a saudação; depois decidir se deve receber um nome.",
      "Repetir a saudação sem receber nem usar um nome."
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Correto. Primeiro o nome recebe um valor; depois pode ser usado para montar e mostrar a saudação.",
    "feedbackWrong": "A opção correta é ‘Receber o nome; depois mostrar a saudação usando-o’. A sequência precisa definir o valor do nome antes de usá-lo."
  },
  {
    "cardNumber": 2,
    "exerciseSteps": [
      "Se estiver no celular, use o app de Python ou o Colab indicado na preparação; não execute comandos de terminal. No computador, confira o Python com `python --version`; se necessário, tente `python3 --version` (macOS/Linux) ou `py --version` (Windows).",
      "Na pasta do projeto, crie o ambiente com `python -m venv .venv`, substituindo `python` pelo comando de versão que funcionou.",
      "Ative o ambiente: no Windows PowerShell use `.\\.venv\\Scripts\\Activate.ps1`; no Prompt de Comando use `.\\.venv\\Scripts\\activate.bat`; no macOS/Linux use `source .venv/bin/activate`. Se o PowerShell bloquear a ativação, use o Prompt de Comando; não altere a política de execução para esta prática.",
      "Com o ambiente ativo, execute `python -m pip --version` e confira se o caminho exibido inclui `.venv`. Para sair do ambiente, execute `deactivate`."
    ],
    "expectedResult": "Você deverá identificar o comando que encontra o Python no seu sistema, ver a informação do pip e conseguir explicar que o ambiente virtual mantém as instalações do projeto isoladas dos demais.",
    "question": "Você vai trabalhar em dois projetos Python e quer evitar que os pacotes instalados para um deles afetem o outro. Qual abordagem corresponde ao que foi explicado na aula?",
    "options": [
      "Criar um ambiente virtual `venv` associado a cada pasta de projeto e instalar os pacotes com ele ativado.",
      "Usar sempre o mesmo ambiente, pois o `pip` separa automaticamente os pacotes por projeto.",
      "Criar um arquivo `.py` para cada pacote, pois isso isola as instalações.",
      "Executar `python --version` antes de cada instalação, pois esse comando separa os pacotes por projeto."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. O `venv` cria um ambiente virtual associado ao projeto; com ele ativado, as instalações feitas com `pip` ficam isoladas nesse ambiente.",
    "feedbackWrong": "A opção correta é criar um ambiente virtual `venv` associado a cada projeto e instalar os pacotes com ele ativado. A aula explica que isso evita misturar pacotes entre projetos; `python --version` apenas verifica a versão disponível."
  },
  {
    "cardNumber": 3,
    "exerciseSteps": [
      "No arquivo, escreva `resposta = input(\"Digite uma palavra: \")` e execute o programa.",
      "Na linha seguinte, escreva `print(type(resposta))` para conferir o tipo que `input()` devolveu.",
      "Depois escreva `print(len(resposta))`; teste digitando uma palavra curta e compare a contagem."
    ],
    "expectedResult": "O programa espera uma palavra, mostra que a resposta recebida é texto e exibe quantos caracteres ela tem; confira se a contagem corresponde ao que digitou.",
    "question": "No código nome = input(\"Qual é o seu nome? \"), o que acontece com o que a pessoa digita?",
    "options": [
      "Fica guardado na variável nome como texto.",
      "É exibido automaticamente na tela, sem ficar guardado.",
      "É convertido automaticamente em número.",
      "É contado como caracteres e guardado como número."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. input() espera a resposta e guarda o que foi digitado na variável nome como texto.",
    "feedbackWrong": "A resposta correta é “Fica guardado na variável nome como texto.” input() recebe a resposta do usuário e a guarda como string, mesmo que sejam digitados números."
  },
  {
    "cardNumber": 4,
    "exerciseSteps": [
      "Crie `idade_texto = \"12\"` e converta para inteiro com `idade = int(idade_texto)`.",
      "Crie `altura = 1.65` e `nome = \"Ana\"`.",
      "Mostre `idade`, `altura` e `nome` com `print()` e confira o tipo de cada variável usando `type()`."
    ],
    "expectedResult": "A saída mostra 12, 1.65 e Ana; `idade` foi convertida de texto para inteiro, enquanto altura e nome já estavam nos tipos adequados.",
    "question": "A variável `quantidade_texto` guarda o texto `\"3\"`. O programa precisa convertê-lo em um número inteiro antes da soma. Qual opção faz essa conversão?",
    "options": [
      "`str(quantidade_texto)`",
      "`int(quantidade_texto)`",
      "`bool(quantidade_texto)`",
      "`list(quantidade_texto)`"
    ],
    "correctIndex": 1,
    "feedbackCorrect": "A opção correta é `int(quantidade_texto)`: ela converte texto numérico compatível em inteiro. `str()` mantém texto, `bool()` produz verdadeiro ou falso, e `list()` cria uma lista de caracteres.",
    "feedbackWrong": "A opção correta é `int(quantidade_texto)`: ela converte texto numérico compatível em inteiro. `str()` mantém texto, `bool()` produz verdadeiro ou falso, e `list()` cria uma lista de caracteres."
  },
  {
    "cardNumber": 5,
    "exerciseSteps": [
      "Atribua `80` a `preco` e calcule `desconto = preco * 15 / 100`.",
      "Calcule `final = preco - desconto`.",
      "Use `print(final)` e `print(final == 68)` para conferir o valor e comparar o resultado."
    ],
    "expectedResult": "O resultado deve ser `68.0` e a comparação deve mostrar `True`; assim você confere o cálculo e vê que `==` compara valores.",
    "question": "Depois de definir `preco = 80`, qual expressão verifica se o preço é igual a 80 e produz um valor True ou False?",
    "options": [
      "preco = 80",
      "preco == 80",
      "preco + 80",
      "preco != 80"
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Isso! `==` compara os dois valores e produz `True` quando são iguais.",
    "feedbackWrong": "A expressão correta é `preco == 80`: `==` compara valores; `=` atribui um valor, `+` soma e `!=` verifica se são diferentes."
  },
  {
    "cardNumber": 6,
    "exerciseSteps": [
      "No arquivo, comece com a variável `temperatura = 20`.",
      "Escreva e execute este bloco, mantendo a indentação dentro de cada ramo:\n```python\nif temperatura >= 18:\n    print(\"Dia quente\")\nelse:\n    print(\"Dia ameno\")\n```",
      "Troque `temperatura` para `15` e execute de novo para observar o outro caminho."
    ],
    "expectedResult": "Com `20`, aparece `Dia quente`; com `15`, aparece `Dia ameno`. Isso confirma que `if` testa a condição e `else` executa quando ela é falsa.",
    "question": "Considere `idade = 16` e este código:\n\n```python\nif idade >= 18:\n    print(\"Maior de idade\")\nelse:\n    print(\"Menor de idade\")\n```\n\nO que será exibido?",
    "options": [
      "Maior de idade",
      "Menor de idade",
      "True",
      "Nada será exibido"
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Correto. Como 16 não é maior nem igual a 18, a condição é falsa e o bloco do `else` é executado.",
    "feedbackWrong": "A resposta correta é “Menor de idade”. Como 16 não é maior nem igual a 18, a condição do `if` é falsa e o `else` é executado."
  },
  {
    "cardNumber": 7,
    "exerciseSteps": [
      "Escreva e execute este laço para mostrar os números de 1 a 3:\n```python\nfor numero in range(1, 4):\n    print(numero)\n```",
      "Em seguida, escreva e execute este `while`; note que o contador precisa mudar dentro do laço:\n```python\ntentativas = 0\nwhile tentativas < 3:\n    print(tentativas)\n    tentativas += 1\n```",
      "Confira que o `for` mostra 1, 2 e 3 e que o `while` para quando `tentativas` chega a 3."
    ],
    "expectedResult": "O for mostra 1, 2 e 3; o while repete três vezes, atualiza o contador e termina quando tentativas chega a 3.",
    "question": "Você quer mostrar os números de 1 a 3, sabendo de antemão quantas repetições serão necessárias. Qual solução combina com a aula?",
    "options": [
      "Usar for com range(1, 4), pois o limite final de range não é incluído.",
      "Usar while sem condição, pois ele repete exatamente três vezes por padrão.",
      "Usar break para gerar automaticamente os números de 1 a 3.",
      "Usar continue para definir quantas repetições o laço fará."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. Como a quantidade de repetições é conhecida, for é adequado; range(1, 4) percorre 1, 2 e 3, sem incluir o limite final.",
    "feedbackWrong": "A opção correta é usar for com range(1, 4): a quantidade é conhecida e range não inclui o limite final, então percorre 1, 2 e 3."
  },
  {
    "cardNumber": 8,
    "exerciseSteps": [
      "Crie a lista `tarefas = [\"estudar\", \"revisar\"]`.",
      "Use `tarefas.append(\"praticar\")` e mostre a lista com `print(tarefas)`.",
      "Use `tarefas.pop()` e mostre a lista novamente; observe qual item foi removido."
    ],
    "expectedResult": "A primeira exibição deve incluir `\"praticar\"`; após `pop()`, esse último item é removido e a lista volta a `['estudar', 'revisar']`.",
    "question": "Você precisa guardar tarefas em sequência e adicionar uma nova tarefa depois. Qual escolha atende ao que a aula descreve?",
    "options": [
      "Uma lista, porque guarda itens em sequência e pode ser alterada.",
      "Uma tupla, porque seus itens podem ser alterados depois de criada.",
      "Um conjunto, porque permite acessar itens por posição fixa.",
      "Um dicionário, porque guarda os itens em pares de chave e valor."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "A opção correta é uma lista: ela guarda itens em sequência e pode ser alterada. Uma tupla é imutável; conjuntos não oferecem posições fixas; dicionários organizam pares de chave e valor.",
    "feedbackWrong": "A opção correta é uma lista: ela guarda itens em sequência e pode ser alterada. Uma tupla é imutável; conjuntos não oferecem posições fixas; dicionários organizam pares de chave e valor."
  },
  {
    "cardNumber": 9,
    "exerciseSteps": [
      "Escreva e execute a definição completa da função:\n```python\ndef somar(a, b):\n    return a + b\n```",
      "Chame a função com `somar(3, 4)` e guarde o retorno em `resultado`.",
      "Use `print(resultado)` para conferir o valor devolvido."
    ],
    "expectedResult": "Deve aparecer `7`; na definição, `a` e `b` são parâmetros, e `3` e `4` são argumentos da chamada.",
    "question": "Considere `def dobrar(n): return n * 2`. O que acontece ao executar `resultado = dobrar(3)`?",
    "options": [
      "A função devolve `6`, que fica guardado em `resultado`.",
      "A função imprime `6` automaticamente e não devolve valor.",
      "O número `3` substitui o nome da função `dobrar`.",
      "`n` é o argumento da chamada e `3` é o parâmetro da definição."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto: `3` é passado como argumento, recebido pelo parâmetro `n`, e `return` devolve `6` para ser guardado em `resultado`.",
    "feedbackWrong": "A opção correta é: a função devolve `6`, que fica guardado em `resultado`. `return` entrega o resultado ao trecho que chamou a função; `3` é o argumento e `n` é o parâmetro."
  },
  {
    "cardNumber": 10,
    "exerciseSteps": [
      "Escreva este exemplo completo. Primeiro ele tenta converter `\"abc\"`, que não representa um inteiro:\n```python\ntexto_idade = \"abc\"\ntry:\n    idade = int(texto_idade)\nexcept ValueError:\n    print(\"Digite a idade usando números inteiros.\")\nelse:\n    print(idade)\n```",
      "Execute e observe que `except ValueError` apresenta uma orientação em vez de deixar o erro interromper o exemplo.",
      "Troque `texto_idade` para `\"18\"` e execute de novo; agora a conversão funciona e o bloco `else` mostra a idade."
    ],
    "expectedResult": "Com \"abc\", aparece a mensagem de orientação sem o programa parar; com \"18\", o bloco else exibe a idade recebida.",
    "question": "O programa tenta executar idade = int(texto_idade) dentro de try. Se texto_idade for \"doze\", o que deve fazer o bloco except ValueError?",
    "options": [
      "Exibir uma orientação para digitar a idade com números inteiros.",
      "Exibir a idade recebida, pois o bloco else sempre roda.",
      "Converter automaticamente \"doze\" para 12.",
      "Repetir a conversão até que o texto vire um número."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. \"doze\" não representa um inteiro para int(), então ocorre ValueError e o except pode exibir uma mensagem útil sem deixar o programa parar com o erro técnico.",
    "feedbackWrong": "A opção correta é exibir uma orientação para digitar a idade com números inteiros. int(\"doze\") causa ValueError; o except trata essa situação, enquanto else só executa quando não ocorre erro."
  },
  {
    "cardNumber": 11,
    "exerciseSteps": [
      "Na pasta do exercício, crie e execute um arquivo que grave uma frase:\n```python\nwith open(\"teste.txt\", \"w\", encoding=\"utf-8\") as arquivo:\n    arquivo.write(\"Olá, arquivo!\\n\")\n```",
      "Depois da gravação, leia o mesmo arquivo com este bloco e mostre o conteúdo:\n```python\nwith open(\"teste.txt\", \"r\", encoding=\"utf-8\") as arquivo:\n    conteudo = arquivo.read()\nprint(conteudo)\n```",
      "Execute o arquivo a partir da pasta em que está `teste.txt`; a frase gravada deve aparecer no terminal."
    ],
    "expectedResult": "Deve aparecer `Olá, arquivo!`; ao executar novamente, a frase continua disponível porque foi gravada no arquivo.",
    "question": "Você abre `notas.txt` com `open(\"notas.txt\", \"w\", encoding=\"utf-8\")` e grava uma frase. O que acontece se o arquivo já tinha outro conteúdo?",
    "options": [
      "A frase é acrescentada ao final, sem alterar o conteúdo existente.",
      "O conteúdo anterior é substituído pelo texto gravado.",
      "O arquivo é aberto apenas para leitura, então nada é gravado.",
      "O arquivo é fechado antes de a frase ser gravada."
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Isso mesmo. O modo `\"w\"` grava no arquivo substituindo o conteúdo que já existia.",
    "feedbackWrong": "A resposta correta é: o conteúdo anterior é substituído pelo texto gravado. A aula destaca que o modo `\"w\"` é de escrita e substitui o conteúdo existente."
  },
  {
    "cardNumber": 12,
    "exerciseSteps": [
      "Na mesma pasta, crie `calculos.py` com esta função:\n```python\ndef dobro(numero):\n    return numero * 2\n```",
      "Crie `principal.py` e escreva `from calculos import dobro`.",
      "Em `principal.py`, acrescente este ponto de entrada:\n```python\nif __name__ == \"__main__\":\n    print(dobro(4))\n```",
      "Execute `python principal.py` e depois, na mesma pasta, `python -c \"import principal\"`; observe que somente a execução direta mostra `8`."
    ],
    "expectedResult": "Ao executar `principal.py`, aparece `8`; ao importar `principal`, o bloco protegido não é executado automaticamente.",
    "question": "O arquivo `principal.py` contém `import calculos` e `if __name__ == \"__main__\": print(calculos.dobro(4))`. O que acontece quando outro arquivo importa `principal`?",
    "options": [
      "O bloco protegido não executa, porque `__name__` recebe o nome do módulo importado.",
      "O bloco protegido executa e imprime `8`, porque todo código de `principal.py` roda ao ser importado.",
      "Python executa automaticamente `calculos.py` como programa principal e imprime `8`.",
      "A importação falha, porque `__name__` só existe quando o arquivo é executado diretamente."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. Ao importar `principal`, `__name__` recebe o nome do módulo, não `\"__main__\"`, então o bloco protegido não roda.",
    "feedbackWrong": "A opção correta é: o bloco protegido não executa, porque ao importar `principal`, `__name__` recebe o nome do módulo. O teste com `\"__main__\"` só é verdadeiro quando o arquivo é iniciado diretamente."
  },
  {
    "cardNumber": 13,
    "exerciseSteps": [
      "Crie uma classe com método e atributo de instância; copie a indentação com cuidado:\n```python\nclass Livro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def descrever(self):\n        return f\"Livro: {self.titulo}\"\n```",
      "Crie dois objetos e chame o método em cada objeto: `livro_a = Livro(\"A\")` e `livro_b = Livro(\"B\")`.",
      "Mostre `print(livro_a.descrever())` e `print(livro_b.descrever())`; não chame `descrever()` sem indicar um objeto."
    ],
    "expectedResult": "A saída deve ser Livro: A e Livro: B, cada objeto mostrando o título que recebeu ao ser criado.",
    "question": "Ao criar dois objetos Livro com títulos diferentes e chamar descrever() em cada um, por que cada chamada pode mostrar um título diferente?",
    "options": [
      "Porque self.titulo guarda o título no objeto específico, e cada objeto pode ter seu próprio valor.",
      "Porque a classe Livro troca automaticamente o título sempre que descrever() é chamado.",
      "Porque __init__ é executado novamente toda vez que descrever() é chamado.",
      "Porque todos os objetos da mesma classe precisam compartilhar o mesmo título."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. `self.titulo` guarda o título em cada objeto, e `livro_a.descrever()` ou `livro_b.descrever()` chama o método no objeto correspondente.",
    "feedbackWrong": "Isso mesmo. `self.titulo` guarda o título em cada objeto, e `livro_a.descrever()` ou `livro_b.descrever()` chama o método no objeto correspondente."
  },
  {
    "cardNumber": 14,
    "exerciseSteps": [
      "Crie `cores = [\"azul\", \"verde\"]` e obtenha o iterador com `it = iter(cores)`.",
      "Chame `next(it)` duas vezes, mostrando cada resultado; cada chamada avança para o próximo item.",
      "Crie e percorra este gerador; `yield` fornece um valor por vez:\n```python\ndef contar():\n    yield 1\n    yield 2\n\nfor valor in contar():\n    print(valor)\n```"
    ],
    "expectedResult": "As chamadas a next() exibem `azul` e depois `verde`; o laço do gerador exibe `1` e `2`, um por linha.",
    "question": "Uma função geradora chega a `yield 1`. O que acontece quando seu iterador é avançado novamente?",
    "options": [
      "A função continua a partir do ponto após yield e pode produzir o próximo valor.",
      "A função recomeça automaticamente desde a primeira linha.",
      "A função executa todo o restante de uma vez e guarda todos os valores antes de retornar.",
      "A função termina definitivamente no primeiro yield e não pode produzir outros valores."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. yield produz um valor e suspende a função; ao avançar o iterador novamente, a execução continua de onde parou.",
    "feedbackWrong": "A opção correta é: a função continua a partir do ponto após yield e pode produzir o próximo valor. yield suspende a execução, que prossegue quando o iterador é avançado novamente."
  },
  {
    "cardNumber": 15,
    "exerciseSteps": [
      "Primeiro, escreva e execute este decorador simples para ver o código antes e depois da função:\n```python\ndef antes_e_depois(funcao):\n    def executar():\n        print(\"Antes\")\n        funcao()\n        print(\"Depois\")\n    return executar\n\n@antes_e_depois\ndef saudacao():\n    print(\"Olá\")\n\nsaudacao()\n```",
      "Confira a ordem `Antes`, `Olá`, `Depois`; `@antes_e_depois` envolve a chamada da função.",
      "Agora crie este gerenciador de contexto. A assinatura de `__exit__` recebe `self` e os três dados de exceção; retornar `False` não suprime uma exceção:\n```python\nclass Aviso:\n    def __enter__(self):\n        print(\"Entrando no bloco\")\n\n    def __exit__(self, tipo_erro, valor_erro, traceback):\n        print(\"Saindo do bloco\")\n        return False\n\nwith Aviso():\n    print(\"Dentro do bloco\")\n```",
      "Execute e confira a ordem `Entrando no bloco`, `Dentro do bloco`, `Saindo do bloco`."
    ],
    "expectedResult": "A saída deve mostrar, nesta ordem: `Entrando no bloco`, `Dentro do bloco` e `Saindo do bloco`.",
    "question": "Ao executar `with objeto as recurso:`, qual é o papel de `__enter__` e `__exit__`?",
    "options": [
      "`__enter__` prepara o recurso ao entrar no bloco, e `__exit__` faz a limpeza ao sair.",
      "`__enter__` executa o bloco inteiro, e `__exit__` repete o bloco ao final.",
      "`__enter__` mede o tempo do bloco, e `__exit__` devolve o resultado de uma função.",
      "`__enter__` cria o objeto, e `__exit__` inicia automaticamente outro bloco `with`."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto: `__enter__` é chamado ao entrar no bloco `with`; `__exit__` é chamado ao sair e pode cuidar da limpeza do recurso.",
    "feedbackWrong": "Correto: `__enter__` é chamado ao entrar no bloco `with`; `__exit__` é chamado ao sair e pode cuidar da limpeza do recurso."
  },
  {
    "cardNumber": 16,
    "exerciseSteps": [
      "Escreva a função anotada e execute-a:\n```python\ndef dobro(valor: int) -> int:\n    return valor * 2\n```",
      "Crie `nomes: list[str] = [\"Lia\", \"Rui\"]` e `pontos: dict[str, int] = {\"Lia\": 10}`.",
      "Mostre `dobro(3)`, `nomes` e `pontos` com `print()`; as anotações indicam os tipos esperados, mas não validam automaticamente cada valor durante a execução."
    ],
    "expectedResult": "A função devolve `6`, e as coleções contêm os valores informados; as anotações deixam explícitos os tipos esperados para leitores e verificadores, sem impor validação automática em tempo de execução.",
    "question": "Um programa precisa guardar nomes de pessoas como chaves e suas pontuações inteiras como valores. Qual anotação representa essa estrutura?",
    "options": [
      "`list[str]`",
      "`dict[str, int]`",
      "`dict[int, str]`",
      "`list[int]`"
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Correto. `dict[str, int]` indica um dicionário com chaves de texto e valores inteiros, como nomes e pontuações.",
    "feedbackWrong": "A opção correta é `dict[str, int]`: ela representa um dicionário com chaves de texto e valores inteiros. As outras opções descrevem listas ou invertem os tipos de chave e valor."
  },
  {
    "cardNumber": 17,
    "exerciseSteps": [
      "Crie `pratica_testes.py` com a função e as verificações completas:\n```python\ndef somar(a, b):\n    return a + b\n\nassert somar(2, 3) == 5\nassert somar(-1, 4) == 3\nprint(\"Verificações passaram\")\n```",
      "Execute `python pratica_testes.py`; se uma expectativa estiver errada, o Python indica a linha do `assert` que falhou.",
      "Troque temporariamente um resultado esperado, execute novamente e observe a falha; depois restaure o valor correto."
    ],
    "expectedResult": "As duas verificações passam: somar(2, 3) resulta em 5 e somar(-1, 4) resulta em 3.",
    "question": "Em um teste, o que esta verificação está conferindo? `assert somar(2, 3) == 5`",
    "options": [
      "Que a função somar, com entradas 2 e 3, devolve 5; se não devolver, a verificação falha.",
      "Que a função somar aceita qualquer entrada, inclusive operações inválidas.",
      "Que todos os caminhos da função foram testados e estão corretos.",
      "Que o Python vai corrigir automaticamente o resultado para 5 se a função devolver outro valor."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo: o assert compara o resultado de somar(2, 3) com 5 e falha se a condição não for verdadeira.",
    "feedbackWrong": "A opção correta é a primeira: o assert verifica se somar(2, 3) resulta em 5 e sinaliza falha se isso não ocorrer. Ele não garante a cobertura de todos os casos nem altera o resultado da função."
  },
  {
    "cardNumber": 18,
    "exerciseSteps": [
      "Crie `exemplo.py` com este código curto, que calcula uma área e contém um import não usado:\n```python\nimport json, math\ndef area(raio):return math.pi*raio**2\nprint(area(2))\n```",
      "Formate o arquivo com `python -m black exemplo.py` e abra-o para comparar a organização antes e depois.",
      "Execute `python -m ruff check exemplo.py`; observe o aviso sobre `json`, remova esse import não usado e execute a verificação novamente.",
      "Execute `python exemplo.py`; a formatação e a remoção do import não devem alterar o cálculo."
    ],
    "expectedResult": "O arquivo fica formatado de modo consistente, com a expressão em uma linha indentada; a função continua calculando a área, mas sua intenção fica mais fácil de acompanhar.",
    "question": "Ao revisar um arquivo, você encontra um import que não é usado. Qual ferramenta desta etapa pode apontar esse problema?",
    "options": [
      "Black, que padroniza a formatação do código.",
      "Ruff, que analisa o código e aponta problemas comuns, como imports sem uso.",
      "isort, que organiza os imports.",
      "Python, que executa o programa e remove automaticamente o import não usado."
    ],
    "correctIndex": 1,
    "feedbackCorrect": "Isso mesmo. O Ruff analisa o código e pode apontar imports sem uso; o Black cuida da formatação e o isort organiza os imports.",
    "feedbackWrong": "A opção correta é Ruff. Ele pode apontar imports sem uso; o Black formata o código e o isort organiza os imports."
  },
  {
    "cardNumber": 19,
    "exerciseSteps": [
      "Crie `debug_pratica.py` com cada instrução em uma linha:\n```python\nvalor = 2\nbreakpoint()\nvalor += 3\nprint(valor)\n```",
      "Execute `python debug_pratica.py`. Quando o depurador parar, digite `p valor` para ver o valor atual.",
      "Digite `n` para avançar uma linha e `c` para continuar até o fim; o programa deve então imprimir `5`. Se quiser encerrar uma pausa antes de continuar, `q` sai do depurador."
    ],
    "expectedResult": "Na pausa, p valor mostra 2; após avançar e continuar, o programa imprime 5. Isso confirma que você observou o valor antes e depois da alteração.",
    "question": "A execução parou em breakpoint() e você quer descobrir qual é o valor atual de total sem avançar o programa. O que deve digitar?",
    "options": [
      "n total",
      "c total",
      "p total",
      "q total"
    ],
    "correctIndex": 2,
    "feedbackCorrect": "Correto. p seguido do nome da variável mostra seu valor durante a pausa, sem avançar a execução.",
    "feedbackWrong": "A opção correta é p total: p seguido do nome da variável mostra o valor dela durante a pausa. n avança uma linha, c continua a execução e q sai do depurador."
  },
  {
    "cardNumber": 20,
    "exerciseSteps": [
      "Crie `pratica_sqlite.py` na pasta do exercício com esta primeira parte:\n```python\nimport sqlite3\n\nconexao = sqlite3.connect(\"teste.db\")\ncursor = conexao.cursor()\ncursor.execute(\"CREATE TABLE IF NOT EXISTS notas (texto TEXT)\")\n```",
      "Depois da criação da tabela, acrescente a inserção usando parâmetro, confirme e consulte:\n```python\ncursor.execute(\"INSERT INTO notas (texto) VALUES (?)\", (\"Estudar SQLite\",))\nconexao.commit()\ncursor.execute(\"SELECT texto FROM notas\")\nprint(cursor.fetchall())\nconexao.close()\n```",
      "Execute `python pratica_sqlite.py`. Na primeira execução, confira a linha salva. Cada execução acrescenta outra linha ao banco de teste; use um arquivo novo se quiser recomeçar com a tabela vazia."
    ],
    "expectedResult": "Ao executar o programa, deve aparecer uma lista contendo `('Estudar SQLite',)`. Execute novamente e observe que a nova inserção também fica salva no arquivo `teste.db`.",
    "question": "Depois de inserir um registro com `cursor.execute()`, qual ação confirma a alteração para que ela seja salva no banco?",
    "options": [
      "Chamar `conexao.commit()` antes de fechar a conexão.",
      "Chamar `cursor.fetchall()` para gravar o registro.",
      "Criar outro cursor com `conexao.cursor()`.",
      "Fechar a conexão com `conexao.close()` antes de confirmar a alteração."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. `conexao.commit()` confirma alterações pendentes no banco; `fetchall()` só lê resultados.",
    "feedbackWrong": "Isso mesmo. `conexao.commit()` confirma alterações pendentes no banco; `fetchall()` só lê resultados."
  },
  {
    "cardNumber": 21,
    "exerciseSteps": [
      "No ambiente em que `requests` foi preparado, crie um arquivo com este exemplo da aula:\n```python\nimport requests\n\nresposta = requests.get(\"https://api.github.com\", timeout=10)\nprint(resposta.status_code)\nif resposta.ok:\n    dados = resposta.json()\n    print(dados[\"current_user_url\"])\nelse:\n    print(\"A consulta não foi bem-sucedida\")\n```",
      "Execute com conexão à internet e observe o status. O `timeout` limita a espera; se a API estiver indisponível ou responder com erro, o `else` evita tratar a consulta como sucesso."
    ],
    "expectedResult": "Quando a consulta tiver sucesso, aparece o status e o valor de `current_user_url`; se não tiver, aparece a mensagem do bloco `else`, sem tentar ler os dados como se a consulta tivesse dado certo.",
    "question": "Após fazer uma requisição GET, qual é a forma ensinada de evitar usar dados de uma resposta que não foi bem-sucedida?",
    "options": [
      "Verificar `resposta.ok` antes de chamar `resposta.json()` e usar os dados.",
      "Chamar `resposta.json()` primeiro e considerar qualquer resposta um sucesso.",
      "Usar `requests.post()` para transformar automaticamente a resposta em JSON.",
      "Imprimir apenas a URL novamente, pois isso confirma que a consulta deu certo."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. Verificar `resposta.ok` permite usar o JSON apenas quando a consulta foi bem-sucedida e tratar o caso contrário separadamente.",
    "feedbackWrong": "A opção correta é verificar `resposta.ok` antes de ler e usar o JSON. Assim, a resposta malsucedida pode ser tratada sem assumir que os dados estão disponíveis."
  },
  {
    "cardNumber": 22,
    "exerciseSteps": [
      "Importe o módulo padrão com `import json`.",
      "Crie `dados = {\"nome\": \"Lia\", \"idade\": 20}` e transforme-o em texto com `texto = json.dumps(dados)`.",
      "Recupere o valor Python com `volta = json.loads(texto)`.",
      "Mostre `texto` e depois `volta[\"nome\"]`; observe a diferença entre a string JSON e o dicionário recuperado."
    ],
    "expectedResult": "A primeira saída é texto JSON com nome e idade; a segunda é `Lia`, mostrando que `dumps` converte para texto e `loads` faz o caminho inverso.",
    "question": "Você recebeu a string JSON `'{\"nome\": \"Lia\"}'` e quer obter em Python o valor correspondente para acessar `dados[\"nome\"]`. Qual opção faz isso?",
    "options": [
      "`dados = json.loads('{\"nome\": \"Lia\"}')`",
      "`dados = json.dumps('{\"nome\": \"Lia\"}')`",
      "`dados = json.loads({\"nome\": \"Lia\"})`",
      "`dados = json.dumps({\"nome\": \"Lia\"})`"
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto: `json.loads` interpreta uma string JSON e devolve o valor Python, que neste caso é um dicionário acessível por `dados[\"nome\"]`.",
    "feedbackWrong": "A opção correta é `dados = json.loads('{\"nome\": \"Lia\"}')`: `loads` recebe o texto JSON e o converte em um valor Python. `dumps` faz o sentido inverso, e aqui a entrada já é uma string JSON."
  },
  {
    "cardNumber": 23,
    "exerciseSteps": [
      "No ambiente com `requests` e `beautifulsoup4` instalados, crie um arquivo com este exemplo completo; ele consulta uma página pública de demonstração:\n```python\nimport requests\nfrom bs4 import BeautifulSoup\n\nurl = \"https://example.com/\"\nresposta = requests.get(url, timeout=10)\nresposta.raise_for_status()\nsopa = BeautifulSoup(resposta.text, \"html.parser\")\nfor titulo in sopa.find_all(\"h1\"):\n    print(titulo.get_text(strip=True))\n```",
      "Execute com conexão à internet. `raise_for_status()` interrompe o fluxo se a resposta HTTP indicar erro; caso a página não contenha `<h1>`, o laço não imprime títulos."
    ],
    "expectedResult": "A execução imprime o texto do título `<h1>` encontrado; se não houver nenhum, não imprime títulos. `raise_for_status()` sinaliza uma resposta HTTP com erro antes da extração.",
    "question": "Depois que `requests.get(url, timeout=10)` retorna a página, qual é a função de `BeautifulSoup(resposta.text, \"html.parser\")` no exemplo da aula?",
    "options": [
      "Interpretar o HTML recebido para que seja possível localizar elementos como `<h1>`.",
      "Enviar outra solicitação à página para confirmar que ela permite scraping.",
      "Salvar automaticamente todos os títulos encontrados em um arquivo.",
      "Repetir a solicitação até que a página responda sem erros HTTP."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. BeautifulSoup interpreta o HTML recebido, permitindo localizar elementos como `<h1>` e extrair seu texto.",
    "feedbackWrong": "A opção correta é a primeira: BeautifulSoup interpreta o HTML recebido para que o código possa localizar elementos como `<h1>`. A solicitação é feita por `requests.get()`, e o exemplo não salva arquivos nem repete acessos."
  },
  {
    "cardNumber": 24,
    "exerciseSteps": [
      "Crie você mesmo `vendas.csv` na pasta do exercício, salvo como texto UTF-8, com este conteúdo:\n```text\nproduto,valor\ncafe,12\ncha,8\n```",
      "Na mesma pasta, crie `analisar.py` e leia o CSV:\n```python\nimport pandas as pd\n\ndados = pd.read_csv(\"vendas.csv\")\nprint(dados.head())\nprint(dados[\"valor\"].mean())\n```",
      "Execute `python analisar.py`. Confira as duas linhas carregadas e a média da coluna `valor`; não presuma que um arquivo de exemplo já veio com o curso."
    ],
    "expectedResult": "Você verá uma amostra da tabela e poderá confirmar que foi carregada, identificar suas colunas e notar possíveis valores ausentes.",
    "question": "Depois de carregar um CSV em `dados` com `pd.read_csv(\"vendas.csv\")`, qual comando mostra algumas linhas para conferir a leitura?",
    "options": [
      "`print(dados.head())`",
      "`print(dados.groupby())`",
      "`print(dados.dropna())`",
      "`print(dados.read_csv())`"
    ],
    "correctIndex": 0,
    "feedbackCorrect": "A resposta é `print(dados.head())`: `head()` mostra algumas linhas do DataFrame para conferir como o CSV foi carregado.",
    "feedbackWrong": "A resposta é `print(dados.head())`: `head()` mostra algumas linhas do DataFrame para conferir como o CSV foi carregado."
  },
  {
    "cardNumber": 25,
    "exerciseSteps": [
      "Crie uma pasta vazia para o exercício, abra o terminal nela e execute `git init`.",
      "Crie nessa pasta um arquivo `README.md` com uma frase e execute `git status` para ver o arquivo novo.",
      "Prepare apenas esse arquivo com `git add README.md` e execute `git status` novamente para conferir que está pronto para o próximo registro.",
      "Registre a versão com `git commit -m \"Adiciona README inicial\"`. Se o primeiro commit pedir identidade, configure somente neste repositório com `git config user.name \"Seu nome\"` e `git config user.email \"voce@exemplo.com\"`, substituindo pelos seus dados. Esta prática é local; não execute `git push`."
    ],
    "expectedResult": "O arquivo aparece como modificado antes de ser preparado e como pronto para registro depois de `git add`; o `git commit` salva a mudança no histórico local.",
    "question": "Você editou um arquivo do projeto e quer conferir quais mudanças estão prontas para entrar no próximo registro. Qual comando deve executar?",
    "options": [
      "`git status`",
      "`git add arquivo.py`",
      "`git commit -m \"Minha alteração\"`",
      "`git push`"
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. `git status` mostra quais arquivos estão novos, modificados ou preparados para o próximo registro.",
    "feedbackWrong": "A opção correta é `git status`: ela mostra o estado dos arquivos. `git add` prepara um arquivo, `git commit` registra uma versão local e `git push` envia o repositório ao serviço online."
  },
  {
    "cardNumber": 26,
    "exerciseSteps": [
      "Use um terminal Linux/macOS/WSL para este exemplo e digite `pwd` para conferir a pasta atual.",
      "Digite `mkdir projeto_python` para criar uma pasta nesse local.",
      "Digite `cd projeto_python` e depois `pwd` para conferir que entrou nela.",
      "Digite `ls` para listar o conteúdo; se a pasta for nova, não haverá arquivos. A pergunta abaixo especifica Linux/macOS porque `cp` é o comando usado nesses sistemas."
    ],
    "expectedResult": "O segundo `pwd` mostra um caminho terminado em `projeto_python`, e `ls` não lista arquivos dentro da pasta recém-criada.",
    "question": "Em um terminal Linux/macOS, você quer criar uma segunda cópia de `inicio.py` chamada `copia.py`, mantendo o original. Qual comando atende a esse objetivo?",
    "options": [
      "`mv inicio.py copia.py`",
      "`cp inicio.py copia.py`",
      "`cd inicio.py copia.py`",
      "`mkdir inicio.py copia.py`"
    ],
    "correctIndex": 1,
    "feedbackCorrect": "A resposta é `cp inicio.py copia.py`: em terminais Linux/macOS, `cp` cria uma cópia e mantém o arquivo original.",
    "feedbackWrong": "A resposta é `cp inicio.py copia.py`: em terminais Linux/macOS, `cp` cria uma cópia e mantém o arquivo original."
  },
  {
    "cardNumber": 27,
    "exerciseSteps": [
      "Crie `concorrencia.py` e importe `asyncio`.",
      "Defina e execute estas corrotinas; mantenha a indentação do bloco:\n```python\nasync def processar(nome):\n    print(\"Iniciando\", nome)\n    await asyncio.sleep(1)\n    print(\"Concluída\", nome)\n\nasync def principal():\n    await asyncio.gather(processar(\"A\"), processar(\"B\"))\n```",
      "No final do arquivo, acrescente `asyncio.run(principal())` e execute `python concorrencia.py`.",
      "Observe que as duas tarefas iniciam antes de terminarem; não faça o programa depender de uma ordem específica entre as mensagens de conclusão."
    ],
    "expectedResult": "As duas tarefas começam antes de as duas serem concluídas; durante a espera de uma, a outra pode avançar. Isso mostra sobreposição no tempo, não necessariamente execução literal no mesmo instante.",
    "question": "No exemplo com duas chamadas a processar dentro de asyncio.gather, o que await asyncio.sleep(1) permite que aconteça?",
    "options": [
      "A tarefa espera sem bloquear a coordenação das outras tarefas, que podem avançar.",
      "A tarefa inicia um processo separado para usar outro núcleo do computador.",
      "As duas tarefas executam necessariamente suas instruções no mesmo instante.",
      "A função processar deixa de ser assíncrona e passa a rodar em uma thread própria."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. A espera assíncrona cede o controle, permitindo que outra tarefa avance enquanto essa aguarda.",
    "feedbackWrong": "A opção correta é: a tarefa espera sem bloquear a coordenação das outras tarefas, que podem avançar. No exemplo, await marca uma espera em que o controle pode ser cedido; não garante execução simultânea literal nem cria, por si só, um processo ou uma thread separada."
  },
  {
    "cardNumber": 28,
    "exerciseSteps": [
      "Crie o exemplo com os módulos `hashlib`, `secrets` e `hmac`; use uma senha de teste, nunca uma senha real:\n```python\nimport hashlib\nimport hmac\nimport secrets\n\nsenha = \"exemplo\".encode(\"utf-8\")\nsalt = secrets.token_bytes(16)\nhash_guardado = hashlib.pbkdf2_hmac(\"sha256\", senha, salt, 200_000)\n```",
      "Simule uma nova digitação: derive `hash_tentativa` com `hashlib.pbkdf2_hmac(\"sha256\", \"exemplo\".encode(\"utf-8\"), salt, 200_000)` usando o mesmo `salt` guardado.",
      "Mostre o resultado da verificação com `print(hmac.compare_digest(hash_guardado, hash_tentativa))`. Repita com outra senha: o resultado deve ser `False`. Guarde o salt junto do hash para permitir verificações posteriores."
    ],
    "expectedResult": "Com a mesma senha e o mesmo salt, os resultados são iguais; com salts diferentes, são diferentes. O salt deve ser guardado junto ao hash para permitir a verificação posterior.",
    "question": "Você já guardou o hash de uma senha e o salt correspondente. O que deve fazer para verificar uma senha digitada depois?",
    "options": [
      "Derivar a senha digitada com o salt guardado e comparar o resultado com o hash armazenado usando `hmac.compare_digest`.",
      "Recuperar o texto original da senha a partir do hash armazenado.",
      "Gerar um novo salt e comparar diretamente esse salt com o hash armazenado.",
      "Comparar a senha digitada em texto puro com o hash armazenado usando `hmac.compare_digest`."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. Derive a senha digitada com o salt que foi guardado e compare o resultado ao hash armazenado usando `hmac.compare_digest`.",
    "feedbackWrong": "Correto. Derive a senha digitada com o salt que foi guardado e compare o resultado ao hash armazenado usando `hmac.compare_digest`."
  },
  {
    "cardNumber": 29,
    "exerciseSteps": [
      "Considere um projeto de exemplo com `app.py` que importa a biblioteca externa `requests`.",
      "Crie `requirements.txt` com `requests==2.32.3`, uma dependência por linha.",
      "Crie `README.md` e escreva os passos: instalar Python compatível, executar `python -m pip install -r requirements.txt` e iniciar com `python app.py`.",
      "Confira se outra pessoa consegue identificar qual dependência instalar e como iniciar o programa; a prática documenta o ambiente, não faz o deploy online."
    ],
    "expectedResult": "O `requirements.txt` lista `requests==2.32.3` e o README explica como preparar o ambiente e iniciar o app.",
    "question": "Uma colega vai executar `app.py` em outro computador. O programa usa `requests`, que não vem com o Python. Qual instrução instala a dependência registrada em `requirements.txt`?",
    "options": [
      "python -m pip install -r requirements.txt",
      "python app.py requirements.txt",
      "pip freeze > app.py",
      "docker run requirements.txt"
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Correto. `python -m pip install -r requirements.txt` instala no ambiente Python as bibliotecas listadas no arquivo.",
    "feedbackWrong": "A opção correta é `python -m pip install -r requirements.txt`: ela instala as dependências registradas para que o programa possa rodar no outro ambiente."
  },
  {
    "cardNumber": 30,
    "exerciseSteps": [
      "Na pasta do exercício, crie uma pasta `arquivos` com dois arquivos de texto e uma subpasta vazia chamada `subpasta`.",
      "No arquivo Python, escreva e execute o exemplo completo:\n```python\nfrom pathlib import Path\n\npasta = Path(\"arquivos\")\nfor item in pasta.iterdir():\n    if item.is_file():\n        print(item.name)\n```",
      "Percorra `pasta.iterdir()`; dentro do laço, teste `if item.is_file():` e imprima `item.name`.",
      "Execute o script a partir da pasta que contém `arquivos`. Devem aparecer os nomes dos arquivos diretamente nessa pasta, mas não `subpasta`; nada será movido ou renomeado."
    ],
    "expectedResult": "A listagem mostra somente os arquivos encontrados diretamente em `arquivos`; a subpasta é ignorada e nenhum item é alterado.",
    "question": "No trecho que percorre `pasta.iterdir()`, por que testar `item.is_file()` antes de imprimir o nome?",
    "options": [
      "Para listar arquivos, sem tratar subpastas como se fossem arquivos.",
      "Para mover automaticamente cada arquivo para outra pasta.",
      "Para executar um programa externo para cada item encontrado.",
      "Para renomear todos os arquivos com o nome da pasta."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo. `is_file()` permite imprimir apenas os itens que são arquivos, deixando subpastas de fora.",
    "feedbackWrong": "A opção correta é “Para listar arquivos, sem tratar subpastas como se fossem arquivos.” `is_file()` verifica se o item é um arquivo; não move, executa nem renomeia itens."
  },
  {
    "cardNumber": 31,
    "exerciseSteps": [
      "Na mesma pasta, crie `valores.py` com a função:\n```python\ndef dobro(numero):\n    return numero * 2\n```",
      "Crie `teste_valores.py` e importe a função com `from valores import dobro`.",
      "No arquivo de teste, escreva:\n```python\ndef test_dobro():\n    assert dobro(3) == 6\n```",
      "Na pasta que contém os dois arquivos, execute `python -m pytest`. Se o teste falhar, confira a função e o resultado esperado; se o módulo `pytest` não estiver instalado, siga a preparação indicada."
    ],
    "expectedResult": "O teste passa quando `dobro(3)` retorna 6; se você mudar a função para retornar outro valor, `pytest` aponta a falha.",
    "question": "Você escreveu um teste com `assert dobro(3) == 6`. O que significa o teste passar ao executar `pytest`?",
    "options": [
      "Que a expressão `dobro(3) == 6` é verdadeira.",
      "Que o Git registrou uma nova versão dos arquivos.",
      "Que o projeto foi enviado para um repositório remoto.",
      "Que os arquivos `.py` foram reunidos em um único arquivo."
    ],
    "correctIndex": 0,
    "feedbackCorrect": "Isso mesmo: o teste passa quando a chamada `dobro(3)` produz 6, tornando verdadeira a comparação do `assert`.",
    "feedbackWrong": "A correta é a opção 1: o teste passa quando `dobro(3) == 6` é verdadeiro. Git registra mudanças; envio remoto e juntar arquivos não são o que o `pytest` verifica."
  }
];
