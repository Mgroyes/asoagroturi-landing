import { Component, ElementRef, ViewEncapsulation, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PerfilService } from './perfil.service';

/** Marco de la escuela: barra de la persona, páginas internas y formulario de ingreso. */
@Component({
  selector: 'app-escuela',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './escuela.html',
  styleUrl: './escuela.css',
  encapsulation: ViewEncapsulation.None,
})
export class Escuela {
  protected readonly perfil = inject(PerfilService);
  protected readonly error = signal('');
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    effect(() => {
      const d = this.dialogo().nativeElement;
      if (this.perfil.pidiendo()) {
        this.error.set('');
        if (!d.open) d.showModal();
      } else if (d.open) {
        d.close();
      }
    });
  }

  protected ingresar(e: Event): void {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const datos = new FormData(form);
    const nombre = String(datos.get('nombre')).trim();
    const celular = PerfilService.limpiarCelular(String(datos.get('celular')));
    if (nombre.length < 2) {
      this.error.set('Escriba su nombre.');
      return;
    }
    if (!celular) {
      this.error.set('Revise el celular: son 10 números y empieza por 3.');
      return;
    }
    this.perfil.ingresar(nombre, celular);
    form.reset();
  }

  protected borrar(): void {
    const seguro = confirm(
      'Se borrarán su nombre, su celular y todo su avance de este equipo. Esto no se puede deshacer. ¿Desea continuar?',
    );
    if (seguro) this.perfil.borrarMisDatos();
  }
}
