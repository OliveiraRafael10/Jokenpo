import { useState, useEffect, useRef } from 'react';
import { MOVIMENTOS, pegarMovimentoAleatorio } from '../config/moves';
import { determinarVencedor, pegarMensagemResultado, RESULTADO_JOGO } from '../utils/gameLogic';
import MoveButton from './MoveButton';
import ScoreBoard from './ScoreBoard';
import ResultDisplay from './ResultDisplay';
import './Game.css';

const Game = () => {
  const [movimentoJogador, setMovimentoJogador] = useState(null);
  const [movimentoComputador, setMovimentoComputador] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [pontuacaoJogador, setPontuacaoJogador] = useState(0);
  const [pontuacaoComputador, setPontuacaoComputador] = useState(0);
  const [estaAnimando, setEstaAnimando] = useState(false);
  const [movimentoSelecionadoId, setMovimentoSelecionadoId] = useState(null);
  const [silabaAtual, setSilabaAtual] = useState('');
  const intervaloSilabasRef = useRef(null);
  const timeoutRef = useRef(null);

  // Carrega a pontuação salva
  useEffect(() => {
    const pontuacaoJogadorSalva = localStorage.getItem('jokenpo_pontuacaoJogador');
    const pontuacaoComputadorSalva = localStorage.getItem('jokenpo_pontuacaoComputador');
    
    if (pontuacaoJogadorSalva) {
      setPontuacaoJogador(parseInt(pontuacaoJogadorSalva, 10));
    }
    if (pontuacaoComputadorSalva) {
      setPontuacaoComputador(parseInt(pontuacaoComputadorSalva, 10));
    }
  }, []);

  // Salva a pontuação
  useEffect(() => {
    localStorage.setItem('jokenpo_pontuacaoJogador', pontuacaoJogador.toString());
    localStorage.setItem('jokenpo_pontuacaoComputador', pontuacaoComputador.toString());
  }, [pontuacaoJogador, pontuacaoComputador]);

  // Limpa os intervalos quando o componente é desmontado
  useEffect(() => {
    return () => {
      if (intervaloSilabasRef.current) {
        clearInterval(intervaloSilabasRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const aoSelecionarMovimento = (movimento) => {
    if (estaAnimando) return;

    // Limpa intervalos anteriores se existirem
    if (intervaloSilabasRef.current) {
      clearInterval(intervaloSilabasRef.current);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setMovimentoSelecionadoId(movimento.id);
    setMovimentoJogador(movimento);
    setMovimentoComputador(null);
    setResultado(null);
    setEstaAnimando(true);
    setSilabaAtual('JO');

    // Animação das sílabas: JO -> KEN -> PÔ!
    const silabas = ['JO', 'KEN', 'PÔ!'];
    let indiceSilaba = 0;

    intervaloSilabasRef.current = setInterval(() => {
      indiceSilaba++;
      if (indiceSilaba < silabas.length) {
        setSilabaAtual(silabas[indiceSilaba]);
      } else {
        if (intervaloSilabasRef.current) {
          clearInterval(intervaloSilabasRef.current);
          intervaloSilabasRef.current = null;
        }
      }
    }, 1000);

    // Depois de 3 segundos, mostra o resultado
    timeoutRef.current = setTimeout(() => {
      if (intervaloSilabasRef.current) {
        clearInterval(intervaloSilabasRef.current);
        intervaloSilabasRef.current = null;
      }
      
      const movimentoAleatorio = pegarMovimentoAleatorio();
      setMovimentoComputador(movimentoAleatorio);

      // Determina quem ganhou
      const resultadoJogo = determinarVencedor(movimento, movimentoAleatorio);
      setResultado(resultadoJogo);

      // Atualiza a pontuação
      if (resultadoJogo === RESULTADO_JOGO.VITORIA) {
        setPontuacaoJogador(anterior => anterior + 1);
      } else if (resultadoJogo === RESULTADO_JOGO.DERROTA) {
        setPontuacaoComputador(anterior => anterior + 1);
      }

      setEstaAnimando(false);
      setSilabaAtual('');
      timeoutRef.current = null;
    }, 3000);
  };

  const reiniciarJogo = () => {
    // Limpa os intervalos e timeouts
    if (intervaloSilabasRef.current) {
      clearInterval(intervaloSilabasRef.current);
      intervaloSilabasRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setMovimentoJogador(null);
    setMovimentoComputador(null);
    setResultado(null);
    setMovimentoSelecionadoId(null);
    setEstaAnimando(false);
    setSilabaAtual('');
  };

  const reiniciarPlacar = () => {
    if (window.confirm('Tem certeza que deseja resetar o placar?')) {
      setPontuacaoJogador(0);
      setPontuacaoComputador(0);
      localStorage.removeItem('jokenpo_pontuacaoJogador');
      localStorage.removeItem('jokenpo_pontuacaoComputador');
    }
  };

  const mensagemResultado = resultado ? pegarMensagemResultado(resultado) : '';

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">✊ ✋ ✌️</h1>
        <h1 className="game-title">Jokenpô !</h1>
        <p className="game-subtitle">Escolha seu movimento e desafie o computador!</p>
      </div>

      <ScoreBoard pontuacaoJogador={pontuacaoJogador} pontuacaoComputador={pontuacaoComputador} />

      {(movimentoJogador || movimentoComputador) && (
        <ResultDisplay
          movimentoJogador={movimentoJogador}
          movimentoComputador={movimentoComputador}
          resultado={resultado}
          mensagemResultado={mensagemResultado}
        />
      )}

      <div className="moves-container">
        {MOVIMENTOS.map((movimento) => (
          <MoveButton
            key={movimento.id}
            movimento={movimento}
            aoClicar={aoSelecionarMovimento}
            desabilitado={estaAnimando}
            estaSelecionado={movimentoSelecionadoId === movimento.id}
          />
        ))}
      </div>

      <div className="game-actions">
        {(movimentoJogador || movimentoComputador) && (
          <button className="reset-button" onClick={reiniciarJogo}>
            Jogar Novamente
          </button>
        )}
        <button className="reset-score-button" onClick={reiniciarPlacar}>
          Resetar Placar
        </button>
      </div>

      {estaAnimando && (
        <div className="thinking-overlay">
          <div className="syllable-display">
            <span className="syllable-text">{silabaAtual}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Game;

