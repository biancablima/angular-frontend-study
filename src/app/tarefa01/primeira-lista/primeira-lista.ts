import { Component } from '@angular/core';
import { ItemEspecial } from '../item-especial/item-especial';


@Component({
  imports: [ItemEspecial],
  selector: 'app-primeira-lista',
  styleUrl: './primeira-lista.scss',
  templateUrl: './primeira-lista.html',
})
export class PrimeiraLista {
  minhaCor1 = 'Preto';
  minhaCor2 = 'Azul';
  minhaEspecial1 = 'Bege';
  minhaEspecial2 = 'Amarelo';

  mapaCores: Record<string, string> = { // verde e lilás são sempre iguais
    'Preto': 'black',
    'Azul': 'blue',
    'Bege': '#c4ab8c',
    'Amarelo': '#fbc439'
  };

  selecionarCor(nome: string): string {
    return this.mapaCores[nome] ?? 'inherit';
  }
}
