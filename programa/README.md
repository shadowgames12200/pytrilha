# PyTrilha Desktop

O PyTrilha Desktop é a segunda parte do projeto. O site ensina lógica de programação; este programa ensina Python e executa os exercícios usando o Python instalado no computador.

## Requisitos

- Python 3.10 ou mais recente.
- Tkinter, que normalmente já acompanha a instalação do Python. Em algumas distribuições Linux, instale também o pacote `python3-tk` pelo gerenciador de pacotes.
- Windows, macOS ou Linux.

## Executar

Abra o terminal nesta pasta e rode:

```bash
python pytrilha_desktop.py
```

No Windows, talvez o comando seja:

```bash
py pytrilha_desktop.py
```

## O que já existe

A primeira versão contém aulas de `print()`, variáveis, tipos de dados, operações, entrada com `input()`, condições, repetições, listas, dicionários, funções, depuração e um projeto de calculadora. Cada aula possui uma explicação, exemplo, desafio, editor de código, execução real, saída do Python e dicas graduais. Depois de executar, o programa também verifica se o código atende ao objetivo do exercício.

O programa salva o progresso em `progresso.json` na própria pasta. A execução tem um limite curto de tempo para interromper repetições que nunca terminam.

## Segurança

O código é executado localmente na máquina do estudante usando o interpretador Python. Por isso, o programa mostra um aviso: execute apenas códigos que você entende ou que recebeu do PyTrilha. A aplicação não usa privilégios administrativos e executa os exercícios dentro da pasta do programa.

## Próximos passos

A versão seguinte pode incluir arquivos, módulos, testes mais completos, visualização linha por linha e instaladores (`.exe`, `.dmg` e pacotes Linux).
