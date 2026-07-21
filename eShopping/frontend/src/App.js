import React,{useState, useEffect} from 'react';
import axios from 'axios';
import logo from './logo.svg';
import './App.css';

import Header from "./Components/Header"
import Navegacao from './Components/Navegacao';
import BarraPesquisa from './Components/BarraPesquisa';
import ProductCard from './Components/ProductCard';
import Cart from './Components/Cart';

function App() {
  const [produtos, setProdutos]=useState([])
  const [carrinho, setCarrinho]=useState([])

  useEffect(()=>{
    buscarProdutos()
  },[])


  const buscarProdutos=async()=>{
    try{
      const resposta=await axios.get('http://localhost:8080/produtos')
      setProdutos(resposta.data)
    }catch(erro){
      console.error("Erro ao buscar os produtos da API JAVA", erro)
    }
  }

  const adicionarAoCarrinho = (produto) => {
    const itemExistente = carrinho.find(item => item.id === produto.id);
    if (itemExistente) {
      if (itemExistente.quantidadeAdicionada >= produto.estoque) {
        alert("Desculpe, limite de estoque atingido para este produto!");
        return;
      }
      setCarrinho(carrinho.map(item => 
        item.id === produto.id ? { ...item, quantidadeAdicionada: item.quantidadeAdicionada + 1 } : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidadeAdicionada: 1 }]);
    }
  };

    const removerDoCarrinho = (produtoId) => {
    const itemExistente = carrinho.find(item => item.id === produtoId);
    if (itemExistente.quantidadeAdicionada > 1) {
      setCarrinho(carrinho.map(item => 
        item.id === produtoId ? { ...item, quantidadeAdicionada: item.quantidadeAdicionada - 1 } : item
      ));
    } else {
      setCarrinho(carrinho.filter(item => item.id !== produtoId));
    }
  };
const calcularTotal = () => {
    return carrinho.reduce((total, item) => total + (item.preco * item.quantidadeAdicionada), 0);
  };

  const finalizarPedido = () => {
    alert("Compra finalizada! Integrando com o Backend Java...");
    setCarrinho([]);
  };

  const totalItensNoCarrinho = carrinho.reduce((acc, item) => acc + item.quantidadeAdicionada, 0);
  return (

   <div className="App">
      <Header totalItens={totalItensNoCarrinho} />

      <div style={{ display: 'flex', padding: '20px', gap: '20px' }}>
        <section style={{ flex: 3 }}>
          <h2>Vitrine de Produtos</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {produtos.map((produto) => (
              <ProductCard 
                key={produto.id} 
                produto={produto} 
                adicionarAoCarrinho={adicionarAoCarrinho} 
              />
            ))}
          </div>
        </section>

        <Cart 
          carrinho={carrinho} 
          removerDoCarrinho={removerDoCarrinho} 
          calcularTotal={calcularTotal} 
          finalizarPedido={finalizarPedido} 
        />
      </div>
    </div>
  );
}

export default App;
