import './ResultDisplay.css';

const ResultDisplay = ({ movimentoJogador, movimentoComputador, resultado, mensagemResultado }) => {
  if (!movimentoJogador || !movimentoComputador) {
    return null;
  }

  return (
    <div className="result-display">
      <div className="moves-comparison">
        <div className="move-display player-move">
          <div className="move-icon">{movimentoJogador.emoji}</div>
          <div className="move-label">Você</div>
        </div>
        
        <div className="vs-divider">
          <span className="vs-text">VS</span>
        </div>
        
        <div className="move-display computer-move">
          <div className="move-icon computer-icon">{movimentoComputador.emoji}</div>
          <div className="move-label">Computador</div>
        </div>
      </div>
      
      <div className={`result-message ${resultado}`}>
        <span className="result-text">{mensagemResultado}</span>
      </div>
    </div>
  );
};

export default ResultDisplay;

