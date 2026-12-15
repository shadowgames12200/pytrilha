"""PyTrilha Desktop — curso de Python com execução local.

Execute com: python pytrilha_desktop.py
Requer apenas Python 3.10+ e Tkinter.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, messagebox, simpledialog, ttk

BASE_DIR = Path(__file__).resolve().parent


def _data_dir() -> Path:
    """Retorna uma pasta gravável para o progresso, inclusive em instalações Windows."""
    if sys.platform == "win32":
        base = Path(os.environ.get("LOCALAPPDATA") or Path.home())
    elif sys.platform == "darwin":
        base = Path.home() / "Library" / "Application Support"
    else:
        base = Path(os.environ.get("XDG_DATA_HOME") or (Path.home() / ".local" / "share"))
    return base / "PyTrilha"


DATA_DIR = _data_dir()
PROGRESS_FILE = DATA_DIR / "progresso.json"

LESSONS = [
    {
        "title": "Seu primeiro programa",
        "topic": "print()",
        "explanation": "Em lógica, você aprendeu que um programa segue instruções. Em Python, print() é uma instrução que mostra uma mensagem na tela. Os parênteses dizem qual mensagem deve ser mostrada.",
        "example": 'print("Olá, mundo!")',
        "exercise": 'Escreva um programa que mostre a mensagem: Python começa com pequenos passos.',
        "starter": '# escreva sua resposta abaixo\n',
        "hints": ["Você precisa usar a função print().", "A mensagem deve ficar entre aspas.", 'Tente: print("Python começa com pequenos passos.")'],
        "check": lambda code: ("print(" in code and "Python começa" in code, "Use print() para mostrar exatamente a mensagem pedida."),
    },
    {
        "title": "Variáveis",
        "topic": "guardar dados",
        "explanation": "Na lógica, uma variável é um lugar com nome para guardar uma informação. Em Python, usamos o sinal = para fazer uma atribuição. Leia pontos = 10 como: guarde o valor 10 no nome pontos.",
        "example": 'pontos = 10\nprint(pontos)',
        "exercise": "Crie uma variável chamada nome, guarde seu nome nela e depois mostre o valor com print().",
        "starter": '# crie a variável nome\n',
        "hints": ["O nome da variável deve ser nome.", "Textos ficam entre aspas.", 'Depois, use print(nome).'],
        "check": lambda code: ("nome" in code and "=" in code and "print" in code, "Crie nome = \"seu nome\" e depois mostre com print(nome)."),
    },
    {
        "title": "Condições",
        "topic": "if e else",
        "explanation": "Na lógica, uma condição é uma pergunta com caminhos diferentes. Em Python, if testa o caminho principal. A indentação mostra quais linhas pertencem a esse caminho.",
        "example": 'idade = 18\nif idade >= 18:\n    print("Pode entrar")',
        "exercise": "Use if para mostrar maior de idade quando idade for maior ou igual a 18.",
        "starter": 'idade = 18\n\n# escreva sua condição\n',
        "hints": ["A condição começa com if.", "Compare idade com 18 usando >=.", "A instrução dentro do if precisa ficar recuada."],
        "check": lambda code: ("if" in code and "idade" in code and ">=" in code and "print" in code, "Use if idade >= 18: e coloque print() dentro do bloco recuado."),
    },
    {
        "title": "Repetições",
        "topic": "for e range()",
        "explanation": "Na lógica, repetição significa executar o mesmo padrão mais de uma vez. Em Python, for percorre uma sequência. range(3) cria três passagens para o bloco recuado.",
        "example": 'for numero in range(3):\n    print(numero)',
        "exercise": 'Use for e range(3) para mostrar a palavra "oi" três vezes.',
        "starter": '# escreva seu loop aqui\n',
        "hints": ["Comece com for.", "Use range(3).", 'Dentro do bloco, escreva print("oi").'],
        "check": lambda code: ("for" in code and "range(3)" in code and "print" in code, "Use for ... in range(3): e coloque print(\"oi\") dentro do bloco."),
    },
    {
        "title": "Funções",
        "topic": "def e return",
        "explanation": "Na lógica, uma função é um conjunto de passos com nome. Em Python, def cria essa ferramenta. O corpo fica recuado. Depois, escrever o nome com parênteses chama a função.",
        "example": 'def saudar():\n    print("Olá!")\n\nsaudar()',
        "exercise": 'Crie uma função chamada saudar que mostre "Olá!" e depois chame essa função.',
        "starter": '# defina a função\n',
        "hints": ["Comece com def saudar():.", "A linha print fica recuada dentro da função.", "Depois da definição, escreva saudar()."],
        "check": lambda code: ("def saudar" in code and "print" in code and "saudar()" in code.replace("def saudar():", ""), "Defina saudar(), coloque print() dentro dela e chame saudar() no final."),
    },
]


LESSONS.extend([
    {
        "title": "Tipos de dados",
        "topic": "str, int, float e bool",
        "explanation": "Nem todo valor é do mesmo tipo. Texto é str, número inteiro é int, número com casas decimais é float e verdadeiro ou falso é bool. O tipo importa porque define quais operações fazem sentido.",
        "example": 'nome = "Ana"\nidade = 20\naltura = 1.70\naprovado = True\nprint(type(idade))',
        "exercise": "Crie idade = 20 e mostre o tipo de idade usando type().",
        "starter": '# crie a variável idade\n',
        "hints": ["Crie idade com um número, não com aspas.", "Use type(idade) dentro de print().", "O código pode ser: idade = 20 e print(type(idade))."],
        "check": lambda code: ("idade" in code and "20" in code and "type" in code, "Crie idade = 20 e use print(type(idade))."),
    },
    {
        "title": "Entrada e conversão",
        "topic": "input() e int()",
        "explanation": "input() recebe texto digitado pela pessoa. Mesmo quando ela digita 20, o Python recebe inicialmente a string \"20\". Use int() quando precisar transformar esse texto em número inteiro.",
        "example": 'idade = int(input("Idade: "))\nprint(idade + 1)',
        "exercise": "Leia dois números com input(), transforme-os em int e mostre a soma.",
        "starter": '# leia os dois números\n',
        "hints": ["Você precisará de duas chamadas input().", "Envolva cada input() com int().", "Guarde os valores e use print(primeiro + segundo)."],
        "check": lambda code: (code.count("input") >= 2 and "int" in code and "print" in code, "Use dois input(), converta com int() e mostre a soma com print()."),
    },
    {
        "title": "Listas",
        "topic": "coleções de valores",
        "explanation": "Uma lista guarda vários valores em uma única variável. Os índices começam em zero: o primeiro item está na posição 0. append() adiciona um item ao final.",
        "example": 'frutas = ["maçã", "banana"]\nfrutas.append("laranja")\nprint(frutas[0])',
        "exercise": "Crie uma lista chamada frutas com dois itens e adicione uma terceira fruta usando append().",
        "starter": 'frutas = []\n# adicione três frutas\n',
        "hints": ["A lista começa e termina com colchetes.", "Use frutas.append(\"...\") para adicionar.", "Use append() pelo menos uma vez e mantenha o nome frutas."],
        "check": lambda code: ("frutas" in code and "[" in code and "append" in code, "Crie a lista frutas e use frutas.append() para adicionar um item."),
    },
    {
        "title": "Dicionários",
        "topic": "chaves e valores",
        "explanation": "Um dicionário guarda informações com uma chave descritiva. Em vez de lembrar que a posição 0 é o nome, usamos pessoa[\"nome\"]. Isso deixa o código mais claro.",
        "example": 'pessoa = {"nome": "Ana", "idade": 20}\nprint(pessoa["nome"])',
        "exercise": "Crie um dicionário pessoa com as chaves nome e idade e mostre o nome.",
        "starter": 'pessoa = {}\n# adicione nome e idade\n',
        "hints": ["Use chaves para criar o dicionário.", "As chaves ficam entre aspas.", "Acesse o nome com pessoa[\"nome\"]."],
        "check": lambda code: ("pessoa" in code and "nome" in code and "idade" in code and "{" in code, "Crie pessoa com as chaves nome e idade e mostre pessoa[\"nome\"]."),
    },
    {
        "title": "Entender erros",
        "topic": "depuração",
        "explanation": "Errar faz parte de programar. Depurar é ler o erro, localizar a linha, entender a causa e testar uma correção. O nome do erro é uma pista, não uma sentença.",
        "example": 'idade = "20"\n# int transforma texto em número\nprint(int(idade) + 1)',
        "exercise": "Corrija o código para que ele some 1 à idade sem causar TypeError: idade = \"20\"; print(idade + 1).",
        "starter": 'idade = "20"\nprint(idade + 1)\n',
        "hints": ["idade começou como texto.", "Transforme idade em número com int().", "Use print(int(idade) + 1)."],
        "check": lambda code: ("int(idade)" in code or "idade = int" in code, "Converta a string idade para int antes de somar 1."),
    },
    {
        "title": "Projeto: calculadora",
        "topic": "juntar conceitos",
        "explanation": "Projetos juntam pequenas ideias. Aqui você vai ler dois números, escolher uma operação e mostrar o resultado. Antes de codar, quebre o problema em entrada, processamento e saída.",
        "example": 'a = float(input("Primeiro: "))\nb = float(input("Segundo: "))\nprint(a + b)',
        "exercise": "Crie uma calculadora simples que leia dois números e mostre pelo menos a soma e a subtração.",
        "starter": '# leia os números e faça as operações\n',
        "hints": ["Comece com duas entradas convertidas para float.", "Guarde os números em variáveis diferentes.", "Mostre a + b e a - b com print()."],
        "check": lambda code: (code.count("input") >= 2 and ("+" in code or "soma" in code.lower()) and ("-" in code or "subtra" in code.lower()), "Leia dois números e mostre tanto a soma quanto a subtração."),
    },
])


LESSONS.extend([
    {
        "stage": "Fundamentos",
        "title": "Operadores e expressões",
        "topic": "+, -, *, /, //, %, **",
        "explanation": "Operadores transformam valores. A soma, a subtração, a multiplicação e a divisão podem ser combinadas em expressões. // faz divisão inteira, % mostra o resto e ** representa potência.",
        "example": "total = 17\nprint(total // 5)\nprint(total % 5)\nprint(2 ** 3)",
        "exercise": "Crie a variável total = 17 e mostre a divisão inteira por 5, o resto e 2 elevado a 3.",
        "starter": "total = 17\n# mostre os três resultados\n",
        "hints": ["Use // para divisão inteira.", "Use % para o resto.", "Use print(total // 5), print(total % 5) e print(2 ** 3)."],
        "check": lambda code: ("//" in code and "%" in code and "**" in code and "print" in code, "Use //, % e ** em expressões mostradas com print()."),
    },
    {
        "stage": "Fundamentos",
        "title": "Booleanos e operadores lógicos",
        "topic": "True, False, and, or, not",
        "explanation": "Uma condição produz True ou False. and exige que as duas perguntas sejam verdadeiras, or aceita pelo menos uma e not inverte o resultado.",
        "example": "idade = 20\ntem_ingresso = True\nliberado = idade >= 18 and tem_ingresso\nprint(liberado)",
        "exercise": "Crie uma regra que libere a entrada somente quando idade >= 18 e tem_ingresso for True.",
        "starter": "idade = 20\ntem_ingresso = True\n# crie liberado\n",
        "hints": ["A comparação idade >= 18 produz um booleano.", "Use and para exigir as duas regras.", "Guarde a expressão em liberado e mostre o resultado."],
        "check": lambda code: ("and" in code and ">=" in code and "print" in code, "Combine idade >= 18 e tem_ingresso com and e mostre o resultado."),
    },
    {
        "stage": "Fundamentos",
        "title": "Strings e formatação",
        "topic": "texto, índices e f-strings",
        "explanation": "Strings são sequências de caracteres. Você pode consultar índices, usar len() e montar mensagens com f-strings. O texto continua sendo texto até ser convertido para outro tipo.",
        "example": "nome = 'Ana'\nidade = 20\nprint(nome[0])\nprint(f'{nome} tem {idade} anos')",
        "exercise": "Crie nome e idade e mostre uma frase formatada com f-string; também mostre o primeiro caractere do nome.",
        "starter": "nome = 'Ana'\nidade = 20\n# escreva as duas saídas\n",
        "hints": ["O primeiro índice é 0.", "Uma f-string começa com f antes das aspas.", "Use {nome} e {idade} dentro da frase."],
        "check": lambda code: (("f'" in code or 'f"' in code) and "nome[0]" in code and "print" in code, "Use nome[0] e uma f-string para produzir as duas saídas."),
    },
    {
        "stage": "Estruturas de dados",
        "title": "Tuplas e conjuntos",
        "topic": "tuple e set",
        "explanation": "Tuplas agrupam valores que não devem ser alterados, enquanto conjuntos armazenam itens sem repetição. Escolher a estrutura certa comunica a intenção do programa.",
        "example": "coordenada = (10, 20)\ncores = {'azul', 'azul', 'verde'}\nprint(coordenada[0])\nprint(cores)",
        "exercise": "Crie uma tupla ponto com dois valores e um conjunto de números repetidos; mostre o primeiro valor e o conjunto.",
        "starter": "# crie ponto e numeros\n",
        "hints": ["Tuplas usam parênteses.", "Conjuntos usam chaves.", "Mostre ponto[0] e numeros com print()."],
        "check": lambda code: ("(" in code and "{" in code and "print" in code, "Crie uma tupla, um conjunto e mostre seus valores."),
    },
    {
        "stage": "Estruturas de dados",
        "title": "Compreensões",
        "topic": "list comprehension",
        "explanation": "Uma compreensão de lista cria uma nova lista a partir de uma sequência. Ela é útil quando a transformação é curta e clara, mas não deve esconder um raciocínio complicado.",
        "example": "quadrados = [numero ** 2 for numero in range(5)]\nprint(quadrados)",
        "exercise": "Crie uma lista chamada pares com os números pares de 0 a 10 usando uma compreensão.",
        "starter": "# crie a lista pares\n",
        "hints": ["Comece com colchetes.", "Percorra range(11).", "Use if numero % 2 == 0 para filtrar."],
        "check": lambda code: ("pares" in code and "for" in code and "range" in code and "[" in code, "Use uma compreensão de lista chamada pares com for e range()."),
    },
    {
        "stage": "Erros e arquivos",
        "title": "Exceções e validação",
        "topic": "try e except",
        "explanation": "Exceções informam que uma operação não pôde ser concluída. try envolve a tentativa; except trata um erro esperado sem esconder problemas desconhecidos.",
        "example": "try:\n    idade = int(input('Idade: '))\nexcept ValueError:\n    print('Digite um número inteiro')",
        "exercise": "Escreva um try/except que tente converter texto para inteiro e mostre uma mensagem quando ocorrer ValueError.",
        "starter": "texto = 'abc'\n# escreva try e except\n",
        "hints": ["A tentativa fica dentro de try:.", "Capture ValueError.", "No except, use print() para orientar a pessoa."],
        "check": lambda code: ("try" in code and "except" in code and "ValueError" in code, "Use try, except e ValueError para tratar a conversão."),
    },
    {
        "stage": "Erros e arquivos",
        "title": "Arquivos de texto",
        "topic": "with open",
        "explanation": "Arquivos permitem guardar dados depois que o programa termina. with open() organiza a abertura e o fechamento do arquivo, reduzindo o risco de deixar um recurso aberto.",
        "example": "with open('anotacoes.txt', 'w', encoding='utf-8') as arquivo:\n    arquivo.write('Primeira anotação')\n\nwith open('anotacoes.txt', encoding='utf-8') as arquivo:\n    print(arquivo.read())",
        "exercise": "Crie um arquivo chamado pratica.txt com write e depois leia seu conteúdo com read().",
        "starter": "# escreva e depois leia pratica.txt\n",
        "hints": ["Use with open(..., 'w') para escrever.", "Informe encoding='utf-8'.", "Abra novamente sem 'w' e use read()."],
        "check": lambda code: ("with open" in code and "write" in code and "read" in code, "Use with open(), write() e read() no exercício."),
    },
    {
        "stage": "Erros e arquivos",
        "title": "Dados em JSON",
        "topic": "json.load e json.dump",
        "explanation": "JSON representa dicionários e listas em um formato que pode ser salvo e compartilhado. O módulo json converte entre estruturas Python e texto JSON.",
        "example": "import json\ndados = {'nome': 'Ana', 'idade': 20}\ntexto = json.dumps(dados, ensure_ascii=False)\nprint(texto)",
        "exercise": "Importe json, crie um dicionário dados e mostre sua representação JSON com dumps().",
        "starter": "# crie dados e converta para JSON\n",
        "hints": ["Comece com import json.", "Use um dicionário com pelo menos nome e idade.", "Passe dados para json.dumps()."],
        "check": lambda code: ("import json" in code and "dumps" in code and "dados" in code, "Importe json, crie dados e use json.dumps(dados)."),
    },
    {
        "stage": "Organização",
        "title": "Módulos e imports",
        "topic": "import e biblioteca padrão",
        "explanation": "Módulos organizam código reutilizável. A biblioteca padrão oferece ferramentas prontas, como math para matemática e random para escolhas aleatórias.",
        "example": "import math\nraiz = math.sqrt(25)\nprint(raiz)",
        "exercise": "Importe math e mostre a raiz quadrada de 81 usando math.sqrt().",
        "starter": "# importe math e calcule a raiz\n",
        "hints": ["Use import math.", "A função se chama math.sqrt().", "Passe 81 para a função e mostre o resultado."],
        "check": lambda code: ("import math" in code and "sqrt" in code and "print" in code, "Use import math e print(math.sqrt(81))."),
    },
    {
        "stage": "Organização",
        "title": "Classes e objetos",
        "topic": "class, __init__ e self",
        "explanation": "Uma classe descreve um tipo de objeto. __init__ prepara seus atributos e self representa o próprio objeto durante a execução de um método.",
        "example": "class Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\n\npessoa = Pessoa('Ana')\nprint(pessoa.nome)",
        "exercise": "Crie uma classe Livro com título no __init__, instancie um livro e mostre seu título.",
        "starter": "# crie a classe Livro\n",
        "hints": ["Comece com class Livro:.", "Use __init__(self, titulo).", "Crie livro = Livro('...') e mostre livro.titulo."],
        "check": lambda code: ("class Livro" in code and "__init__" in code and "self" in code and "print" in code, "Crie Livro com __init__, self e mostre o atributo título."),
    },
    {
        "stage": "Qualidade",
        "title": "Testes e refatoração",
        "topic": "assert e funções pequenas",
        "explanation": "Testar significa verificar o comportamento esperado com exemplos. Uma função pequena e clara é mais fácil de testar, corrigir e reutilizar.",
        "example": "def dobro(valor):\n    return valor * 2\n\nassert dobro(4) == 8\nprint('teste passou')",
        "exercise": "Crie uma função soma(a, b) que retorne a soma e use assert para verificar soma(2, 3) == 5.",
        "starter": "# crie soma e teste com assert\n",
        "hints": ["Defina soma com dois parâmetros.", "Use return a + b.", "Escreva assert soma(2, 3) == 5."],
        "check": lambda code: ("def soma" in code and "return" in code and "assert" in code, "Defina soma com return e verifique o resultado com assert."),
    },
    {
        "stage": "Ambiente profissional",
        "title": "Projetos, venv e pip",
        "topic": "ambiente isolado",
        "explanation": "Projetos profissionais precisam separar dependências. Um ambiente virtual evita que bibliotecas de um projeto alterem outro; pip instala pacotes e requirements registra dependências.",
        "example": "python -m venv .venv\n# Linux/macOS: source .venv/bin/activate\n# Windows: .venv\\Scripts\\activate\npip install pacote",
        "exercise": "Escreva um plano com três linhas para criar um ambiente virtual, ativá-lo e registrar dependências.",
        "starter": "1.\n2.\n3.\n",
        "hints": ["A criação usa python -m venv .venv.", "A ativação depende do sistema operacional.", "requirements.txt pode registrar as dependências."],
        "check": lambda code: ("venv" in code and "activate" in code.lower() and ("pip" in code or "requirements" in code), "Inclua venv, ativação e pip ou requirements.txt no plano."),
    },
    {
        "stage": "Projetos",
        "title": "Projeto: agenda de contatos",
        "topic": "listas, dicionários e funções",
        "explanation": "Projetos juntam conceitos. Uma agenda pode armazenar dicionários em uma lista, separar ações em funções e oferecer um menu de entrada para a pessoa escolher o próximo passo.",
        "example": "contatos = []\ndef adicionar(nome, telefone):\n    contatos.append({'nome': nome, 'telefone': telefone})\n\nadicionar('Ana', '9999-0000')\nprint(contatos)",
        "exercise": "Crie uma lista contatos e uma função adicionar(nome, telefone) que inclua um dicionário na lista.",
        "starter": "contatos = []\n# crie a função adicionar\n",
        "hints": ["A função recebe nome e telefone.", "Use contatos.append().", "O item adicionado deve ser um dicionário com as duas chaves."],
        "check": lambda code: ("contatos" in code and "def adicionar" in code and "append" in code and "telefone" in code, "Crie adicionar e use append para guardar nome e telefone."),
    },
])


LESSONS.extend([
    {"stage":"Intermediário", "title":"Compreensões com clareza", "topic":"list comprehension e legibilidade", "explanation":"Compreensões são úteis quando a transformação é curta e clara. Quando a regra fica grande, prefira um loop com nome e testes.", "example":"numeros = [1, 2, 3, 4]\npares = [n for n in numeros if n % 2 == 0]\nprint(pares)", "exercise":"Crie uma compreensão que transforme uma lista de preços em preços com 10% de desconto.", "starter":"precos = [10, 20, 30]\n# crie com_desconto\n", "hints":["Percorra precos.","Multiplique cada preço por 0.9.","Mostre a nova lista."], "check": lambda code: ("precos" in code and "for" in code and ("0.9" in code or "10" in code) and "print" in code, "Use uma compreensão, percorra precos e aplique o desconto.")},
    {"stage":"Intermediário", "title":"Iteradores e geradores", "topic":"yield", "explanation":"Geradores produzem valores sob demanda. Essa técnica pode economizar memória quando a sequência é grande.", "example":"def contar_ate(limite):\n    for numero in range(limite):\n        yield numero\n\nprint(list(contar_ate(3)))", "exercise":"Crie um gerador que produza os números pares até um limite.", "starter":"def pares_ate(limite):\n    # use yield\n    pass\n", "hints":["Use for dentro da função.","Teste numero % 2 == 0.","Produza com yield."], "check": lambda code: ("def pares_ate" in code and "yield" in code and "for" in code, "Crie pares_ate com for e yield.")},
    {"stage":"Intermediário", "title":"Git: histórico seguro", "topic":"git add, commit e log", "explanation":"Git registra versões do projeto. Commits pequenos e claros ajudam a voltar atrás e explicar o que mudou.", "example":"git init\ngit add .\ngit commit -m \"inicia projeto\"\ngit log", "exercise":"Escreva a sequência de comandos para iniciar um projeto, criar um commit e consultar o histórico.", "starter":"1.\n2.\n3.\n4.\n", "hints":["Comece com git init.","Prepare os arquivos com git add.","Finalize com commit e consulte log."], "check": lambda code: ("git init" in code and "git add" in code and "git commit" in code and "git log" in code, "Inclua init, add, commit e log." )},
    {"stage":"Intermediário", "title":"GitHub: publicar e colaborar", "topic":"remote, push e pull request", "explanation":"GitHub hospeda o repositório e permite colaborar por branches e pull requests. Nunca publique senhas ou tokens no histórico.", "example":"git remote add origin URL\ngit branch -M main\ngit push -u origin main", "exercise":"Crie um plano para publicar um projeto no GitHub usando branch, commit e push sem colocar segredos no código.", "starter":"1.\n2.\n3.\n4.\n", "hints":["Adicione um remote.","Use uma branch principal.","Revise segredos antes do push."], "check": lambda code: ("remote" in code and "push" in code and "commit" in code and ("segredo" in code.lower() or "token" in code.lower()), "Inclua remote, commit, push e uma regra contra segredos." )},
    {"stage":"Avançado", "title":"APIs e requisições HTTP", "topic":"requests, status e JSON", "explanation":"Uma API troca dados por HTTP. O cliente precisa verificar status, interpretar JSON e tratar falhas de rede.", "example":"import requests\nresposta = requests.get('https://api.example.com/dados', timeout=5)\nresposta.raise_for_status()\ndados = resposta.json()\nprint(dados)", "exercise":"Escreva um esqueleto que consulte uma API, use timeout, verifique o status e leia JSON.", "starter":"import requests\n# faça a requisição com segurança\n", "hints":["Passe timeout.","Use raise_for_status.","Converta com json()."], "check": lambda code: ("requests" in code and "timeout" in code and ("raise_for_status" in code or "status_code" in code) and "json" in code, "Use requests, timeout, verificação de status e JSON." )},
    {"stage":"Avançado", "title":"Banco de dados com SQLite", "topic":"SQL, tabela e consultas", "explanation":"SQLite permite persistir dados sem um servidor separado. Use parâmetros nas consultas para evitar misturar entrada do usuário com SQL.", "example":"import sqlite3\nconexao = sqlite3.connect('agenda.db')\nconexao.execute('CREATE TABLE IF NOT EXISTS contatos (nome TEXT, telefone TEXT)')\nconexao.commit()", "exercise":"Crie uma tabela contatos, insira um registro com parâmetros e consulte os dados.", "starter":"import sqlite3\nconexao = sqlite3.connect(':memory:')\n# crie tabela e consulte\n", "hints":["Use CREATE TABLE.","Use ? para parâmetros.","Finalize com commit e SELECT."], "check": lambda code: ("sqlite3" in code and "CREATE TABLE" in code.upper() and "INSERT" in code.upper() and "SELECT" in code.upper() and "?" in code, "Inclua tabela, INSERT, SELECT e parâmetros ?." )},
    {"stage":"Avançado", "title":"Testes automatizados", "topic":"unittest e casos de teste", "explanation":"Testes automatizados transformam exemplos em uma rede de segurança. Teste comportamento normal, limites e erros esperados.", "example":"import unittest\n\ndef dobro(valor):\n    return valor * 2\n\nclass TestDobro(unittest.TestCase):\n    def test_normal(self):\n        self.assertEqual(dobro(3), 6)", "exercise":"Crie uma classe unittest para testar uma função com caso normal, zero e valor negativo.", "starter":"import unittest\n\ndef soma(a, b):\n    return a + b\n\nclass TestSoma(unittest.TestCase):\n    # escreva três testes\n    pass\n", "hints":["Crie métodos test_...", "Use assertEqual.","Cubra normal, zero e negativo."], "check": lambda code: ("unittest" in code and code.count("def test_") >= 3 and "assertEqual" in code, "Crie três testes unittest com assertEqual." )},
    {"stage":"Avançado", "title":"Orientação a objetos avançada", "topic":"herança e composição", "explanation":"Classes podem reutilizar comportamento por herança, mas composição costuma manter responsabilidades mais independentes. Escolha a relação que explica o domínio.", "example":"class Animal:\n    def falar(self):\n        return 'som'\n\nclass Cachorro(Animal):\n    def falar(self):\n        return 'latido'", "exercise":"Modele uma classe Relatorio que recebe um objeto Fonte e use composição para gerar um resumo.", "starter":"class Fonte:\n    def dados(self):\n        return []\n\n# crie Relatorio usando uma Fonte\n", "hints":["Receba a fonte no __init__.","Guarde-a em self.fonte.","Use a fonte em um método resumo."], "check": lambda code: ("class Relatorio" in code and "__init__" in code and "self.fonte" in code and "resumo" in code, "Use composição com fonte, __init__ e resumo." )},
    {"stage":"Projetos de portfólio", "title":"Projeto: API de tarefas", "topic":"API, persistência e testes", "explanation":"Um projeto de portfólio deve ter escopo claro, README, testes e instruções de execução. Comece pequeno e documente decisões.", "example":"# README: objetivo, instalação, execução e testes\n# API: criar, listar e concluir tarefas", "exercise":"Planeje uma API de tarefas com rotas, modelo de dados, armazenamento, testes e README.", "starter":"objetivo:\nrotas:\ndados:\ntestes:\nREADME:\n", "hints":["Defina criar, listar e concluir.","Escolha SQLite ou JSON.","Inclua como executar e testar."], "check": lambda code: ("objetivo" in code.lower() and "rotas" in code.lower() and "teste" in code.lower() and "readme" in code.lower(), "Documente objetivo, rotas, dados, testes e README." )},
    {"stage":"Projetos de portfólio", "title":"Projeto: análise de dados", "topic":"CSV, transformação e apresentação", "explanation":"Um projeto de dados precisa explicar a pergunta, a fonte, a limpeza, a transformação e a conclusão. O código deve ser reproduzível.", "example":"import csv\n# ler dados, validar colunas, calcular métricas e apresentar resultado", "exercise":"Desenhe um projeto que leia CSV, valide dados, calcule uma métrica e apresente uma conclusão documentada.", "starter":"pergunta:\nfonte:\nvalidação:\nmétrica:\nconclusão:\n", "hints":["Formule uma pergunta concreta.","Inclua dados ausentes ou inválidos.","Explique a conclusão com a métrica."], "check": lambda code: ("pergunta" in code.lower() and "fonte" in code.lower() and "valida" in code.lower() and "métrica" in code.lower() and "conclus" in code.lower(), "Inclua pergunta, fonte, validação, métrica e conclusão." )},
])


# Metadados pedagógicos e testes de comportamento para todas as aulas.
BEHAVIOR_TESTS = {
    "Seu primeiro programa": {"contains": ["Python começa"]},
    "Variáveis": {"nonempty": True},
    "Condições": {"contains_any": ["maior", "Pode", "pode"]},
    "Repetições": {"contains": ["oi"], "count": {"oi": 3}},
    "Funções": {"contains_any": ["Olá", "Ola"]},
    "Tipos de dados": {"contains_any": ["int", "<class"]},
    "Entrada e conversão": {"inputs": "3\n4\n", "contains": ["7"]},
    "Listas": {"contains_any": ["maçã", "banana", "["]},
    "Dicionários": {"contains_any": ["Ana", "nome"]},
    "Entender erros": {"contains": ["21"]},
    "Projeto: calculadora": {"inputs": "3\n2\n", "contains": ["5", "1"]},
    "Operadores e expressões": {"contains": ["3", "2", "8"]},
    "Booleanos e operadores lógicos": {"contains_any": ["True", "true"]},
    "Strings e formatação": {"contains_any": ["Ana", "A"]},
    "Tuplas e conjuntos": {"contains_any": ["10", "20"]},
    "Compreensões": {"contains_any": ["0", "2", "4", "6", "8", "10"]},
    "Exceções e validação": {"contains_any": ["número", "numero", "ValueError", "Digite"]},
    "Arquivos de texto": {"contains_any": ["Primeira", "anotação"]},
    "Dados em JSON": {"contains": ["nome", "idade"]},
    "Módulos e imports": {"contains": ["9"]},
    "Classes e objetos": {"contains_any": ["Ana", "Livro"]},
    "Testes e refatoração": {"contains_any": ["teste passou", "passed"]},
    "Projetos, venv e pip": {"nonempty": True},
    "Projeto: agenda de contatos": {"contains": ["nome", "telefone"]},
    "APIs e requisições HTTP": {"nonempty": True},
    "Banco de dados com SQLite": {"nonempty": True},
    "Testes automatizados": {"nonempty": True},
    "Git: histórico seguro": {"nonempty": True},
    "GitHub: publicar e colaborar": {"nonempty": True},
    "Projeto: API de tarefas": {"nonempty": True},
    "Projeto: análise de dados": {"nonempty": True},
}


def _prepare_lessons() -> None:
    """Garante uma ficha de estudo completa para cada aula existente."""
    for lesson in LESSONS:
        title = lesson["title"]
        example = lesson.get("example", "")
        lines = [line for line in example.splitlines() if line.strip()]
        lesson.setdefault("objective", lesson.get("exercise", "Compreender e praticar o conceito da aula."))
        lesson.setdefault("theory", lesson.get("explanation", "Leia a explicação e observe como o conceito aparece no código."))
        lesson.setdefault("daily_example", f"No cotidiano, pense em uma situação que envolva {lesson.get('topic', title)}. Descreva primeiro o que entra, o que acontece e qual resultado você espera.")
        lesson.setdefault("commented_code", example)
        lesson.setdefault("expected_output", "A saída deve mostrar um resultado coerente com o objetivo do desafio e sem mensagem de erro.")
        lesson.setdefault("line_by_line", [f"Linha {i}: {line} — identifique a informação, a ação ou a decisão desta linha." for i, line in enumerate(lines, 1)])
        lesson.setdefault("common_error", lesson.get("hints", ["Leia a mensagem de erro e compare com o objetivo."])[0])
        lesson.setdefault("guided_exercise", lesson.get("exercise", "Refaça o exemplo alterando um valor e observe o resultado."))
        lesson.setdefault("independent_exercise", f"Crie uma variação de {title.lower()} usando um exemplo seu, sem copiar o exemplo da aula.")
        lesson.setdefault("solution", example)
        lesson["behavior"] = BEHAVIOR_TESTS.get(title, {"nonempty": True})


_prepare_lessons()


def load_progress() -> dict:
    try:
        return json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {"lesson": 0, "completed": []}


def save_progress(progress: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    temporary = PROGRESS_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8")
    temporary.replace(PROGRESS_FILE)


class PyTrilhaApp(tk.Tk):
    def __init__(self) -> None:
        super().__init__()
        self.title("PyTrilha Desktop — Aprenda Python praticando")
        self.geometry("1120x720")
        self.minsize(900, 600)
        self.configure(bg="#0b1220")
        self.progress = load_progress()
        self.lesson_index = min(int(self.progress.get("lesson", 0)), len(LESSONS) - 1)
        self.hint_index = 0
        self._configure_style()
        self._build_ui()
        self.load_lesson(self.lesson_index)

    def _configure_style(self) -> None:
        style = ttk.Style(self)
        style.theme_use("clam")
        style.configure("Treeview", background="#111c2e", fieldbackground="#111c2e", foreground="#dbe7f3", rowheight=34, borderwidth=0)
        style.map("Treeview", background=[("selected", "#183f37")], foreground=[("selected", "#ffffff")])
        style.configure("TButton", background="#32d583", foreground="#061d14", padding=(12, 8), font=("TkDefaultFont", 10, "bold"))
        style.map("TButton", background=[("active", "#58e69a")])

    def _build_ui(self) -> None:
        header = tk.Frame(self, bg="#0d1727", height=66)
        header.pack(fill="x")
        tk.Label(header, text="py/", fg="#32d583", bg="#0d1727", font=("Courier New", 22, "bold")).pack(side="left", padx=(22, 8), pady=16)
        tk.Label(header, text="PyTrilha Desktop", fg="#e8eef7", bg="#0d1727", font=("Arial", 16, "bold")).pack(side="left")
        tk.Label(header, text="Python real, no seu computador", fg="#8fa2b9", bg="#0d1727", font=("Arial", 10)).pack(side="right", padx=24)

        body = tk.Frame(self, bg="#0b1220")
        body.pack(fill="both", expand=True)
        left = tk.Frame(body, bg="#0d1727", width=250)
        left.pack(side="left", fill="y")
        left.pack_propagate(False)
        tk.Label(left, text="TRILHA PYTHON", fg="#71859e", bg="#0d1727", font=("Courier New", 9, "bold")).pack(anchor="w", padx=18, pady=(24, 10))
        self.lesson_list = ttk.Treeview(left, show="tree", selectmode="browse")
        self.lesson_list.pack(fill="both", expand=True, padx=12, pady=(0, 16))
        for i, lesson in enumerate(LESSONS):
            self.lesson_list.insert("", "end", iid=str(i), text=f"  {i + 1:02d}  [{lesson.get('stage', 'Fundamentos')}] {lesson['title']}")
        self.lesson_list.bind("<<TreeviewSelect>>", self._on_select_lesson)

        right = tk.Frame(body, bg="#0b1220")
        right.pack(side="left", fill="both", expand=True)
        self.content = tk.Frame(right, bg="#0b1220")
        self.content.pack(fill="both", expand=True, padx=36, pady=28)
        self.title_label = tk.Label(self.content, text="", fg="#e8eef7", bg="#0b1220", font=("Arial", 26, "bold"), anchor="w")
        self.title_label.pack(fill="x")
        self.topic_label = tk.Label(self.content, text="", fg="#32d583", bg="#0b1220", font=("Courier New", 10, "bold"), anchor="w")
        self.topic_label.pack(fill="x", pady=(5, 14))
        self.explanation = tk.Label(self.content, text="", fg="#a9b8c9", bg="#0b1220", justify="left", wraplength=760, anchor="w", font=("Arial", 12), padx=16, pady=16, bd=1, relief="solid")
        self.explanation.pack(fill="x")
        tk.Label(self.content, text="AULA COMPLETA", fg="#32d583", bg="#0b1220", font=("Courier New", 9, "bold"), anchor="w").pack(fill="x", pady=(16, 6))
        guide_frame = tk.Frame(self.content, bg="#0b1220")
        guide_frame.pack(fill="x")
        guide_scroll = ttk.Scrollbar(guide_frame, orient="vertical")
        guide_scroll.pack(side="right", fill="y")
        self.guide = tk.Text(guide_frame, height=9, bg="#101c2d", fg="#a9b8c9", font=("Arial", 10), bd=1, relief="solid", padx=12, pady=10, wrap="word", yscrollcommand=guide_scroll.set)
        self.guide.pack(side="left", fill="both", expand=True)
        guide_scroll.config(command=self.guide.yview)
        self.guide.configure(state="disabled")
        tk.Label(self.content, text="EXEMPLO COMENTADO", fg="#71859e", bg="#0b1220", font=("Courier New", 9, "bold"), anchor="w").pack(fill="x", pady=(14, 6))
        self.example = tk.Text(self.content, height=5, bg="#0a1422", fg="#ccebdd", insertbackground="#ffffff", font=("Courier New", 11), bd=1, relief="solid", padx=12, pady=8)
        self.example.pack(fill="x")
        self.example.configure(state="disabled")
        tk.Label(self.content, text="DESAFIO", fg="#71859e", bg="#0b1220", font=("Courier New", 9, "bold"), anchor="w").pack(fill="x", pady=(18, 6))
        self.exercise = tk.Label(self.content, text="", fg="#dce6f1", bg="#0b1220", justify="left", wraplength=760, anchor="w", font=("Arial", 12))
        self.exercise.pack(fill="x")
        editor_row = tk.Frame(self.content, bg="#0b1220")
        editor_row.pack(fill="both", expand=True, pady=(12, 0))
        self.editor = tk.Text(editor_row, height=10, bg="#0a1422", fg="#d8f7ea", insertbackground="#ffffff", font=("Courier New", 11), bd=1, relief="solid", padx=12, pady=10, undo=True)
        self.editor.pack(side="left", fill="both", expand=True)
        output_col = tk.Frame(editor_row, bg="#0b1220", width=300)
        output_col.pack(side="left", fill="both", padx=(12, 0))
        output_col.pack_propagate(False)
        tk.Label(output_col, text="SAÍDA DO PYTHON", fg="#71859e", bg="#0b1220", font=("Courier New", 9, "bold"), anchor="w").pack(fill="x", pady=(0, 6))
        self.output = tk.Text(output_col, bg="#0a1422", fg="#b8cce0", font=("Courier New", 10), bd=1, relief="solid", padx=10, pady=10, wrap="word")
        self.output.pack(fill="both", expand=True)
        self.output.configure(state="disabled")
        actions = tk.Frame(self.content, bg="#0b1220")
        actions.pack(fill="x", pady=(12, 0))
        ttk.Button(actions, text="▶  Executar código", command=self.run_code).pack(side="left")
        ttk.Button(actions, text="⌁  Dica", command=self.show_hint).pack(side="left", padx=5)
        ttk.Button(actions, text="Abrir", command=self.open_file).pack(side="left", padx=3)
        ttk.Button(actions, text="Salvar", command=self.save_file).pack(side="left", padx=3)
        ttk.Button(actions, text="Copiar", command=self.copy_code).pack(side="left", padx=3)
        ttk.Button(actions, text="Restaurar", command=self.restore_exercise).pack(side="left", padx=3)
        self.next_button = ttk.Button(actions, text="Próxima aula  →", command=self.next_lesson)
        self.next_button.pack(side="right")
        tk.Label(self.content, text="O código é executado localmente. Use apenas código que você entende ou recebeu do PyTrilha.", fg="#8d7850", bg="#0b1220", font=("Arial", 9), anchor="w").pack(fill="x", pady=(10, 0))

    def _on_select_lesson(self, _event=None) -> None:
        selection = self.lesson_list.selection()
        if selection:
            self.load_lesson(int(selection[0]))

    def load_lesson(self, index: int) -> None:
        self.lesson_index = index
        self.hint_index = 0
        self.next_button.config(text="Próxima aula  →", state="normal")
        lesson = LESSONS[index]
        self.title_label.config(text=lesson["title"])
        self.topic_label.config(text=f"{lesson.get('stage', 'Fundamentos').upper()}  •  AULA {index + 1:02d}  •  {lesson['topic']}")
        self.explanation.config(text=lesson["explanation"])
        guide_text = (
            f"OBJETIVO\n{lesson['objective']}\n\n"
            f"TEORIA\n{lesson['theory']}\n\n"
            f"EXEMPLO DO COTIDIANO\n{lesson['daily_example']}\n\n"
            f"RESULTADO ESPERADO\n{lesson['expected_output']}\n\n"
            f"EXPLICAÇÃO LINHA POR LINHA\n" + "\n".join(lesson['line_by_line']) + "\n\n"
            f"ERRO COMUM\n{lesson['common_error']}\n\n"
            f"EXERCÍCIO GUIADO\n{lesson['guided_exercise']}\n\n"
            f"EXERCÍCIO INDEPENDENTE\n{lesson['independent_exercise']}\n\n"
            f"SOLUÇÃO COMENTADA\n{lesson['solution']}"
        )
        self.guide.configure(state="normal")
        self.guide.delete("1.0", "end")
        self.guide.insert("1.0", guide_text)
        self.guide.configure(state="disabled")
        self.example.configure(state="normal")
        self.example.delete("1.0", "end")
        self.example.insert("1.0", lesson["example"])
        self.example.configure(state="disabled")
        self.exercise.config(text=lesson["exercise"])
        self.editor.delete("1.0", "end")
        self.editor.insert("1.0", lesson.get("starter", ""))
        self._set_output("Pronto para executar. Escreva sua resposta e clique em Executar código.")
        self.lesson_list.selection_set(str(index))
        self.lesson_list.see(str(index))

    def _set_output(self, text: str, color: str = "#b8cce0") -> None:
        self.output.configure(state="normal", fg=color)
        self.output.delete("1.0", "end")
        self.output.insert("1.0", text)
        self.output.configure(state="disabled")

    def _collect_inputs(self, code: str):
        prompts = re.findall(r"input\(([^)]*)\)", code)
        if not prompts:
            return ""
        values = []
        for index, raw_prompt in enumerate(prompts, 1):
            prompt = raw_prompt.strip().strip("'\"") or f"Entrada {index}"
            value = simpledialog.askstring("Entrada do programa", f"Entrada {index} de {len(prompts)} — {prompt}", parent=self)
            if value is None:
                return None
            values.append(value)
        return "\n".join(values) + "\n"

    @staticmethod
    def _python_command() -> list[str]:
        """Escolhe o interpretador do aluno, inclusive quando o app foi empacotado."""
        if not getattr(sys, "frozen", False):
            return [sys.executable]
        candidates = []
        if sys.platform == "win32":
            candidates.extend([["py", "-3"], ["python"], ["python3"]])
        else:
            candidates.extend([["python3"], ["python"]])
        for command in candidates:
            if shutil.which(command[0]):
                return command
        raise FileNotFoundError("Python 3 não foi encontrado. Instale Python 3.10 ou mais recente e tente novamente.")

    def _execute_code(self, code: str, stdin_data: str = ""):
        with tempfile.TemporaryDirectory(prefix="pytrilha-exec-") as run_dir:
            path = Path(run_dir) / "resposta.py"
            path.write_text(code, encoding="utf-8")
            return subprocess.run(
                self._python_command() + [str(path)],
                input=stdin_data,
                capture_output=True,
                text=True,
                timeout=4,
                cwd=run_dir,
            )

    def _behavior_check(self, lesson: dict, code: str):
        spec = lesson.get("behavior", {"nonempty": True})
        result = self._execute_code(code, spec.get("inputs", ""))
        output = (result.stdout or "")
        if result.returncode != 0:
            return False, "O teste comportamental encontrou um erro:\n" + (result.stderr or "O processo terminou com erro.")
        normalized = output.casefold()
        for expected in spec.get("contains", []):
            if str(expected).casefold() not in normalized:
                return False, f"No teste automático, a saída deveria conter: {expected!r}. Saída obtida: {output.strip()!r}"
        if spec.get("contains_any") and not any(str(expected).casefold() in normalized for expected in spec["contains_any"]):
            return False, f"A saída do teste não apresentou nenhum resultado esperado. Saída obtida: {output.strip()!r}"
        if spec.get("nonempty") and not output.strip():
            return False, "O programa executou, mas não produziu saída. Mostre o resultado do exercício."
        for expected, amount in spec.get("count", {}).items():
            if normalized.count(str(expected).casefold()) != amount:
                return False, f"O teste esperava {amount} ocorrência(s) de {expected!r}; encontrou {normalized.count(str(expected).casefold())}."
        return True, "Teste comportamental aprovado: a saída observada corresponde ao objetivo."

    def run_code(self) -> None:
        code = self.editor.get("1.0", "end-1c")
        if not code.strip():
            self._set_output("Escreva algum código antes de executar.", "#f2c94c")
            return
        try:
            stdin_data = self._collect_inputs(code)
            if stdin_data is None:
                return
            result = self._execute_code(code, stdin_data)
            output = result.stdout or ""
            if result.stderr:
                output += ("\n" if output else "") + result.stderr
            if result.returncode == 0:
                ok, guidance = self._behavior_check(LESSONS[self.lesson_index], code)
                if ok:
                    self._set_output((output or "(O programa terminou sem mostrar nada.)") + "\n\n✓ " + guidance, "#b8e8cd")
                    self._mark_completed()
                else:
                    self._set_output((output or "(O código executou, mas não mostrou saída.)") + f"\n\n△ {guidance}", "#f2c94c")
            else:
                self._set_output(output or "O programa terminou com um erro.", "#ffad9e")
        except subprocess.TimeoutExpired:
            self._set_output("O programa demorou mais de 4 segundos e foi interrompido. Verifique se existe uma repetição que nunca termina.", "#f2c94c")
        except OSError as error:
            self._set_output(f"Não foi possível executar o Python:\n{error}", "#ffad9e")

    def _mark_completed(self) -> None:
        completed = self.progress.setdefault("completed", [])
        if self.lesson_index not in completed:
            completed.append(self.lesson_index)
            save_progress(self.progress)
            self.lesson_list.item(str(self.lesson_index), text=f"  ✓  {LESSONS[self.lesson_index]['title']}")

    def show_hint(self) -> None:
        hints = LESSONS[self.lesson_index]["hints"]
        hint = hints[min(self.hint_index, len(hints) - 1)]
        self.hint_index += 1
        self._set_output(f"Dica {min(self.hint_index, len(hints))}/{len(hints)}:\n{hint}", "#f2c94c")

    def next_lesson(self) -> None:
        if self.lesson_index >= len(LESSONS) - 1:
            self.show_completion()
            return
        self.load_lesson(self.lesson_index + 1)

    def save_file(self) -> None:
        path = filedialog.asksaveasfilename(defaultextension=".py", filetypes=[("Python", "*.py"), ("Todos os arquivos", "*.*")])
        if path:
            Path(path).write_text(self.editor.get("1.0", "end-1c"), encoding="utf-8")
            self._set_output(f"Código salvo em:\n{path}", "#b8e8cd")

    def open_file(self) -> None:
        path = filedialog.askopenfilename(filetypes=[("Python", "*.py"), ("Texto", "*.txt"), ("Todos os arquivos", "*.*")])
        if path:
            self.editor.delete("1.0", "end")
            self.editor.insert("1.0", Path(path).read_text(encoding="utf-8"))
            self._set_output(f"Arquivo aberto:\n{path}")

    def copy_code(self) -> None:
        self.clipboard_clear()
        self.clipboard_append(self.editor.get("1.0", "end-1c"))
        self.update()
        self._set_output("Código copiado para a área de transferência.", "#b8e8cd")

    def restore_exercise(self) -> None:
        self.editor.delete("1.0", "end")
        self.editor.insert("1.0", LESSONS[self.lesson_index].get("starter", ""))
        self._set_output("Exercício inicial restaurado.")

    def show_completion(self) -> None:
        self.title_label.config(text="Trilha Python concluída!")
        self.topic_label.config(text="CONCLUSÃO  •  PRÓXIMO PASSO")
        self.explanation.config(text="Você terminou as aulas disponíveis nesta versão. Agora escolha um projeto e use a mesma sequência: entender o problema, planejar, escrever, executar, testar e melhorar.")
        self.guide.configure(state="normal")
        self.guide.delete("1.0", "end")
        self.guide.insert("1.0", "PARABÉNS!\n\nVocê praticou fundamentos, estruturas de dados, erros, arquivos, organização, testes e projetos.\n\nPRÓXIMOS PASSOS\n1. Escolha um projeto pequeno.\n2. Faça um fluxograma ou pseudocódigo.\n3. Divida o projeto em funções.\n4. Teste casos normais e casos de erro.\n5. Salve e compartilhe seu código.\n\nVocê pode voltar a qualquer aula pela lista lateral para revisar.")
        self.guide.configure(state="disabled")
        self.exercise.config(text="Projeto sugerido: crie uma lista de tarefas com adicionar, listar e concluir.")
        self.editor.delete("1.0", "end")
        self._set_output("A trilha foi concluída. Escolha uma aula na lista lateral para revisar ou comece um projeto.", "#b8e8cd")
        self.next_button.config(text="Trilha concluída", state="disabled")



if __name__ == "__main__":
    app = PyTrilhaApp()
    app.mainloop()
