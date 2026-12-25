import { Routes } from '@angular/router';
import { Landing } from './landing/landing';

export const routes: Routes = [
  { path: '', component: Landing, title: 'Asoagroturí · El campo tiene futuro' },
  {
    path: 'escuela',
    loadChildren: () => import('./escuela/escuela.routes').then((m) => m.RUTAS_ESCUELA),
  },
  { path: '**', redirectTo: '' },
];
