import { Injectable, computed, signal } from '@angular/core';
import { Medicion, Perfil } from './modelos';

const CLAVE = 'asoagroturi-escuela-perfiles-v1';

interface Almacen {
  activo: string | null;
  perfiles: Record<string, Perfil>;
}

/**
 * Guarda el avance de cada persona en el navegador (localStorage).
 * No hay servidor ni claves: el número de celular identifica a cada persona.
 *
 * Cuando exista un backend, solo hay que cambiar `leer` y `escribir`;
 * el resto de la escuela no se entera.
 */
@Injectable({ providedIn: 'root' })
export class PerfilService {
  private readonly almacen = signal<Almacen>(this.leer());
  private pendiente: (() => void) | null = null;

  /** Persona que está usando la escuela, o null si nadie ha ingresado. */
  readonly perfil = computed<Perfil | null>(() => {
    const { activo, perfiles } = this.almacen();
    return activo ? (perfiles[activo] ?? null) : null;
  });
  readonly primerNombre = computed(() => this.perfil()?.nombre.split(' ')[0] ?? '');
  readonly totalHechas = computed(() => Object.keys(this.perfil()?.hechas ?? {}).length);
  /** Personas que ya ingresaron en este equipo. */
  readonly conocidos = computed(() => Object.values(this.almacen().perfiles));

  /** true mientras el formulario de ingreso debe estar abierto. */
  readonly pidiendo = signal(false);
  /** true si el navegador no dejó guardar (modo privado o sin espacio). */
  readonly errorGuardado = signal(false);

  constructor() {
    // Si la escuela está abierta en dos pestañas, ambas quedan al día.
    window.addEventListener('storage', (e) => {
      if (e.key === CLAVE || e.key === null) this.almacen.set(this.leer());
    });
  }

  /** Deja solo los 10 dígitos de un celular colombiano. Devuelve null si no es válido. */
  static limpiarCelular(texto: string): string | null {
    const n = texto.replace(/\D/g, '').replace(/^(00)?57(?=3\d{9}$)/, '');
    return /^3\d{9}$/.test(n) ? n : null;
  }

  /** Ejecuta la acción si ya hay alguien; si no, pide los datos y la ejecuta después. */
  conPerfil(accion: () => void): void {
    if (this.perfil()) {
      accion();
      return;
    }
    this.pendiente = accion;
    this.pidiendo.set(true);
  }

  pedirIngreso(): void {
    this.pendiente = null;
    this.pidiendo.set(true);
  }

  cancelarIngreso(): void {
    this.pendiente = null;
    this.pidiendo.set(false);
  }

  /** Crea el perfil o, si el celular ya existe en este equipo, recupera su avance. */
  ingresar(nombre: string, celular: string): void {
    this.guardar((a) => ({
      activo: celular,
      perfiles: {
        ...a.perfiles,
        [celular]: a.perfiles[celular] ?? {
          celular,
          nombre: nombre.trim().replace(/\s+/g, ' '),
          creado: Date.now(),
          hechas: {},
          certificados: {},
          etapa: null,
          mediciones: [],
          listas: {},
        },
      },
    }));
    // Pide al navegador que no borre estos datos cuando le falte espacio.
    navigator.storage?.persist?.().catch(() => undefined);

    const accion = this.pendiente;
    this.pendiente = null;
    this.pidiendo.set(false);
    accion?.();
  }

  salir(): void {
    this.guardar((a) => ({ ...a, activo: null }));
  }

  borrarMisDatos(): void {
    this.guardar((a) => {
      const perfiles = { ...a.perfiles };
      if (a.activo) delete perfiles[a.activo];
      return { activo: null, perfiles };
    });
  }

  aprendida(slug: string): boolean {
    return !!this.perfil()?.hechas[slug];
  }

  marcarAprendida(slug: string): void {
    this.conPerfil(() => {
      if (this.aprendida(slug)) return;
      this.cambiar((p) => ({ ...p, hechas: { ...p.hechas, [slug]: Date.now() } }));
    });
  }

  guardarLista(clave: string, marcas: boolean[]): void {
    this.conPerfil(() =>
      this.cambiar((p) => ({ ...p, listas: { ...p.listas, [clave]: marcas } })),
    );
  }

  guardarEtapa(etapa: number | null): void {
    this.conPerfil(() =>
      this.cambiar((p) => ({ ...p, etapa: etapa === null ? null : { etapa, fecha: Date.now() } })),
    );
  }

  agregarMedicion(m: Medicion): void {
    this.conPerfil(() =>
      this.cambiar((p) => ({ ...p, mediciones: [...p.mediciones, m].slice(-6) })),
    );
  }

  borrarMediciones(): void {
    this.cambiar((p) => ({ ...p, mediciones: [] }));
  }

  guardarCertificado(id: string, nombre: string): void {
    this.cambiar((p) => ({
      ...p,
      certificados: {
        ...p.certificados,
        [id]: { nombre, fecha: p.certificados[id]?.fecha ?? Date.now() },
      },
    }));
  }

  private cambiar(fn: (p: Perfil) => Perfil): void {
    this.guardar((a) => {
      const p = a.activo ? a.perfiles[a.activo] : undefined;
      return p ? { ...a, perfiles: { ...a.perfiles, [p.celular]: fn(p) } } : a;
    });
  }

  private guardar(fn: (a: Almacen) => Almacen): void {
    this.almacen.update(fn);
    this.escribir(this.almacen());
  }

  private leer(): Almacen {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as Almacen | null;
      if (datos?.perfiles) return datos;
    } catch {
      // Datos dañados o navegador sin almacenamiento: se empieza de cero.
    }
    return { activo: null, perfiles: {} };
  }

  private escribir(datos: Almacen): void {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(datos));
      this.errorGuardado.set(false);
    } catch {
      this.errorGuardado.set(true);
    }
  }
}
