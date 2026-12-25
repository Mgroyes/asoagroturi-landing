import { Component, ElementRef, computed, inject, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fechaLarga, ubicar } from '../contenido';
import { DIMENSIONES } from '../datos/herramientas';
import { Medicion } from '../modelos';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-indicador',
  imports: [RouterLink],
  templateUrl: './indicador.html',
})
export class IndicadorPagina {
  protected readonly perfil = inject(PerfilService);
  private readonly pagina = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly dimensiones = DIMENSIONES;
  protected readonly escala = ['Nunca', 'A veces', 'Casi siempre', 'Siempre'];
  protected readonly fechaLarga = fechaLarga;

  /** «eco-0» → 0 a 3 */
  protected readonly respuestas = signal<Record<string, number>>({});
  protected readonly intento = signal(false);
  protected readonly medicion = linkedSignal<Medicion | null>(
    () => this.perfil.perfil()?.mediciones.at(-1) ?? null,
  );

  protected readonly faltan = computed(() => 20 - Object.keys(this.respuestas()).length);

  protected readonly nivel = computed(() => {
    const t = this.medicion()?.total ?? 0;
    if (t >= 70)
      return {
        nombre: 'Sostenible',
        clase: 'bien',
        texto: 'Su finca está en buen equilibrio. Siga midiendo para mantenerla.',
      };
    if (t >= 40)
      return {
        nombre: 'En camino',
        clase: '',
        texto: 'Va por buen camino. Fortalezca su dimensión más débil.',
      };
    return {
      nombre: 'En riesgo',
      clase: 'mal',
      texto:
        'Hay riesgos importantes. Empiece por la dimensión más baja: pequeños pasos hacen la diferencia.',
    };
  });

  /** Dimensión con menor puntaje y sus lecciones recomendadas. */
  protected readonly masBaja = computed(() => {
    const p = this.medicion()?.puntajes;
    if (!p) return null;
    const d = [...DIMENSIONES].sort((a, b) => p[a.id] - p[b.id])[0];
    return {
      nombre: d.nombre.toLowerCase(),
      lecciones: d.lecciones.map((s) => ({ slug: s, titulo: ubicar(s)?.leccion.titulo ?? s })),
    };
  });

  protected readonly comparacion = computed(() => {
    const m = this.medicion();
    const historial = this.perfil.perfil()?.mediciones ?? [];
    const anterior = historial.filter((x) => m && x.fecha < m.fecha).at(-1);
    if (!m || !anterior) return '';
    const dif = m.total - anterior.total;
    return `Medición anterior (${fechaLarga(anterior.fecha)}): ${anterior.total} · ${
      dif >= 0 ? 'subió' : 'bajó'
    } ${Math.abs(dif)} puntos`;
  });

  protected responder(id: string, valor: number): void {
    this.respuestas.update((r) => ({ ...r, [id]: valor }));
  }

  protected enviar(e: Event): void {
    e.preventDefault();
    this.intento.set(true);
    if (this.faltan()) {
      for (const d of DIMENSIONES) {
        const i = d.preguntas.findIndex((_, n) => this.respuestas()[`${d.id}-${n}`] === undefined);
        if (i >= 0) {
          document
            .getElementById(`${d.id}-${i}`)
            ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
          return;
        }
      }
    }
    const puntajes: Record<string, number> = {};
    for (const d of DIMENSIONES) {
      const suma = d.preguntas.reduce((s, _, n) => s + this.respuestas()[`${d.id}-${n}`], 0);
      puntajes[d.id] = Math.round((suma / 12) * 100);
    }
    const total = Math.round(
      Object.values(puntajes).reduce((a, b) => a + b, 0) / DIMENSIONES.length,
    );
    const m: Medicion = { puntajes, total, fecha: Date.now() };
    this.medicion.set(m);
    this.perfil.agregarMedicion(m);
    this.pagina.nativeElement.scrollIntoView();
  }

  protected volverAMedir(): void {
    this.respuestas.set({});
    this.intento.set(false);
    this.medicion.set(null);
  }

  protected borrar(): void {
    this.perfil.borrarMediciones();
    this.volverAMedir();
  }
}
