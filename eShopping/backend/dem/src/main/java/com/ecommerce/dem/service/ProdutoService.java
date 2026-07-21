package com.ecommerce.dem.service;

import com.ecommerce.dem.model.Produto;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class ProdutoService {

    private List<Produto> listaDeProdutos= new ArrayList<>(List.of(
        new Produto(1L, "Notebook Gamer","16GB RAM, SSD 512GB, RTX 3050",new BigDecimal("4500.00"),12, "https://unsplash.com"),
        new Produto(2L, "Mouse sem fio", "Mouse ergonômico vertical RGB", new BigDecimal("180.00"),50,"https://unsplash.com"),
        new Produto(3L, "Teclado mecânico","Switch Brown, Layout ABNT2", new BigDecimal("320.00"),25,"https://unsplash.com")
    ));

    public List<Produto> listarTodosOsProdutos(){
        return listaDeProdutos;
    };

    public Produto salvarProduto(Produto novoProduto){
        novoProduto.setId((long) (listaDeProdutos.size()+1));
        listaDeProdutos.add(novoProduto);
        return novoProduto;
    }
        
        
      
    
}
