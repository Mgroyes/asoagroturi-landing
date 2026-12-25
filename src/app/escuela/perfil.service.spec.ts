import { TestBed } from '@angular/core/testing';
import { PerfilService } from './perfil.service';

/** Simula cerrar y volver a abrir la página: servicio nuevo, mismo navegador. */
function abrirPagina(): PerfilService {
  TestBed.resetTestingModule();
  return TestBed.inject(PerfilService);
}

describe('PerfilService', () => {
  beforeEach(() => localStorage.clear());

  it('conserva el avance al cerrar y volver a abrir', () => {
    const antes = abrirPagina();
    antes.ingresar('María Pérez', '3001234567');
    antes.marcarAprendida('porton');

    const despues = abrirPagina();
    expect(despues.perfil()?.nombre).toBe('María Pérez');
    expect(despues.aprendida('porton')).toBe(true);
  });

  it('separa el avance de cada celular y lo recupera al volver', () => {
    const s = abrirPagina();
    s.ingresar('María', '3001234567');
    s.marcarAprendida('porton');
    s.salir();
    s.ingresar('José', '3109876543');
    expect(s.totalHechas()).toBe(0);

    s.ingresar('Otro nombre', '3001234567');
    expect(s.perfil()?.nombre).toBe('María');
    expect(s.totalHechas()).toBe(1);
  });

  it('pide los datos antes de guardar y luego termina la acción', () => {
    const s = abrirPagina();
    s.marcarAprendida('porton');
    expect(s.pidiendo()).toBe(true);
    s.ingresar('María', '3001234567');
    expect(s.pidiendo()).toBe(false);
    expect(s.aprendida('porton')).toBe(true);
  });

  it('borra solo los datos de la persona activa', () => {
    const s = abrirPagina();
    s.ingresar('María', '3001234567');
    s.ingresar('José', '3109876543');
    s.borrarMisDatos();
    expect(s.perfil()).toBeNull();
    expect(s.conocidos().map((p) => p.nombre)).toEqual(['María']);
  });

  it('acepta celulares con espacios o indicativo y rechaza los demás', () => {
    expect(PerfilService.limpiarCelular('300 123 4567')).toBe('3001234567');
    expect(PerfilService.limpiarCelular('+57 300-123-4567')).toBe('3001234567');
    expect(PerfilService.limpiarCelular('123')).toBeNull();
    expect(PerfilService.limpiarCelular('6051234567')).toBeNull();
  });
});
