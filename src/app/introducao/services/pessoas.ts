import { Service, Signal, signal } from '@angular/core';
import { Pessoa } from '../models/pessoa';


@Service()
export class Pessoas {
    private lista = signal<Pessoa[]>([
        {
            id: 1,
            nome: 'Gerónimo',
            idade: 120,
            animalFavorito: 'Elefante',
            genero: 'O'
        },
        {
            id: 2,
            nome: 'Bianca',
            idade: 35,
            animalFavorito: 'Gato',
            genero: 'F'
        },
        {
            id: 3,
            nome: 'Zé das Coves',
            idade: 30,
            animalFavorito: 'cachorro'
        },
        {
            id: 4,
            nome: 'Rony',
            idade: 12,
            animalFavorito: 'Rato',
            genero: 'M'
        }
    ]);

    obterTodos(): Signal<Pessoa[]> {
        return this.lista.asReadonly();
    }

    criar(pessoa: Pessoa): void {
        const maiorId = this.lista().reduce((maior, p) => p.id > maior ? p.id : maior, 0);
        pessoa.id = maiorId + 1;
        this.lista.update((atuais) => [...atuais, pessoa]);
    }

    deletar(id: number): void {
        //this.lista = this.lista.filter(p => p.id !== id); // uma função que retorna apenas 1 parametro
        this.lista.update( (atuais) => atuais.filter((p) => p.id !== id));
    }
}
