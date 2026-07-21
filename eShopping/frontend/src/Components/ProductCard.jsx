import React from 'react';

function ProductCard({produto, adicionarAoCarrinho}){
    return (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', width: '230px', boxShadow: '2px 2px 8px rgba(0,0,0,0.05)' }}>
      <img src={produto.urlImagem} alt={produto.nome} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '4px' }} />
      <h3 style={{ margin: '10px 0 5px 0', fontSize: '16px' }}>{produto.nome}</h3>
      <p style={{ color: '#666', fontSize: '12px', height: '35px', overflow: 'hidden' }}>{produto.descricao}</p>
      <p style={{ fontWeight: 'bold', color: '#B12704', fontSize: '16px' }}>R$ {produto.preco.toFixed(2)}</p>
      <p style={{ fontSize: '12px', color: produto.estoque > 0 ? '#007600' : 'red' }}>
        {produto.estoque > 0 ? `Estoque: ${produto.estoque} un.` : 'Fora de Estoque'}
      </p>
      <button 
        onClick={() => adicionarAoCarrinho(produto)}
        style={{ backgroundColor: '#ffd814', border: '1px solid #fcd200', borderRadius: '100px', padding: '8px 15px', width: '100%', cursor: 'pointer', fontWeight: '500', marginTop: '10px' }}
      >
        Adicionar ao Carrinho
      </button>
    </div>
    )
}

export default ProductCard