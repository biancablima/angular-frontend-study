import { Component, inject, Signal } from '@angular/core';
import { ListaPessoasItem } from '../lista-pessoas-item/lista-pessoas-item';
import { Pessoa } from '../models/pessoa';
import { Pessoas } from '../services/pessoas';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ListaPessoasItem, RouterLink],
  selector: 'app-lista-pessoas',
  styleUrl: './lista-pessoas.scss',
  templateUrl: './lista-pessoas.html',
})
export class ListaPessoas {
  // um array de objetos: {}[]
  pessoasService = inject(Pessoas);

  lista!: Signal<Pessoa[]> ;
  
  //Para feedback mais rápido: Carregando...
  ngOnInit(){
    //setTimeout(() =>
    this.lista = this.pessoasService.obterTodos();
    //, 100);
  }
}
