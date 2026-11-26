import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Pessoa } from '../models/pessoa';
import { Pessoas } from '../services/pessoas';
import { Router } from '@angular/router';


@Component({
  imports: [FormsModule],
  selector: 'app-criar-pessoa',
  styleUrl: './criar-pessoa.scss',
  templateUrl: './criar-pessoa.html',
})
export class CriarPessoa {
  pessoasService = inject(Pessoas);
  router = inject(Router)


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
    //console.log('Pessoa submetida:', this.novaPessoa);
    this.pessoasService.criar(this.novaPessoa);
    this.router.navigateByUrl('/lista-pessoas');
  }
}
