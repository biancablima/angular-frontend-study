import { Routes } from '@angular/router';
import { PrimeiroComponente } from './primeiro-componente/primeiro-componente';
import { ListaPessoas } from './introducao/lista-pessoas/lista-pessoas';
import { PrimeiraLista } from './tarefa01/primeira-lista/primeira-lista';
import { NotFound } from './introducao/not-found/not-found';
import { ListaAlunos } from './tarefa02/lista-alunos/lista-alunos';
import { CriarPessoa } from './introducao/criar-pessoa/criar-pessoa';
import { EditarPessoa } from './introducao/editar-pessoa/editar-pessoa';
import { CriarAluno } from './tarefa04/criar-aluno/criar-aluno';
import { EditarAluno } from './tarefa04/editar-aluno/editar-aluno';

export const routes: Routes = [
    { path: 'home', component: PrimeiroComponente },
    { path: 'lista-pessoas', component: ListaPessoas },
    { path: 'criar-pessoa', component: CriarPessoa },
    { path: 'editar-pessoa/:id', component: EditarPessoa }, 

    { path: 'tarefa-01', component: PrimeiraLista },
    { path: 'tarefa-02', component: ListaAlunos },
    { path: 'criar-aluno', component: CriarAluno },
    { path: 'editar-aluno/:id', component: EditarAluno },

    { path:'', redirectTo: 'home', pathMatch: 'full'},
    { path: '**', component: NotFound },
    { path: '404', component: NotFound }
];
