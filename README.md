# Jokenpo - Jogo Interativo em React

Um jogo de Jokenpo (Pedra, Papel e Tesoura)

## Tecnologias

- React 19
- Vite
- CSS3 com animações
- LocalStorage para persistência

## Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

##  Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Game.jsx        # Componente principal do jogo
│   ├── MoveButton.jsx  # Botão de movimento
│   ├── ScoreBoard.jsx  # Placar
│   └── ResultDisplay.jsx # Exibição de resultados
├── config/
│   └── moves.js        # Configuração de movimentos (ESCALÁVEL)
├── utils/
│   └── gameLogic.js    # Lógica de vitória/derrota
├── App.jsx             # Componente raiz
└── index.css           # Estilos globais
```

