export interface Pessoa {
    id: number;
    nome: string; 
    idade: number; 
    animalFavorito: string; 
    genero?: 'M' | 'F' | 'O';
    casado?: boolean;
}
