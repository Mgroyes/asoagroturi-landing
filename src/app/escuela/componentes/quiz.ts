import { Component, computed, inject, input, output, signal } from '@angular/core';
import { BloqueQuiz } from '../modelos';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-quiz',
  template: `
    <div class="esc-quiz">
      <div class="esc-quiz-top">
        <b>Póngase a prueba</b>
        <span aria-live="polite">{{ aciertos() }} de {{ bloque().preguntas.length }} correctas</span>
      </div>

      @for (p of bloque().preguntas; track $index; let q = $index) {
        <fieldset class="esc-pregunta">
          <legend>{{ q + 1 }}. {{ p.pregunta }}</legend>
          @for (o of p.opciones; track $index; let i = $index) {
            <button
              type="button"
              class="esc-opcion"
              [class.bien]="respondida(q) && i === p.correcta"
              [class.mal]="respuestas()[q] === i && i !== p.correcta"
              [disabled]="respondida(q)"
              (click)="responder(q, i)"
            >
              {{ o }}
            </button>
          }
          <p class="esc-explica" aria-live="polite">
            @if (respondida(q)) {
              <b>{{ respuestas()[q] === p.correcta ? 'Correcto.' : 'No es esa.' }}</b>
              {{ p.explica }}
            }
          </p>
        </fieldset>
      }

      @if (completo()) {
        <p class="esc-logro" role="status">
          @if (perfil.perfil()) {
            ¡Lección aprendida! Su avance quedó guardado en este dispositivo.
          } @else {
            ¡Lección aprendida! Escriba su nombre y celular para guardar su avance.
          }
        </p>
      }
    </div>
  `,
})
export class Quiz {
  protected readonly perfil = inject(PerfilService);
  readonly bloque = input.required<BloqueQuiz>();
  readonly terminado = output<void>();

  protected readonly respuestas = signal<Record<number, number>>({});
  protected readonly aciertos = computed(
    () => this.bloque().preguntas.filter((p, i) => this.respuestas()[i] === p.correcta).length,
  );
  protected readonly completo = computed(
    () => Object.keys(this.respuestas()).length === this.bloque().preguntas.length,
  );

  protected respondida(q: number): boolean {
    return this.respuestas()[q] !== undefined;
  }

  protected responder(q: number, opcion: number): void {
    this.respuestas.update((r) => ({ ...r, [q]: opcion }));
    if (this.completo()) this.terminado.emit();
  }
}
