import { Component, computed, inject, input } from '@angular/core';
import { BloqueLista } from '../modelos';
import { PerfilService } from '../perfil.service';

@Component({
  selector: 'esc-lista',
  template: `
    <div class="esc-herramienta">
      <h3>{{ bloque().titulo }}</h3>
      @if (bloque().nota) {
        <p>{{ bloque().nota }}</p>
      }
      <span class="esc-barra"><i [style.width.%]="(cuantas() / bloque().items.length) * 100"></i></span>
      <p class="esc-cuenta" aria-live="polite">
        {{ cuantas() }} de {{ bloque().items.length }}
        @if (cuantas() === bloque().items.length) {
          · ¡Muy bien!
        }
      </p>
      <ul class="esc-lista">
        @for (item of bloque().items; track $index; let i = $index) {
          <li>
            <label>
              <input type="checkbox" [checked]="!!marcas()[i]" (change)="marcar(i, $event)" />
              <span>{{ item }}</span>
            </label>
          </li>
        }
      </ul>
    </div>
  `,
})
export class Lista {
  private readonly perfil = inject(PerfilService);
  readonly bloque = input.required<BloqueLista>();

  protected readonly marcas = computed(
    () => this.perfil.perfil()?.listas[this.bloque().clave] ?? [],
  );
  protected readonly cuantas = computed(() => this.marcas().filter(Boolean).length);

  protected marcar(i: number, e: Event): void {
    const casilla = e.target as HTMLInputElement;
    const valor = casilla.checked;
    // Si aún no ha ingresado, la casilla espera a que escriba sus datos.
    if (!this.perfil.perfil()) casilla.checked = false;
    this.perfil.conPerfil(() => {
      const nuevas = this.bloque().items.map((_, n) => (n === i ? valor : !!this.marcas()[n]));
      this.perfil.guardarLista(this.bloque().clave, nuevas);
    });
  }
}
