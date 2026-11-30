import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
    FormGroup,
    FormControl,
    Validators,
    ReactiveFormsModule
} from '@angular/forms';

import { Alunos } from '../../introducao/services/alunos';

@Component({
    imports: [ReactiveFormsModule, RouterLink],
    selector: 'app-editar-aluno',
    styleUrl: './editar-aluno.scss',
    templateUrl: './editar-aluno.html',
})
export class EditarAluno {

    route = inject(ActivatedRoute);
    alunosService = inject(Alunos);
    router = inject(Router);

    alunoId = -1;

    form = new FormGroup({

        nome: new FormControl('', [
            Validators.required,
            Validators.minLength(2)
        ]),

        notaFinal: new FormControl(0, [
            Validators.required,
            Validators.min(0),
            Validators.max(20)
        ])

    });

    constructor() {

        this.alunoId = Number(
            this.route.snapshot.paramMap.get('id')
        );

        const aluno = this.alunosService.obterPorId(this.alunoId);

        if (!aluno) {
            this.router.navigateByUrl('/404');
            return;
        }

        this.form.patchValue({
            nome: aluno.nome,
            notaFinal: aluno.notaFinal
        });
    }

    submeter(): void {

        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        const valores = this.form.getRawValue();

        this.alunosService.atualizar({
            id: this.alunoId,
            nome: valores.nome!,
            notaFinal: valores.notaFinal!
        });

        this.router.navigateByUrl('/tarefa-02');
    }
}