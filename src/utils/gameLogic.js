// Lógica do jogo - determina quem ganhou

export const RESULTADO_JOGO = {
  VITORIA: 'vitoria',
  DERROTA: 'derrota',
  EMPATE: 'empate'
};

// Função que determina quem ganhou a partida
export const determinarVencedor = (movimentoJogador, movimentoComputador) => {
  if (!movimentoJogador || !movimentoComputador) {
    return null;
  }

  // Se os dois escolheram o mesmo, é empate
  if (movimentoJogador.id === movimentoComputador.id) {
    return RESULTADO_JOGO.EMPATE;
  }

  // Verifica se o movimento do jogador vence o do computador
  if (movimentoJogador.vence.includes(movimentoComputador.id)) {
    return RESULTADO_JOGO.VITORIA;
  }

  // Se não venceu e não empatou, perdeu
  return RESULTADO_JOGO.DERROTA;
};

// Função que retorna a mensagem do resultado
export const pegarMensagemResultado = (resultado) => {
  switch (resultado) {
    case RESULTADO_JOGO.VITORIA:
      return 'Você venceu! 🎉';
    case RESULTADO_JOGO.DERROTA:
      return 'Você perdeu! 😢';
    case RESULTADO_JOGO.EMPATE:
      return 'Empate! 🤝';
    default:
      return '';
  }
};

