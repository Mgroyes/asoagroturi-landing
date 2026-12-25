import { Component, input, signal } from '@angular/core';
import { BloqueGlosario } from '../modelos';

@Component({
  selector: 'esc-glosario',
  template: `
    <div class="esc-glosario">
      @for (t of bloque().terminos; track t.termino; let i = $index) {
        <button type="button" [attr.aria-expanded]="!!abiertos()[i]" (click)="alternar(i)">
          <b>{{ t.termino }}</b>
          <span>{{ abiertos()[i] ? t.definicion : 'Toque para ver' }}</span>
        </button>
      }
    </div>
  `,
})
export class Glosario {
  readonly bloque = input.required<BloqueGlosario>();
  protected readonly abiertos = signal<Record<number, boolean>>({});

  protected alternar(i: number): void {
    this.abiertos.update((a) => ({ ...a, [i]: !a[i] }));
  }
}
