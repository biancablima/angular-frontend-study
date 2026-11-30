import { Component, inject, Signal } from '@angular/core';
import { Aluno } from '../../introducao/models/aluno';
import { Alunos } from '../../introducao/services/alunos';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-alunos',
  styleUrl: './lista-alunos.scss',
  templateUrl: './lista-alunos.html',
})
export class ListaAlunos {

  alunosService = inject(Alunos);

  lista!: Signal<Aluno[]>;

  ngOnInit() {
    this.lista = this.alunosService.obterTodos();
  }

  get quantidadeAlunos(): number {
    return this.lista().length;
  }

  get notaMaisAlta(): number {
    return this.lista().length
      ? Math.max(...this.lista().map(aluno => aluno.notaFinal))
      : 0;
  }

  get notaMaisBaixa(): number {
    return this.lista().length
      ? Math.min(...this.lista().map(aluno => aluno.notaFinal))
      : 0;
  }

  get mediaNotas(): number {
    if (this.lista().length === 0) {
      return 0;
    }

    const soma = this.lista().reduce(
      (total, aluno) => total + aluno.notaFinal, 0
    );

    return soma / this.lista().length;
  }

  deletarAluno(aluno: Aluno): void {

    const confirmar = confirm(
      `Tens a certeza de que desejas eliminar ${aluno.nome}?`
    );

    if (confirmar) {
      this.alunosService.deletar(aluno.id);
    }
  }
}