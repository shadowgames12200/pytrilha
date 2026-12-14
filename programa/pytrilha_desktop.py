"""PyTrilha Desktop — curso de Python com execução local.

Execute com: python pytrilha_desktop.py
Requer apenas Python 3.10+ e Tkinter.
"""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import textwrap
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, messagebox, ttk

BASE_DIR = Path(__file__).resolve().parent
PROGRESS_FILE = BASE_DIR / "progresso.json"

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


def load_progress() -> dict:
    try:
        return json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {"lesson": 0, "completed": []}


def save_progress(progress: dict) -> None:
    PROGRESS_FILE.write_text(json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8")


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
            self.lesson_list.insert("", "end", iid=str(i), text=f"  {i + 1:02d}  {lesson['title']}")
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
        tk.Label(self.content, text="EXEMPLO", fg="#71859e", bg="#0b1220", font=("Courier New", 9, "bold"), anchor="w").pack(fill="x", pady=(20, 6))
        self.example = tk.Text(self.content, height=3, bg="#0a1422", fg="#ccebdd", insertbackground="#ffffff", font=("Courier New", 11), bd=1, relief="solid", padx=12, pady=8)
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
        ttk.Button(actions, text="⌁  Pedir uma dica", command=self.show_hint).pack(side="left", padx=8)
        ttk.Button(actions, text="Próxima aula  →", command=self.next_lesson).pack(side="right")
        tk.Label(self.content, text="O código será executado na sua máquina. Execute apenas códigos que você entende.", fg="#8d7850", bg="#0b1220", font=("Arial", 9), anchor="w").pack(fill="x", pady=(10, 0))

    def _on_select_lesson(self, _event=None) -> None:
        selection = self.lesson_list.selection()
        if selection:
            self.load_lesson(int(selection[0]))

    def load_lesson(self, index: int) -> None:
        self.lesson_index = index
        self.hint_index = 0
        lesson = LESSONS[index]
        self.title_label.config(text=lesson["title"])
        self.topic_label.config(text=f"AULA {index + 1:02d}  •  {lesson['topic']}")
        self.explanation.config(text=lesson["explanation"])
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

    def run_code(self) -> None:
        code = self.editor.get("1.0", "end-1c")
        if not code.strip():
            self._set_output("Escreva algum código antes de executar.", "#f2c94c")
            return
        try:
            with tempfile.NamedTemporaryFile("w", suffix=".py", encoding="utf-8", delete=False) as file:
                file.write(code)
                path = file.name
            result = subprocess.run([sys.executable, path], capture_output=True, text=True, timeout=4, cwd=BASE_DIR)
            output = result.stdout
            if result.stderr:
                output += ("\n" if output else "") + result.stderr
            if result.returncode == 0:
                self._set_output(output or "(O programa terminou sem mostrar nada.)", "#b8e8cd")
                self._mark_completed()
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
        self.load_lesson((self.lesson_index + 1) % len(LESSONS))

    def save_file(self) -> None:
        path = filedialog.asksaveasfilename(defaultextension=".py", filetypes=[("Python", "*.py")])
        if path:
            Path(path).write_text(self.editor.get("1.0", "end-1c"), encoding="utf-8")


if __name__ == "__main__":
    app = PyTrilhaApp()
    app.mainloop()
