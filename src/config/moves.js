// Lista de movimentos do jogo
// Para adicionar novos movimentos, basta adicionar um novo objeto no array
// e definir quais movimentos ele vence

export const MOVIMENTOS = [
  {
    id: 'pedra',
    nome: 'Pedra',
    emoji: '✊',
    vence: ['tesoura'], // Vence tesoura
    cor: '#8B4513',
    gradiente: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)'
  },
  {
    id: 'papel',
    nome: 'Papel',
    emoji: '✋',
    vence: ['pedra'], // Vence pedra
    cor: '#4169E1',
    gradiente: 'linear-gradient(135deg, #4169E1 0%, #6495ED 100%)'
  },
  {
    id: 'tesoura',
    nome: 'Tesoura',
    emoji: '✌️',
    vence: ['papel'], // Vence papel
    cor: '#DC143C',
    gradiente: 'linear-gradient(135deg, #DC143C 0%, #FF6347 100%)'
  },
];

// Função para pegar um movimento pelo ID
export const pegarMovimentoPorId = (id) => {
  return MOVIMENTOS.find(movimento => movimento.id === id);
};

// Função para pegar um movimento aleatório
export const pegarMovimentoAleatorio = () => {
  const indiceAleatorio = Math.floor(Math.random() * MOVIMENTOS.length);
  return MOVIMENTOS[indiceAleatorio];
};

