import { MESES } from './datos/programa';
import { Leccion, LeccionIndice, Mes } from './modelos';

export interface Ubicacion {
  mes: Mes;
  dia: number;
  leccion: LeccionIndice;
}

/** Todas las lecciones en orden, con su mes y su día. */
export const RUTA: Ubicacion[] = MESES.flatMap((mes) =>
  mes.lecciones.map((leccion, i) => ({ mes, dia: i + 1, leccion })),
);

const POR_SLUG = new Map(RUTA.map((u) => [u.leccion.slug, u]));

export const ubicar = (slug: string): Ubicacion | undefined => POR_SLUG.get(slug);

/** Cada mes se descarga solo cuando se abre una de sus lecciones. */
const CARGA: Record<string, () => Promise<{ LECCIONES: Record<string, Leccion> }>> = {
  m1: () => import('./datos/m1'),
  m2: () => import('./datos/m2'),
  m3: () => import('./datos/m3'),
  m4: () => import('./datos/m4'),
  m5: () => import('./datos/m5'),
  m6: () => import('./datos/m6'),
};

export async function cargarLeccion(slug: string): Promise<Leccion | null> {
  const u = ubicar(slug);
  if (!u) return null;
  const { LECCIONES } = await CARGA[u.mes.id]();
  return LECCIONES[slug] ?? null;
}

export const sinTildes = (t: string): string =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const fechaLarga = (t: number): string =>
  new Date(t).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

export interface InfoCertificado {
  encabezado: string;
  logro: string;
  nombre: string;
  detalle: string;
  /** Lecciones que se deben haber completado */
  requisitos: string[];
  archivo: string;
}

/** id: «m1»…«m6», «programa» o «L-» + slug de la lección. */
export function infoCertificado(id: string): InfoCertificado | null {
  if (id === 'programa') {
    return {
      encabezado: 'Escuela de la finca · Certificado del programa completo',
      logro: 'completó el programa de seis meses',
      nombre: 'Escuela de la finca: finanzas y desarrollo productivo rural',
      detalle: '180 lecciones · 6 itinerarios',
      requisitos: RUTA.map((u) => u.leccion.slug),
      archivo: 'Certificado Asoagroturi - Programa completo',
    };
  }
  const mes = MESES.find((m) => m.id === id);
  if (mes) {
    return {
      encabezado: 'Escuela de la finca · Certificado de itinerario',
      logro: 'completó las 30 lecciones del itinerario',
      nombre: `Mes ${mes.n} · ${mes.nombre}`,
      detalle: '',
      requisitos: mes.lecciones.map((l) => l.slug),
      archivo: `Certificado Asoagroturi - Mes ${mes.n}`,
    };
  }
  const u = id.startsWith('L-') ? ubicar(id.slice(2)) : undefined;
  if (!u) return null;
  return {
    encabezado: 'Escuela de la finca · Constancia de lección',
    logro: 'aprobó la lección',
    nombre: u.leccion.titulo,
    detalle: `Mes ${u.mes.n} · Día ${u.dia} · ${u.mes.nombre}`,
    requisitos: [u.leccion.slug],
    archivo: `Constancia Asoagroturi - Mes ${u.mes.n} dia ${u.dia}`,
  };
}
