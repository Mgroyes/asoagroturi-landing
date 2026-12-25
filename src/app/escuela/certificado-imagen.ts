import { InfoCertificado } from './contenido';

const ANCHO = 2000;
const ALTO = 1414;
const FUENTE = 'Branding, Arial, sans-serif';

/** Escribe un texto centrado en varias líneas y devuelve la altura donde terminó. */
function parrafo(
  c: CanvasRenderingContext2D,
  texto: string,
  y: number,
  anchoMax: number,
  interlineado: number,
): number {
  const lineas: string[] = [];
  let linea = '';
  for (const palabra of texto.split(' ')) {
    const prueba = linea ? `${linea} ${palabra}` : palabra;
    if (linea && c.measureText(prueba).width > anchoMax) {
      lineas.push(linea);
      linea = palabra;
    } else {
      linea = prueba;
    }
  }
  lineas.push(linea);
  lineas.forEach((l, i) => c.fillText(l, ANCHO / 2, y + i * interlineado));
  return y + lineas.length * interlineado;
}

function cargarImagen(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = mal;
    img.src = src;
  });
}

/** Dibuja el certificado en alta resolución y lo descarga como PNG. */
export async function descargarCertificado(
  info: InfoCertificado,
  nombre: string,
  pie: string,
): Promise<void> {
  const [logo] = await Promise.all([
    cargarImagen('/images/logo-asoagroturi.png'),
    document.fonts.load(`700 40px Branding`),
    document.fonts.load(`400 40px Branding`),
  ]);

  const lienzo = document.createElement('canvas');
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const c = lienzo.getContext('2d')!;
  const escribir = (peso: number, tam: number, color: string) => {
    c.font = `${peso} ${tam}px ${FUENTE}`;
    c.fillStyle = color;
  };

  // Fondo y marcos
  c.fillStyle = '#f7f5ed';
  c.fillRect(0, 0, ANCHO, ALTO);
  c.strokeStyle = '#1B723E';
  c.lineWidth = 10;
  c.strokeRect(60, 60, ANCHO - 120, ALTO - 120);
  c.strokeStyle = '#F6DC6E';
  c.lineWidth = 4;
  c.strokeRect(84, 84, ANCHO - 168, ALTO - 168);

  // Surcos de la marca
  c.lineCap = 'round';
  c.lineWidth = 40;
  for (const [color, radio] of [['#8BC43F', 360], ['#F6DC6E', 300], ['#1B723E', 240]] as const) {
    c.strokeStyle = color;
    c.beginPath();
    c.arc(ANCHO - 60, ALTO - 60, radio, Math.PI, 1.5 * Math.PI);
    c.stroke();
  }

  const anchoLogo = 620;
  const altoLogo = (anchoLogo * logo.height) / logo.width;
  c.drawImage(logo, (ANCHO - anchoLogo) / 2, 150, anchoLogo, altoLogo);

  c.textAlign = 'center';
  escribir(700, 34, '#1B723E');
  c.fillText(info.encabezado, ANCHO / 2, 390);
  escribir(400, 40, '#26352c');
  c.fillText('Se certifica que', ANCHO / 2, 500);
  escribir(700, 96, '#11402A');
  let y = parrafo(c, nombre, 620, ANCHO - 400, 104);
  escribir(400, 40, '#26352c');
  c.fillText(info.logro, ANCHO / 2, y + 40);
  escribir(700, 56, '#1B723E');
  y = parrafo(c, info.nombre, y + 130, ANCHO - 420, 66);
  escribir(400, 34, '#4a5a50');
  c.fillText(pie, ANCHO / 2, y + 40);

  c.strokeStyle = '#1B723E';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(ANCHO / 2 - 360, ALTO - 250);
  c.lineTo(ANCHO / 2 + 360, ALTO - 250);
  c.stroke();
  escribir(700, 30, '#26352c');
  c.fillText(
    'Asociación Agropecuaria y Turística de Productores del Campo de Ariguaní',
    ANCHO / 2,
    ALTO - 200,
  );
  escribir(400, 26, '#4a5a50');
  c.fillText('Asoagroturí · Vereda La Elvira · Ariguaní, Magdalena', ANCHO / 2, ALTO - 160);

  const archivo = await new Promise<Blob>((ok, mal) =>
    lienzo.toBlob((b) => (b ? ok(b) : mal(new Error('Sin imagen'))), 'image/png'),
  );
  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `${info.archivo}.png`;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
