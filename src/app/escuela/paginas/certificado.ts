import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fechaLarga, infoCertificado } from '../contenido';
import { PerfilService } from '../perfil.service';
import { descargarCertificado } from '../certificado-imagen';

@Component({
  selector: 'esc-certificado',
  imports: [RouterLink],
  template: `
    <section class="esc-hero esc-hero-corto">
      <div class="container">
        <h1>Su <span>certificado</span></h1>
        <p>Escriba su nombre como quiere que aparezca. Se guarda solo en este dispositivo.</p>
      </div>
    </section>

    <section class="esc-leccion">
      @if (!info()) {
        <p class="esc-vacio">
          No encontramos ese certificado. <a routerLink="/escuela">Volver a la escuela</a>.
        </p>
      } @else if (!perfil.perfil()) {
        <p class="esc-vacio">
          Escriba su nombre y celular para ver sus certificados.
          <button type="button" class="button button-dark" (click)="perfil.pedirIngreso()">
            Entrar
          </button>
        </p>
      } @else if (!ganado()) {
        <p class="esc-vacio">
          Todavía no completó esto. Termine las lecciones y vuelva:
          <a routerLink="/escuela">ir a la escuela</a>.
        </p>
      } @else if (editando()) {
        <form class="esc-nombre" (submit)="crear($event)">
          <label>
            <span>Su nombre completo</span>
            <input name="nombre" type="text" autocomplete="name" maxlength="80" [value]="nombre()" />
          </label>
          <button type="submit" class="button button-dark">Crear mi certificado</button>
        </form>
      } @else {
        <div class="esc-certificado">
          <img src="/images/logo-asoagroturi.png" alt="Asoagroturí" />
          <p class="esc-cert-encabezado">{{ info()!.encabezado }}</p>
          <p>Se certifica que</p>
          <p class="esc-cert-nombre">{{ nombre() }}</p>
          <p>{{ info()!.logro }}</p>
          <p class="esc-cert-logro">{{ info()!.nombre }}</p>
          <p>{{ pie() }}</p>
          <p class="esc-cert-firma">
            Asociación Agropecuaria y Turística de Productores del Campo de Ariguaní
          </p>
        </div>
        <p class="esc-acciones">
          <button type="button" class="button button-dark" (click)="descargar()">
            Descargar como imagen
          </button>
          <button type="button" class="esc-secundario" (click)="editando.set(true)">
            Cambiar el nombre
          </button>
        </p>
        <p class="esc-cuenta" aria-live="polite">{{ mensaje() }}</p>
      }
    </section>
  `,
})
export class CertificadoPagina {
  protected readonly perfil = inject(PerfilService);
  /** Viene de la dirección: /escuela/certificado/:id */
  readonly id = input.required<string>();

  protected readonly mensaje = signal('');
  protected readonly info = computed(() => infoCertificado(this.id()));
  protected readonly ganado = computed(() =>
    this.info()?.requisitos.every((s) => this.perfil.aprendida(s)),
  );
  private readonly guardado = computed(() => this.perfil.perfil()?.certificados[this.id()]);
  protected readonly nombre = computed(
    () => this.guardado()?.nombre ?? this.perfil.perfil()?.nombre ?? '',
  );
  protected readonly editando = linkedSignal({ source: this.id, computation: () => false });

  /** Fecha en que completó la última lección que pedía el certificado. */
  private readonly fecha = computed(() => {
    const hechas = this.perfil.perfil()?.hechas ?? {};
    return Math.max(...(this.info()?.requisitos ?? []).map((s) => hechas[s] ?? 0));
  });
  protected readonly pie = computed(() => {
    const detalle = this.info()?.detalle;
    return `${detalle ? detalle + ' · ' : ''}Expedido el ${fechaLarga(this.fecha())}`;
  });

  protected crear(e: Event): void {
    e.preventDefault();
    const nombre = String(new FormData(e.target as HTMLFormElement).get('nombre')).trim();
    if (!nombre) return;
    this.perfil.guardarCertificado(this.id(), nombre);
    this.editando.set(false);
  }

  protected async descargar(): Promise<void> {
    this.mensaje.set('Preparando su certificado…');
    try {
      await descargarCertificado(this.info()!, this.nombre(), this.pie());
      this.mensaje.set('Listo. Revise sus descargas.');
    } catch {
      this.mensaje.set(
        'No pudimos descargarlo aquí. Tome una captura de pantalla del certificado.',
      );
    }
  }
}
