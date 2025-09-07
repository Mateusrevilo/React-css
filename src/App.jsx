import React, { useState } from 'react';
import CardProduto from './CardProduto';

function App() {
  const [adicionado, setAdicionado] = useState(false);
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#f8f9fa'
    }}>
      <CardProduto
        nome="Camiseta React JS"
        preco={79.9}
        adicionado={adicionado}
        onAdicionar={() => setAdicionado(true)}
      />
    </div>
  );
}

export default App;
