import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Produto } from 'src/app/models/Produtos.model';
import { ProdutoService } from 'src/app/produto.service';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})

export class CadastroProdutoComponent implements OnInit{
  
  public produto: Produto = new Produto(0,"","","",0);
  
  constructor(private _produtoService:ProdutoService, private _router: Router) { }

  ngOnInit():void {
  }
  
  cadastrarProdutos():void{
    this._produtoService.cadastrarProduto(this.produto).subscribe(
      produto => {
        this.produto = new Produto(0,"","","",0);
        alert("Cadastro feito com sucesso !");

      },
      err => {
        alert("Erro ao Cadastrar !")
      }
    );

    this._router.navigate(["restrito/lista"]);
  }
}
