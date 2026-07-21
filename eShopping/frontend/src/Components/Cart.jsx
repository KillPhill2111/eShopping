import React from 'react';

function Cart({ carrinho, removerDoCarrinho, calcularTotal, finalizarPedido }) {
  return (
    <aside style={{ flex: 1, borderLeft: '2px solid #eee', paddingLeft: '20px', minWidth: '300px', backgroundColor: '#f7f7f7', borderRadius: '8px', padding: '15px', height: 'fit-content' }}>
      <h2>Seu Carrinho</h2>
      {carrinho.length === 0 ? (
        <p style={{ color: '#666' }}>O carrinho está vazio.</p>
      ) : (
        <div>
          {carrinho.map((item) => (
            <div key={item.id} style={{ borderBottom: '1px solid #ddd', padding: '10px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: '14px' }}>{item.nome}</h4>
                <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
                  {item.quantidadeAdicionada}x R$ {item.preco.toFixed(2)}
                </p>
              </div>
              <button 
                onClick={() => removerDoCarrinho(item.id)}
                style={{ backgroundColor: '#cc0c39', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer', fontSize: '12px' }}
              >
                -
              </button>
            </div>
          ))}
          
          <div style={{ marginTop: '20px', borderTop: '2px solid #ddd', paddingTop: '15px' }}>
            <h3 style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Total:</span>
              <span style={{ color: '#B12704' }}>R$ {calcularTotal().toFixed(2)}</span>
            </h3>
            <button 
              onClick={finalizarPedido}
              style={{ backgroundColor: '#a8e6cf', border: '1px solid #81c784', borderRadius: '4px', padding: '12px', width: '100%', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px' }}
            >
              Fechar Pedido
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Cart;
