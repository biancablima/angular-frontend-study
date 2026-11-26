import { Component, input, Input, InputSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pessoa-c',
  styleUrl: './pessoa-c.scss',
  templateUrl: './pessoa-c.html',
})
export class PessoaC {
  //@Input({required:true}) nome = 'Sem Nome';
  //@Input() idade = 0;
  //@Input() animalFavorito = '';

  //nome = input('Sem Nome');
  //idade = input.required();
  //animalFavorito = input('', {alias: 'animal-favorito'});
  
  //nome: string = '';
  //nome: string | undefined;
  //nome?: string;
  //idade: number = 0;
  //animalFavorito: string = '';
  //animalFavorito: 'elefante' | 'cao' | 'gato' = 'gato';
  //arr: string[] = [];
  //arr: Array<string> = [];

  nome: InputSignal<string> = input<string>('Sem Nome');
  idade: InputSignal<number> = input.required<number>();
  animalFavorito: InputSignal<string> = input.required<string>({alias: 'animal-favorito'});
  
}
