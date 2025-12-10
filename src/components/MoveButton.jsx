import './MoveButton.css';

const MoveButton = ({ movimento, aoClicar, desabilitado, estaSelecionado }) => {
  return (
    <button
      className={`move-button ${estaSelecionado ? 'selected' : ''}`}
      onClick={() => aoClicar(movimento)}
      disabled={desabilitado}
      style={{
        '--move-color': movimento.cor,
        '--move-gradient': movimento.gradiente
      }}
    >
      <span className="move-emoji">{movimento.emoji}</span>
      <span className="move-name">{movimento.nome}</span>
    </button>
  );
};

export default MoveButton;

