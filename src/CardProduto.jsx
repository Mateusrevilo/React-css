import React, { useState } from 'react';
import styled from 'styled-components';

// Styled Components
const CardContainer = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 24px;
  max-width: 320px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: #fff;
`;

const ProductName = styled.h2`
  font-size: 1.4rem;
  margin: 0 0 12px 0;
`;

const ProductPrice = styled.p`
  font-size: 1.1rem;
  color: #333;
  margin: 0 0 20px 0;
`;

const AddButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  color: #fff;
  font-weight: bold;
  background-color: ${({ adicionado }) => (adicionado ? '#198754' : '#6c757d')};
  cursor: pointer;
  transition: background 0.2s;
`;

// CardProduto Component
const CardProduto = ({ nome, preco, adicionado, onAdicionar }) => (
  <CardContainer>
    <ProductName>{nome}</ProductName>
    <ProductPrice>Preço: R$ {preco.toFixed(2)}</ProductPrice>
    <AddButton adicionado={adicionado} onClick={onAdicionar}>
      {adicionado ? 'Adicionado!' : 'Adicionar ao carrinho'}
    </AddButton>
  </CardContainer>
);

// Exemplo de uso com dados estáticos
const App = () => {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
      <CardProduto
        nome="Camiseta React JS"
        preco={79.9}
        adicionado={adicionado}
        onAdicionar={() => setAdicionado(true)}
      />
    </div>
  );
};

export default App;
