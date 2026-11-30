import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Aluno } from '../../introducao/models/aluno';
import { Alunos } from '../../introducao/services/alunos';

@Component({
    imports: [FormsModule, RouterLink],
    selector: 'app-criar-aluno',
    styleUrl: './criar-aluno.scss',
    templateUrl: './criar-aluno.html',
})
export class CriarAluno {

    alunosService = inject(Alunos);
    router = inject(Router);

    novoAluno: Aluno = {
        id: -1,
        nome: '',
        notaFinal: 0
    };

    submeter(form: NgForm): void {

        if (form.invalid) {
            form.control.markAllAsTouched();
            return;
        }

        this.alunosService.criar(this.novoAluno);

        this.router.navigateByUrl('/tarefa-02');
    }
}