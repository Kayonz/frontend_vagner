import { Component, inject, OnInit } from '@angular/core';
import { ProdutoService } from '../../services/produto-service';
import { ProdutoModel } from '../../models/produtoModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produto-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './produto-component.html',
  styleUrls: ['./produto-component.css']
})
export class ProdutoComponent implements OnInit {

  private service = inject(ProdutoService);

  produtos: ProdutoModel[] = [];
  novoNome = '';
  novoPreco = '';
  novoDescricao = '';
  erro = '';
  sucesso = '';
  removido = '';

  loading = false;

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.loading = true;
    this.service.listar()
      .subscribe({
        next: d => {
          this.produtos = d;
          this.loading = false;
        },
        error: e => {
          this.erro = e.message;
          this.loading = false;
        }
      });
  }

  adicionar() {
    this.erro = '';
    const precoNum = Number(this.novoPreco);

    if (!this.novoNome.trim()) {
      this.erro = 'Informe o nome';
      return;
    }
    if (!this.novoDescricao.trim()) {
      this.erro = 'Informe a descrição';
      return;
    }
    if (Number.isNaN(precoNum) || precoNum < 0) {
      this.erro = 'Preço inválido';
      return;
    }

    const payload: ProdutoModel = {
      id: '',
      nome: this.novoNome,
      descricao: this.novoDescricao,
      preco: precoNum
    };

    this.loading = true;
    this.service.adicionar(payload).subscribe({
      next: (p) => {
        this.sucesso = `Produto ${p.nome} salvo com sucesso`;
        this.loading = false;
        this.novoNome = '';
        this.novoDescricao = '';
        this.novoPreco = '';
        this.carregar();

        setTimeout(() => this.sucesso = '', 3000);
      },
      error: (e: { message: string; }) => {
        this.erro = e.message || 'Falha ao salvar o produto.';
      }
    });
  }

  remover(id: string) {
    this.erro = '';
    this.loading = true;
    this.service.remover(id).subscribe({
      next: () => {
        this.removido = 'Produto removido com sucesso';
        this.loading = false;
        this.carregar();

        setTimeout(() => this.removido = '', 3000);
      },
      error: (e: { message: string }) => {
        this.erro = e.message || 'Falha ao remover o produto.';
        this.loading = false;
      }
    });
  }
}
