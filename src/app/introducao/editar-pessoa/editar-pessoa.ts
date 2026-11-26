import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Pessoas } from '../services/pessoas';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Pessoa } from '../models/pessoa';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-editar-pessoa',
  styleUrl: './editar-pessoa.scss',
  templateUrl: './editar-pessoa.html',
})
export class EditarPessoa {
  route = inject(ActivatedRoute);
  pessoasService = inject(Pessoas);
  router = inject(Router);

  pessoaId = -1;

  form = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(2)]),
    idade: new FormControl(0, [Validators.required, Validators.min(0)]),
    animalFavorito: new FormControl(''),
    genero: new FormControl<Pessoa['genero']>(undefined),
    casado: new FormControl(false)
  });

  constructor() {
    this.pessoaId = Number(this.route.snapshot.paramMap.get('id'));
    const pessoa = this.pessoasService.obterPorId(this.pessoaId);
    if (!pessoa) {
      this.router.navigateByUrl('/404');
      return;
    }
    //console.log(pessoa);

    this.form.patchValue({
      nome: pessoa.nome,
      idade: pessoa.idade,
      animalFavorito: pessoa.animalFavorito,
      genero: pessoa.genero,
      casado: pessoa.casado
    });
  }

  submeter() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valores = this.form.getRawValue();

    this.pessoasService.atualizar({
      id: this.pessoaId,
      nome: valores.nome!,
      idade: valores.idade!,
      animalFavorito: valores.animalFavorito!,
      genero: valores.genero!,
      casado: valores.casado!
    });
    this.router.navigateByUrl('/lista-pessoas', {
      info: {
        pessoaAtualizadaId: this.pessoaId
      }
    });
  }

}
