import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { Calculadora } from '../componentes/calculadora';
import { Glosario } from '../componentes/glosario';
import { Juego } from '../componentes/juego';
import { Lista } from '../componentes/lista';
import { Quiz } from '../componentes/quiz';
import { RUTA, cargarLeccion, ubicar } from '../contenido';
import { Leccion } from '../modelos';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-leccion',
  imports: [RouterLink, Calculadora, Glosario, Juego, Lista, Quiz],
  templateUrl: './leccion.html',
})
export class LeccionPagina {
  protected readonly perfil = inject(PerfilService);
  private readonly router = inject(Router);

  /** Viene de la dirección: /escuela/:slug */
  readonly slug = input.required<string>();

  protected readonly leccion = signal<Leccion | null>(null);
  protected readonly fallo = signal(false);
  protected readonly lugar = computed(() => ubicar(this.slug()));
  protected readonly aprendida = computed(() => this.perfil.aprendida(this.slug()));
  protected readonly mesCompleto = computed(() => {
    const mes = this.lugar()?.mes;
    return !!mes && mes.lecciones.every((l) => this.perfil.aprendida(l.slug));
  });
  private readonly posicion = computed(() =>
    RUTA.findIndex((u) => u.leccion.slug === this.slug()),
  );
  protected readonly anterior = computed(() => RUTA[this.posicion() - 1]?.leccion);
  protected readonly siguiente = computed(() =>
    this.posicion() < 0 ? undefined : RUTA[this.posicion() + 1]?.leccion,
  );

  constructor() {
    const titulo = inject(Title);
    effect((alCambiar) => {
      const slug = this.slug();
      let vigente = true;
      alCambiar(() => (vigente = false));

      this.leccion.set(null);
      this.fallo.set(false);
      titulo.setTitle(`${this.lugar()?.leccion.titulo ?? 'Lección no encontrada'} · Asoagroturí`);
      cargarLeccion(slug).then(
        (l) => vigente && this.leccion.set(l),
        () => vigente && this.fallo.set(true),
      );
    });
  }

  /** Los enlaces internos escritos dentro del texto navegan sin recargar la página. */
  protected abrirEnlace(e: Event): void {
    const enlace = (e.target as HTMLElement).closest('a');
    const destino = enlace?.getAttribute('href');
    if (destino?.startsWith('/escuela')) {
      e.preventDefault();
      this.router.navigateByUrl(destino);
    }
  }

  protected recargar(): void {
    location.reload();
  }
}
