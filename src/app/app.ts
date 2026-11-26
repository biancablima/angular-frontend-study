import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { PrimeiroComponente } from './primeiro-componente/primeiro-componente';
import { PessoaC } from './introducao/pessoa-c/pessoa-c';
import { PrimeiraLista } from './tarefa01/primeira-lista/primeira-lista';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref, PrimeiroComponente, PessoaC, PrimeiraLista, RouterLinkWithHref, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('primeiro-projeto');
  
  
}
