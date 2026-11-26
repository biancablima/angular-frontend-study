import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-primeiro-componente',
  styleUrl: './primeiro-componente.scss',
  templateUrl: './primeiro-componente.html',
})
export class PrimeiroComponente {
  meuNome = 'Bianca';
  mensagem = 'Eu adoro gatos!🐈';
  imagem = 'https://images.pexels.com/photos/36318915/pexels-photo-36318915.jpeg';
  
  botaoDesativado = true;
  pCorTexto = '#624545';
  pCorFundo = '#e4d1d1';

  mostrarMensagem(){
    alert('Obrigado por ter clicado!')

    this.meuNome = 'Bia';
    this.botaoDesativado = false;
    this.pCorTexto = '#e4d1d1';
    this.pCorFundo = '#624545';
  }
}
