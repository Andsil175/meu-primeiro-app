import React, { useState } from 'react';
import './Contador.css'; 
const Contador: React.FC = () => {
  const [contagem, setContagem] = useState<number>(0);
  const incrementar = () => {
    setContagem(contagemAnterior => contagemAnterior + 1);
  };
  const decrementar = () => {
    setContagem(contagemAnterior => contagemAnterior - 1);
  };
  const resetar = () => {
    setContagem(0); 
  };
  return (
    <div className="contador-container">
      <h1>Contador Interativo</h1>
      <p className="contador-valor">{contagem}</p>
      <div className="contador-botoes">
        <button onClick={incrementar}>Incrementar (+)</button>
        <button onClick={decrementar}>Decrementar (-)</button>
        <button onClick={resetar}>Resetar</button>
      </div>
    </div>
  );
};
export default Contador;
