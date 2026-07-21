import React from "react"
import Navegacao from "../Components/Navegacao"
import BarraPesquisa  from "../Components/BarraPesquisa"

function Header({totalItens}){

    return(
        <header className="main-header">
            <div className="logo">
                <img src="../../public/img/eShop-logo.jpg" alt="" />
                <h1>🛒 eShopping- Import</h1>     
                <div style={{fontSize:'18px', fontWeight:'bold'}}>
                    Itens no carrinho:{totalItens}
                </div>          
            </div>
                        
            <Navegacao></Navegacao>
            <BarraPesquisa></BarraPesquisa>
            
        </header>
    )
}

export default Header