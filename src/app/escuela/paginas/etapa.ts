import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ETAPAS, PREGUNTAS_ETAPA } from '../datos/herramientas';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-etapa',
  imports: [RouterLink],
  template: `
    <section class="esc-hero esc-hero-corto">
      <div class="container">
        <h1>¿En qué momento está <span>su finca</span>?</h1>
        <p>
          Ocho preguntas para saber su etapa y qué mes del programa le conviene más. Sus respuestas
          se guardan solo en este dispositivo.
        </p>
      </div>
    </section>

    <section class="esc-leccion">
      <span class="esc-barra"><i [style.width.%]="avance()"></i></span>

      @if (etapa(); as e) {
        <div class="esc-resultado" role="status">
          <p>Etapa {{ resultado()! + 1 }} de 5</p>
          <h2>{{ e.titulo }}</h2>
          <p>{{ e.texto }}</p>
          <p><b>Recomendación:</b> {{ e.recomienda }}</p>
          <a routerLink="/escuela" [fragment]="e.mes" class="button button-dark">{{ e.boton }}</a>
        </div>
        <p class="esc-acciones">
          <button type="button" class="esc-secundario" (click)="repetir()">Repetir el quiz</button>
          @if (perfil.perfil()?.etapa) {
            <button type="button" class="esc-secundario" (click)="borrar()">
              Borrar mi resultado
            </button>
          }
        </p>
      } @else {
        <fieldset class="esc-pregunta esc-pregunta-grande">
          <legend>
            <small>Pregunta {{ respuestas().length + 1 }} de {{ preguntas.length }}</small>
            {{ preguntas[respuestas().length].pregunta }}
          </legend>
          @for (o of preguntas[respuestas().length].opciones; track o; let i = $index) {
            <button type="button" class="esc-opcion" (click)="responder(i + 1)">{{ o }}</button>
          }
        </fieldset>
        @if (respuestas().length) {
          <button type="button" class="esc-secundario" (click)="atras()">← Pregunta anterior</button>
        }
      }
    </section>
  `,
})
export class EtapaPagina {
  protected readonly perfil = inject(PerfilService);
  protected readonly preguntas = PREGUNTAS_ETAPA;

  protected readonly respuestas = signal<number[]>([]);
  /** Empieza con el resultado guardado; si se repite el quiz, vuelve a null. */
  protected readonly resultado = linkedSignal<number | null>(
    () => this.perfil.perfil()?.etapa?.etapa ?? null,
  );
  protected readonly etapa = computed(() => {
    const r = this.resultado();
    return r === null ? null : ETAPAS[r];
  });
  protected readonly avance = computed(() =>
    this.etapa() ? 100 : (this.respuestas().length / this.preguntas.length) * 100,
  );

  protected responder(valor: number): void {
    const r = [...this.respuestas(), valor];
    if (r.length < this.preguntas.length) {
      this.respuestas.set(r);
      return;
    }
    const promedio = r.reduce((a, b) => a + b, 0) / r.length;
    const etapa = Math.min(4, Math.max(0, Math.round(promedio) - 1));
    this.respuestas.set([]);
    this.resultado.set(etapa);
    this.perfil.guardarEtapa(etapa);
  }

  protected atras(): void {
    this.respuestas.update((r) => r.slice(0, -1));
  }

  protected repetir(): void {
    this.respuestas.set([]);
    this.resultado.set(null);
  }

  protected borrar(): void {
    this.perfil.guardarEtapa(null);
    this.repetir();
  }
}
