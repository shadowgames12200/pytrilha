# Arquitetura e design

## Direções consideradas
- Laboratório Noturno (0,06): terminal moderno escuro com neon verde, foco técnico e editor em destaque.
- Caderno Solar (0,08): interface clara editorial, acolhedora e com marca-texto laranja.
- Arcade Algorítmica (0,05): progressão lúdica com cartões coloridos e estética de jogo.

## Direção escolhida: Laboratório Noturno

### Design Movement
Neo-terminal editorial: uma bancada de estudo técnica, mas com ritmo e hierarquia de produto educacional.

### Princípios
- O código é o protagonista, mas a explicação vem antes da execução.
- Feedback aparece no lugar certo, sem interromper o fluxo.
- Contraste alto e poucos acentos para orientar foco.
- Cada pequena conquista fica visível no progresso.

### Cor
Fundo azul-marinho quase preto (#0B1220) transmite concentração; verde menta (#32D583) sinaliza execução correta; âmbar (#F2C94C) é reservado para dicas e atenção; coral (#FF7A66) indica erro sem agressividade.

### Layout
Composição em três zonas: trilha compacta à esquerda, conteúdo guiado ao centro e bancada de código à direita. Em telas pequenas, as zonas viram uma sequência vertical.

### Elementos de assinatura
Pílula de status com ponto pulsante, régua de progresso em forma de terminal e cartões com pequenos marcadores de linha.

### Interação e animação
Estados de execução entram com fade e deslocamento curto; feedback usa mudança de borda e um marcador lateral, sem excesso de movimento. Botões têm resposta tátil sutil.

### Tipografia
Space Grotesk para interface e títulos; JetBrains Mono para código e métricas. Hierarquia com títulos compactos, corpo espaçado e rótulos em caixa alta.

### Essência
Uma bancada de prática que transforma conceitos de Python em raciocínio visível. Personalidade: direta, encorajadora, curiosa.

### Voz
Clara e orientadora, sem infantilizar. Exemplos: “Pense em uma variável como uma etiqueta para um valor.” e “Seu código executou, mas ainda não produz o resultado pedido.”

### Marca
Wordmark “py/” em monoespaçado, com a barra como cursor de terminal. Cor proprietária: verde menta #32D583.

## Arquitetura técnica
- Site estático com HTML, CSS e JavaScript sem dependências externas.
- `public/manus-routes.json` declara a rota `/`.
- Estado de progresso em `localStorage`.
- Executor seguro simulado por regras explícitas dos exercícios, sem `eval`.
- Servido por `python3 -m http.server 3000` no Preview.
