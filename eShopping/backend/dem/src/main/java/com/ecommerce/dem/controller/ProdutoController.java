package com.ecommerce.dem.controller;

import com.ecommerce.dem.model.Produto;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;


@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins="*")
public class ProdutoController {
    
    @GetMapping
    public List<Produto>listarProdutos(){
        Produto p1 = new Produto(1L, "Notebook Gamer","16GB RAM, SSD 512GB, RTX 3050",new BigDecimal("4500,00"),12, "https://b2b.lojaasus.com.br/media/catalog/product/p/r/principal_01-_g615__1_1.png?quality=90&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:");
        Produto p2=new Produto(2L, "Mouse sem fio", "Mouse ergonômico vertical RGB", new BigDecimal("180,00"),50,"https://http2.mlstatic.com/D_NQ_NP_2X_773232-MLB112152492185_052026-F.webp");
        Produto p3= new Produto(3L, "Teclado mecânico","Switch Brown, Layout ABNT2", new BigDecimal("320.00"),25,"https://http2.mlstatic.com/D_NQ_NP_2X_848860-MLA80139589353_102024-F.webp");
        
        return Arrays.asList(p1,p2,p3);
    }
}
