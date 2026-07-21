import React,{useState, useEffect} from 'react';
import axios from 'axios';
import logo from './logo.svg';
import './App.css';

import Header from "./Components/Header"
import Navegacao from './Components/Navegacao';
import BarraPesquisa from './Components/BarraPesquisa';

function App() {
  const [produto, setProdutos]=useState([])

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
  return (

    
    <div className="App">
      <header style={{backgroundColor:"#232f3e",padding:'20px',color:'white'}}>
        <h1>
          🛒 Meu E-commerce (Spring Boot + React)
        </h1>
      </header>
      <Header></Header>
      <main style={{padding:"20px"}}>
        <h2> Vitrine de produtos</h2>
        <div style={{display:'flex', gap:"20px",flexWrap:"wrap",justifyContent:'center' }}>
          {produto.map((produto)=>(
            <div key={produto.id} style={{border:'1px solid #ddd', borderRadius:'8px', padding:'15px', width:'250px',boxShadow:'2px 2px 8px rgba(0,0,0,0.1)'}}>
              <img
                src={produto.urlImagem || "https://picsum.photos"} 
                alt={produto.nome} 
                style={{width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px'}}
              />
              <h3 style={{ margin: '10px 0 5px 0' }}>{produto.nome}</h3>
              <p style={{ color: '#666', fontSize: '14px', height: '40px', overflow: 'hidden' }}>{produto.descricao}</p>
              <p style={{ fontWeight: 'bold', color: '#B12704', fontSize: '18px' }}>R$ {produto.preco.toFixed(2)}</p>
              <p style={{ fontSize: '12px', color: '#007600' }}>Estoque: {produto.estoque} un.</p>
              <button style={{ backgroundColor: '#ffd814', border: '1px solid #fcd200', borderRadius: '100px', padding: '8px 15px', width: '100%', cursor: 'pointer', fontWeight: '500' }}>
                Adicionar ao Carrinho
              </button>
            </div>
          ))}
        </div>
      </main>
      
      
    </div>
  );
}

export default App;
