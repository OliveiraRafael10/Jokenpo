import './ScoreBoard.css';

const ScoreBoard = ({ pontuacaoJogador, pontuacaoComputador }) => {
  return (
    <div className="score-board">
      <div className="score-item">
        <span className="score-label">Você</span>
        <span className="score-value">{pontuacaoJogador}</span>
      </div>
      <div className="score-divider">VS</div>
      <div className="score-item">
        <span className="score-label">Computador</span>
        <span className="score-value">{pontuacaoComputador}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;

