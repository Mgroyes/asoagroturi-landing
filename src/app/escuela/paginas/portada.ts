import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RUTA, fechaLarga, sinTildes } from '../contenido';
import { MESES } from '../datos/programa';
import { Mes } from '../modelos';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-portada',
  imports: [RouterLink],
  templateUrl: './portada.html',
})
export class Portada {
  protected readonly perfil = inject(PerfilService);
  private readonly fragmento = toSignal(inject(ActivatedRoute).fragment);

  protected readonly fechaLarga = fechaLarga;
  protected readonly busqueda = signal('');
  /** Meses que la persona abrió o cerró a mano. */
  private readonly tocados = signal<Record<string, boolean>>({});

  protected readonly meses = computed(() => {
    const hechas = this.perfil.perfil()?.hechas ?? {};
    const palabras = sinTildes(this.busqueda().trim()).split(/\s+/).filter(Boolean);
    return MESES.map((mes) => {
      const lecciones = mes.lecciones
        .map((l, i) => ({ ...l, dia: i + 1, hecha: !!hechas[l.slug] }))
        .filter((l) => {
          const texto = sinTildes(l.titulo) + ' ' + l.busca;
          return palabras.every((p) => texto.includes(p));
        });
      const cuantas = mes.lecciones.filter((l) => hechas[l.slug]).length;
      const siguiente = mes.lecciones.findIndex((l) => !hechas[l.slug]);
      return {
        mes,
        lecciones,
        cuantas,
        completo: cuantas === mes.lecciones.length,
        destino: mes.lecciones[Math.max(siguiente, 0)].slug,
        boton:
          siguiente < 0
            ? 'Repasar el mes'
            : cuantas
              ? `Continuar · día ${siguiente + 1}`
              : 'Empezar el mes',
      };
    }).filter((m) => m.lecciones.length);
  });

  protected readonly encontradas = computed(() =>
    this.meses().reduce((n, m) => n + m.lecciones.length, 0),
  );
  protected readonly mesesCompletos = computed(
    () =>
      MESES.filter((m) => m.lecciones.every((l) => this.perfil.perfil()?.hechas[l.slug])).length,
  );
  /** Primera lección pendiente del programa. */
  protected readonly proxima = computed(
    () => RUTA.find((u) => !this.perfil.perfil()?.hechas[u.leccion.slug]) ?? RUTA[0],
  );
  protected readonly ultimaMedicion = computed(() => this.perfil.perfil()?.mediciones.at(-1));

  protected abierto(mes: Mes): boolean {
    if (this.busqueda().trim()) return true;
    const pedido = this.fragmento();
    const inicial = MESES.some((m) => m.id === pedido) ? pedido : this.proxima().mes.id;
    return this.tocados()[mes.id] ?? mes.id === inicial;
  }

  protected alternar(mes: Mes): void {
    const abierto = this.abierto(mes);
    this.tocados.update((t) => ({ ...t, [mes.id]: !abierto }));
  }

  protected buscar(e: Event): void {
    this.busqueda.set((e.target as HTMLInputElement).value);
  }

  protected verResultados(e: Event): void {
    e.preventDefault();
    document.getElementById('programa')?.scrollIntoView({ behavior: 'smooth' });
  }
}
