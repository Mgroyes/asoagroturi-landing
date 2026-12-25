import { Routes } from '@angular/router';
import { Escuela } from './escuela';
import { CertificadoPagina } from './paginas/certificado';
import { EtapaPagina } from './paginas/etapa';
import { IndicadorPagina } from './paginas/indicador';
import { LeccionPagina } from './paginas/leccion';
import { Portada } from './paginas/portada';

export const RUTAS_ESCUELA: Routes = [
  {
    path: '',
    component: Escuela,
    children: [
      { path: '', component: Portada, title: 'Escuela de la finca · Asoagroturí' },
      { path: 'mi-etapa', component: EtapaPagina, title: '¿En qué momento está su finca? · Asoagroturí' },
      { path: 'indicador', component: IndicadorPagina, title: 'Indicador de sostenibilidad · Asoagroturí' },
      { path: 'certificado/:id', component: CertificadoPagina, title: 'Su certificado · Asoagroturí' },
      // Debe ir de última: atiende cualquier otra dirección como una lección.
      { path: ':slug', component: LeccionPagina },
    ],
  },
];
