import { Component, inject, Signal } from '@angular/core';
import { ListaPessoasItem } from '../lista-pessoas-item/lista-pessoas-item';
import { Pessoa } from '../models/pessoa';
import { Pessoas } from '../services/pessoas';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ListaPessoasItem, RouterLink],
  selector: 'app-lista-pessoas',
  styleUrl: './lista-pessoas.scss',
  templateUrl: './lista-pessoas.html',
})
export class ListaPessoas {
  // um array de objetos: {}[]
  pessoasService = inject(Pessoas);
  router = inject(Router);

  lista!: Signal<Pessoa[]> ;
  mensagemSucesso: string = '';
  
  //Para feedback mais rápido: Carregando...
  ngOnInit(){
    //setTimeout(() =>
    this.lista = this.pessoasService.obterTodos();
    //, 100);
  }

  // Para receber mensagem de feedback de sucesso da página de edição
  constructor(){
    const info = this.router.currentNavigation()?.extras.info as
        { pessoaAtualizadaId?: number } | undefined;

    const id = info?.pessoaAtualizadaId;

    if(id !== undefined){
        const pessoa = this.pessoasService.obterPorId(id);

        if(pessoa){
            this.mensagemSucesso =
                `${pessoa.nome} foi atualizado(a) com sucesso!`;
        }
    }
}

}
