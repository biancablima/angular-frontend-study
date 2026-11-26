import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Pessoa } from '../models/pessoa';


@Component({
  imports: [FormsModule],
  selector: 'app-criar-pessoa',
  styleUrl: './criar-pessoa.scss',
  templateUrl: './criar-pessoa.html',
})
export class CriarPessoa {
  novaPessoa: Pessoa = {
    id: -1,
    nome: '',
    idade: 0,
    animalFavorito: '',
    genero: undefined,
    casado: false
    };

  submeter(form: NgForm): void {
    if(form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    console.log('Pessoa submetida:', this.novaPessoa);
  }
}
