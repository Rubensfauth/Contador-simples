import { useState } from "react";
import "./Contador.css";

function Contador() {
  // Estado do contador começando em 0
  const [contador, setContador] = useState(0);

  // Função para incrementar o contador
  const incrementar = () => {
    setContador(contador + 1);
  };

  // Função para decrementar o contador
  const decrementar = () => {
    setContador(contador - 1);
  };

  return (
    <div id="contador-container">
      <div className="contador-card">
        <h1 className="titulo-contador">Contador Simples</h1>

        <div id="numero-contador">{contador}</div>

        <div className="botoes-container">
          <button
            id="btn-decrementar"
            className="btn btn-contador btn-decrementar"
            onClick={decrementar}
          >
            Decrementar
          </button>

          <button
            id="btn-incrementar"
            className="btn btn-contador btn-incrementar"
            onClick={incrementar}
          >
            Incrementar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contador;
