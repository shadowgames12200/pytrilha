# PyTrilha

O PyTrilha é um projeto dividido em duas partes:

- **PyTrilha Web**: painel para aprender lógica de programação com algoritmos, pseudocódigo, condições, repetições, funções, decomposição e depuração.
- **PyTrilha Desktop**: programa Python para estudar a linguagem e executar código na própria máquina.

## Site

O site é estático e pode ser publicado pelo GitHub Pages. Depois que o workflow terminar, ele ficará disponível em:

```text
https://shadowgames12200.github.io/pytrilha/
```

## Programa desktop

Baixe `programa/pytrilha-desktop.zip`, extraia a pasta e execute:

```bash
python programa/pytrilha_desktop.py
```

No Windows, também é possível usar `programa/iniciar_pytrilha.bat`. No macOS e Linux, use `programa/iniciar_pytrilha.sh`.

O programa precisa de Python 3.10+ e Tkinter. Em algumas distribuições Linux, instale `python3-tk`.

## Estrutura

`index.html`, `styles.css` e `app.js` formam o painel web. A pasta `programa/` contém o programa desktop, instruções e o ZIP de download. O workflow em `.github/workflows/pages.yml` publica o conteúdo do repositório no GitHub Pages a cada alteração na branch `main`.

## Segurança

O desktop executa o código localmente usando o Python da máquina. Execute apenas códigos que você entende ou recebeu do PyTrilha.
