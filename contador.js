import React, { useState } from 'react';

const Contador = () => {

  const [count, setCount] = useState(0);

  // 2. Função de Incremento: Atualiza o estado 'count' somando 1
  const incrementarContador = () => {
    // 3. Incremento: Usa setCount para atualizar o valor
    setCount(count + 1);
  };

  // 4. Renderização: Exibe o valor do estado e um botão para chamar a função
  return (
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Exibe o valor atual do estado 'count' */}
      <h1>Contador de Cliques</h1>
      <p style={{ fontSize: '3em', margin: '20px 0' }}>
        **Contagem Atual:** {count}
      </p>
      
      {/* Botão que dispara a função incrementarContador no evento onClick */}
      <button 
        onClick={incrementarContador}
        style={{ padding: '10px 20px', fontSize: '1.2em', cursor: 'pointer' }}
      >
        **Clique aqui para Incrementar**
      </button>
    </div>
  );
};

export default Contador;