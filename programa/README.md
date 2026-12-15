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

## Trilha de estudos

As aulas aparecem em ordem e também ficam organizadas por estágio:

1. **Fundamentos:** `print()`, variáveis, tipos, entrada, conversão, condições, repetições, funções, operadores, booleanos e strings.
2. **Estruturas de dados:** listas, dicionários, tuplas, conjuntos e compreensões.
3. **Erros e arquivos:** depuração, exceções, arquivos de texto e JSON.
4. **Organização:** módulos, imports e classes/objetos.
5. **Qualidade:** testes com `assert` e refatoração.
6. **Ambiente profissional:** ambientes virtuais, `pip` e organização de dependências.
7. **Projetos:** calculadora e agenda de contatos.

Cada aula possui objetivo, teoria, exemplo cotidiano, exemplo de código, resultado esperado, explicação linha por linha, erro comum, exercício guiado, exercício independente, dicas graduais e solução comentada. O estudante deve ler o conceito, observar o exemplo, tentar a atividade e só então avançar.

O botão de execução roda o código com entradas de teste e verifica o comportamento observado na saída. O programa também permite abrir arquivo, salvar código, copiar para a área de transferência e restaurar o exercício inicial.

O programa salva o progresso em `progresso.json` na própria pasta. A execução acontece localmente com o interpretador Python da máquina, em subprocesso, dentro da pasta do programa. Existe um limite curto de tempo para interromper repetições que nunca terminam.

Quando o código usa `input()`, o programa solicita os valores em uma janela e os envia ao processo na ordem informada.

## Segurança

O código é executado localmente na máquina do estudante usando o interpretador Python. Por isso, o programa mostra um aviso: execute apenas códigos que você entende ou que recebeu do PyTrilha. A aplicação não usa privilégios administrativos e executa os exercícios dentro da pasta do programa.

## Próximas expansões

A receita `pytrilha_desktop.spec` e o workflow `.github/workflows/windows-installer.yml` geram um executável Windows com PyInstaller quando uma nova tag `v*` é criada. A execução local também pode ser feita com `programa/build_windows.bat`. A base está preparada para receber novas trilhas de APIs, banco de dados, automação, testes mais completos, ciência de dados, orientação a objetos avançada, instaladores para macOS/Linux e projetos maiores.
