import { ViewportScroller } from '@angular/common';
import { Component, ViewEncapsulation, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // Los estilos de app.css sirven para todas las páginas, no solo para este componente.
  encapsulation: ViewEncapsulation.None,
})
export class App {
  constructor() {
    // Al saltar a una sección, deja libre el alto del encabezado fijo.
    inject(ViewportScroller).setOffset(() => [
      0,
      document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0,
    ]);

    // Al cambiar de página, abre arriba de inmediato (sin la animación de desplazamiento).
    let paginaAnterior = '';
    inject(Router).events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      const pagina = e.urlAfterRedirects.split('#')[0];
      if (paginaAnterior && pagina !== paginaAnterior) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      paginaAnterior = pagina;
    });
  }
}
