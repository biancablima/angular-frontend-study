// serviço da tarefa 03

import { Service } from '@angular/core';
import { Aluno } from '../../introducao/models/aluno';

@Service()
export class Alunos {
  private lista: Aluno[] = [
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
  ];

  obterTodos(): Aluno[] {
    return [...this.lista];
  }
}