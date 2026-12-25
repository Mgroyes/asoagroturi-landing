import { Component, computed, input, signal } from '@angular/core';
import { FORMULAS, Resultado, aNumero, pesos } from '../calculos';
import { CALCULADORAS } from '../datos/calculadoras';
import { CampoCalculadora } from '../modelos';

@Component({
  selector: 'esc-calculadora',
  template: `
    <div class="esc-herramienta">
      <h3>{{ def().titulo }}</h3>
      @if (def().nota) {
        <p>{{ def().nota }}</p>
      }

      @for (g of grupos(); track $index) {
        @if (g.titulo) {
          <h4>{{ g.titulo }}</h4>
        }
        <div class="esc-campos">
          @for (c of g.campos; track c.k) {
            <label>
              <span>{{ c.etiqueta }}</span>
              <input
                type="text"
                [attr.inputmode]="c.texto ? 'text' : c.decimal ? 'decimal' : 'numeric'"
                autocomplete="off"
                [placeholder]="c.ej"
                [value]="textos()[c.k] ?? ''"
                (input)="escribir(c, $event)"
              />
            </label>
          }
        </div>
        @if (g.salidas.length) {
          <div class="esc-salidas" aria-live="polite">
            @for (s of g.salidas; track s.k) {
              <div>
                <small>{{ s.etiqueta }}</small>
                <b>{{ resultado().valores?.[s.k] }}</b>
                @if (resultado().notas?.[s.k]; as nota) {
                  <em>{{ nota }}</em>
                }
              </div>
            }
          </div>
        }
      }

      @if (resultado().aviso; as a) {
        <p class="esc-aviso" [class.bien]="a.estado === 'ok'" [class.mal]="a.estado === 'bad'" aria-live="polite">
          <b>{{ a.titulo }}</b>
          {{ a.texto }}
        </p>
      }

      @if (tipo() === 'bola') {
        <ol class="esc-orden" aria-live="polite">
          @for (d of deudas(); track $index) {
            <li>
              <b>{{ $first ? 'Primero: ' : '' }}{{ d.nombre }}</b>
              <span>{{ d.saldo }}</span>
            </li>
          } @empty {
            <li>Aquí aparecerá el orden.</li>
          }
        </ol>
      }

      @if (tipo() === 'reparto') {
        <div class="esc-reparto">
          @for (p of partes(); track p.k; let i = $index) {
            <label>
              <span>
                <b>{{ p.nombre }}</b>
                <em>{{ p.valor }} · {{ p.porcentaje }} %</em>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                [value]="p.porcentaje"
                (input)="repartir(i, $event)"
              />
            </label>
          }
        </div>
        <p class="esc-aviso" [class.bien]="suma() === 100" [class.mal]="suma() !== 100" aria-live="polite">
          <b>Suma: {{ suma() }} %</b>
          {{
            suma() === 100
              ? '¡Bien repartido!'
              : suma() > 100
                ? 'Se pasó: baje alguna barra.'
                : 'Le falta repartir ' + (100 - suma()) + ' %.'
          }}
        </p>
      }
    </div>
  `,
})
export class Calculadora {
  readonly tipo = input.required<string>();

  protected readonly def = computed(() => CALCULADORAS[this.tipo()]);
  protected readonly textos = signal<Record<string, string>>({});
  private readonly porcentajes = signal([25, 35, 15, 25]);

  protected readonly grupos = computed(() => {
    const { campos, salidas } = this.def();
    if (this.tipo() !== 'credito') return [{ titulo: '', campos, salidas }];
    // Los campos y salidas del crédito terminan en «a» o «b» según la oferta.
    return ['a', 'b'].map((x) => ({
      titulo: `Oferta ${x.toUpperCase()}`,
      campos: campos.filter((c) => c.k.endsWith(x)),
      salidas: salidas.filter((s) => s.k.endsWith(x)),
    }));
  });

  protected readonly resultado = computed<Resultado>(
    () => FORMULAS[this.tipo()]?.((k) => this.numero(k)) ?? {},
  );

  protected readonly deudas = computed(() =>
    [1, 2, 3, 4]
      .map((n) => ({
        nombre: this.textos()['n' + n]?.trim() || `Deuda ${n}`,
        monto: this.numero('s' + n),
      }))
      .filter((d) => d.monto > 0)
      .sort((a, b) => a.monto - b.monto)
      .map((d) => ({ nombre: d.nombre, saldo: pesos(d.monto) })),
  );

  protected readonly partes = computed(() =>
    [
      ['deu', 'Deudas y cuotas pendientes'],
      ['cas', 'Casa y comida de los próximos meses'],
      ['eme', 'Fondo de emergencia'],
      ['inv', 'Insumos y mejoras de la finca'],
    ].map(([k, nombre], i) => ({
      k,
      nombre,
      porcentaje: this.porcentajes()[i],
      valor: pesos((this.numero('ven') * this.porcentajes()[i]) / 100),
    })),
  );
  protected readonly suma = computed(() => this.porcentajes().reduce((a, b) => a + b, 0));

  protected escribir(campo: CampoCalculadora, e: Event): void {
    const caja = e.target as HTMLInputElement;
    if (campo.decimal) {
      caja.value = caja.value.replace(/[^\d.,]/g, '');
    } else if (!campo.texto) {
      const digitos = caja.value.replace(/\D/g, '');
      caja.value = digitos ? Number(digitos).toLocaleString('es-CO') : '';
    }
    this.textos.update((t) => ({ ...t, [campo.k]: caja.value }));
  }

  protected repartir(i: number, e: Event): void {
    const valor = Number((e.target as HTMLInputElement).value);
    this.porcentajes.update((p) => p.map((x, n) => (n === i ? valor : x)));
  }

  private numero(k: string): number {
    const campo = this.def().campos.find((c) => c.k === k);
    return aNumero(this.textos()[k] ?? '', campo?.decimal);
  }
}
