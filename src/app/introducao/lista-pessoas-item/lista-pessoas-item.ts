import { Component, inject, input } from '@angular/core';
import { Pessoa } from '../models/pessoa';
import { Pessoas } from '../services/pessoas';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-pessoas-item',
  styleUrl: './lista-pessoas-item.scss',
  templateUrl: './lista-pessoas-item.html',
})
export class ListaPessoasItem {
  pessoa = input.required<Pessoa>();
  pessoasService = inject(Pessoas);

  deletarPessoa(){
    if(confirm('Tem certeza que quer eliminar essa pessoa?')) {
          this.pessoasService.deletar(this.pessoa().id);
    }
  }
}
