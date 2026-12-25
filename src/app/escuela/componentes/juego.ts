import { Component, computed, input, signal } from '@angular/core';
import { BloqueJuego } from '../modelos';

@Component({
  selector: 'esc-juego',
  template: `
    <div class="esc-herramienta">
      <h3>{{ bloque().titulo }}</h3>
      <p>{{ bloque().nota }}</p>
      <ul class="esc-juego">
        @for (c of bloque().casos; track $index; let i = $index) {
          <li
            [class.bien]="respuestas()[i] === c.respuesta"
            [class.mal]="respuestas()[i] && respuestas()[i] !== c.respuesta"
          >
            <span>{{ c.texto }}</span>
            <div>
              @for (o of bloque().opciones; track o.v) {
                <button
                  type="button"
                  [class.elegida]="respuestas()[i] === o.v"
                  [disabled]="!!respuestas()[i]"
                  (click)="responder(i, o.v)"
                >
                  {{ o.t }}
                </button>
              }
            </div>
          </li>
        }
      </ul>
      <p class="esc-cuenta" aria-live="polite">{{ mensaje() }}</p>
    </div>
  `,
})
export class Juego {
  readonly bloque = input.required<BloqueJuego>();
  protected readonly respuestas = signal<Record<number, string>>({});

  protected readonly mensaje = computed(() => {
    const casos = this.bloque().casos;
    const r = this.respuestas();
    const bien = casos.filter((c, i) => r[i] === c.respuesta).length;
    let texto = `${bien} de ${casos.length} correctas`;
    if (Object.keys(r).length === casos.length) {
      texto += bien === casos.length ? ' · ¡Perfecto!' : ' · Revise las marcadas en rojo';
    }
    return texto;
  });

  protected responder(i: number, v: string): void {
    this.respuestas.update((r) => ({ ...r, [i]: v }));
  }
}
