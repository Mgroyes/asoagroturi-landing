export interface LeccionIndice {
  slug: string;
  titulo: string;
  /** Texto sin tildes que usa el buscador. */
  busca: string;
}

export interface Mes {
  id: string;
  n: number;
  nombre: string;
  desc: string;
  lecciones: LeccionIndice[];
}

export interface Pregunta {
  pregunta: string;
  opciones: string[];
  correcta: number;
  explica: string;
}

export interface BloqueTexto {
  tipo: 'texto';
  html: string;
}

export interface BloqueQuiz {
  tipo: 'quiz';
  preguntas: Pregunta[];
}

export interface BloqueJuego {
  tipo: 'juego';
  titulo: string;
  nota: string;
  opciones: { v: string; t: string }[];
  casos: { texto: string; respuesta: string }[];
}

export interface BloqueLista {
  tipo: 'lista';
  clave: string;
  titulo: string;
  nota: string;
  items: string[];
}

export interface BloqueGlosario {
  tipo: 'glosario';
  terminos: { termino: string; definicion: string }[];
}

export interface BloqueCalculadora {
  tipo: 'calculadora';
  calculadora: string;
}

export type Bloque =
  | BloqueTexto
  | BloqueQuiz
  | BloqueJuego
  | BloqueLista
  | BloqueGlosario
  | BloqueCalculadora;

export interface Leccion {
  titulo: string;
  tema: string;
  nivel: string;
  lectura: string;
  imagen: string;
  bloques: Bloque[];
}

export interface CampoCalculadora {
  k: string;
  etiqueta: string;
  ej: string;
  /** Acepta decimales con coma, por ejemplo 1,8 */
  decimal?: boolean;
  /** Campo de texto libre, no numérico */
  texto?: boolean;
}

export interface DefCalculadora {
  titulo: string;
  nota: string;
  campos: CampoCalculadora[];
  salidas: { k: string; etiqueta: string }[];
}

export interface PreguntaEtapa {
  pregunta: string;
  opciones: string[];
}

export interface Etapa {
  titulo: string;
  texto: string;
  recomienda: string;
  mes: string;
  boton: string;
}

export interface Dimension {
  id: string;
  nombre: string;
  preguntas: string[];
  lecciones: string[];
}

export interface Medicion {
  /** Puntaje de 0 a 100 por dimensión */
  puntajes: Record<string, number>;
  total: number;
  fecha: number;
}

/** Todo lo que se guarda de cada persona. */
export interface Perfil {
  celular: string;
  nombre: string;
  creado: number;
  /** slug de la lección → fecha en que la aprendió */
  hechas: Record<string, number>;
  /** id del certificado → nombre impreso y fecha */
  certificados: Record<string, { nombre: string; fecha: number }>;
  etapa: { etapa: number; fecha: number } | null;
  mediciones: Medicion[];
  /** clave de la lista → casillas marcadas */
  listas: Record<string, boolean[]>;
}
