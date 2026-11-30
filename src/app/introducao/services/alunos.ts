import { Service, Signal, signal } from '@angular/core';
import { Aluno } from '../models/aluno';

@Service()
export class Alunos {

    private lista = signal<Aluno[]>([
        { id: 1, nome: 'Ana', notaFinal: 8 },
        { id: 2, nome: 'Bruno', notaFinal: 9 },
        { id: 3, nome: 'Carla', notaFinal: 16 },
        { id: 4, nome: 'Diogo', notaFinal: 17 },
        { id: 5, nome: 'Eva', notaFinal: 18 },
        { id: 6, nome: 'Fábio', notaFinal: 19 },
        { id: 7, nome: 'Gabriela', notaFinal: 20 },
        { id: 8, nome: 'Hugo', notaFinal: 15 },
        { id: 9, nome: 'Inês', notaFinal: 16 },
        { id: 10, nome: 'João', notaFinal: 17 },
    ]);

    obterTodos(): Signal<Aluno[]> {
        return this.lista.asReadonly();
    }

    obterPorId(id: number): Aluno | undefined {
        return this.lista().find(a => a.id === id);
    }

    criar(aluno: Aluno): void {
        const maiorId = this.lista().reduce(
            (maior, a) => a.id > maior ? a.id : maior, 0
        );

        aluno.id = maiorId + 1;

        this.lista.update(atuais => [...atuais, aluno]);
    }

    atualizar(aluno: Aluno): void {
        this.lista.update(atuais =>
            atuais.map(a => a.id === aluno.id ? aluno : a)
        );
    }

    deletar(id: number): void {
        this.lista.update(atuais =>
            atuais.filter(a => a.id !== id)
        );
    }
}