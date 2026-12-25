/** Fórmulas de las calculadoras. Funciones puras: reciben números y devuelven textos. */

export interface Resultado {
  /** Valor de cada salida */
  valores?: Record<string, string>;
  /** Nota pequeña bajo cada salida */
  notas?: Partial<Record<string, string>>;
  aviso?: { estado: '' | 'ok' | 'bad'; titulo: string; texto: string };
}

export type Numeros = (campo: string) => number;

export function pesos(n: number): string {
  if (!isFinite(n)) n = 0;
  const r = Math.round(Math.abs(n));
  return (n < 0 && r > 0 ? '−$' : '$') + r.toLocaleString('es-CO');
}

/** «1.200.000» → 1200000 · con decimales, «1,8» → 1.8 */
export function aNumero(texto: string, decimal = false): number {
  const limpio = decimal
    ? texto.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.').replace(/[^0-9.]/g, '')
    : texto.replace(/\D/g, '');
  return parseFloat(limpio) || 0;
}

function cuotaFija(monto: number, tasa: number, meses: number): number {
  if (!monto || !meses) return 0;
  return tasa > 0 ? (monto * tasa) / (1 - Math.pow(1 + tasa, -meses)) : monto / meses;
}

export const FORMULAS: Record<string, (v: Numeros) => Resultado> = {
  r503020: (v) => {
    const i = v('ing');
    return { valores: { a: pesos(i * 0.5), b: pesos(i * 0.3), c: pesos(i * 0.2) } };
  },

  fondo: (v) => {
    const gasto = v('gas');
    const ahorro = v('aho');
    const valores: Record<string, string> = {};
    const notas: Record<string, string> = {};
    for (const m of [1, 3, 6]) {
      valores['m' + m] = pesos(gasto * m);
      if (gasto && ahorro) notas['m' + m] = `≈ ${Math.ceil((gasto * m) / ahorro)} meses ahorrando`;
    }
    return { valores, notas };
  },

  hormiga: (v) => {
    const semana = v('val') * v('vec');
    return {
      valores: { sem: pesos(semana), mes: pesos((semana * 52) / 12), ano: pesos(semana * 52) },
    };
  },

  meta: (v) => {
    const meta = v('meta');
    const meses = v('mes');
    return {
      valores: {
        cuo: pesos(meses ? meta / meses : 0),
        sem: pesos(meses ? meta / ((meses * 52) / 12) : 0),
      },
    };
  },

  patri: (v) => {
    const tiene = v('ten');
    const debe = v('deb');
    const parte = tiene ? Math.max(0, Math.round(((tiene - debe) / tiene) * 100)) : 0;
    return { valores: { pat: pesos(tiene - debe), pct: `${parte} %` } };
  },

  interes: (v) => {
    const aporte = v('apo');
    const meses = Math.min(v('anos'), 60) * 12;
    const r = Math.pow(1 + v('tasa') / 100, 1 / 12) - 1;
    const final = r > 0 ? aporte * ((Math.pow(1 + r, meses) - 1) / r) : aporte * meses;
    return {
      valores: {
        ap: pesos(aporte * meses),
        fin: pesos(final),
        gan: pesos(final - aporte * meses),
      },
    };
  },

  costo: (v) => {
    const costos = v('cos');
    const litros = v('lit');
    const precio = v('pre');
    const porLitro = litros ? costos / litros : 0;
    return {
      valores: {
        cl: pesos(porLitro),
        gl: pesos(litros ? precio - porLitro : 0),
        gm: pesos(litros ? precio * litros - costos : 0),
      },
    };
  },

  reto: (v) => {
    const base = v('base');
    const dias = Math.min(v('dias') || 30, 366);
    return { valores: { ult: pesos(base * dias), tot: pesos((base * dias * (dias + 1)) / 2) } };
  },

  cuota: (v) => {
    const cuota = v('cuo');
    if (!v('ing') || !cuota) {
      return {
        aviso: {
          estado: '',
          titulo: 'Escriba sus números',
          texto: 'Le mostramos cuánto le queda después de pagar la cuota.',
        },
      };
    }
    const disponible = v('ing') - v('gas');
    const queda = disponible - cuota;
    return {
      aviso:
        queda < 0
          ? {
              estado: 'bad',
              titulo: 'La cuota no le alcanza',
              texto: `Después de los gastos necesarios le quedan ${pesos(Math.max(disponible, 0))} y la cuota es de ${pesos(cuota)}. Revise el monto o el plazo antes de firmar.`,
            }
          : {
              estado: 'ok',
              titulo: `Le quedarían ${pesos(queda)} al mes`,
              texto:
                'Después de los gastos necesarios y la cuota. Deje siempre un margen para imprevistos.',
            },
    };
  },

  variable: (v) => {
    const promedio = v('ano') / 12;
    const gasto = v('gas');
    return {
      valores: { pro: pesos(promedio), mar: pesos(promedio - gasto), col: pesos(gasto * 3) },
    };
  },

  credito: (v) => {
    const valores: Record<string, string> = {};
    const total: Record<string, number> = {};
    for (const s of ['a', 'b']) {
      const monto = v('m' + s);
      const cuota = cuotaFija(monto, v('t' + s) / 100, v('p' + s));
      total[s] = cuota * v('p' + s);
      valores['c' + s] = pesos(cuota);
      valores['x' + s] = pesos(total[s]);
      valores['i' + s] = pesos(cuota ? total[s] - monto : 0);
    }
    const { a, b } = { a: total['a'], b: total['b'] };
    return {
      valores,
      aviso:
        a && b
          ? {
              estado: 'ok',
              titulo: `La oferta ${a <= b ? 'A' : 'B'} le sale más barata`,
              texto: `Ahorra ${pesos(Math.abs(a - b))} en total. Confirme que la cuota le quepa en el presupuesto.`,
            }
          : {
              estado: '',
              titulo: 'Escriba las dos ofertas',
              texto: 'Le decimos cuál le sale más barata en total.',
            },
    };
  },

  minimo: (v) => {
    const deuda = v('sal');
    const tasa = v('tas') / 100;
    const pago = v('pag');
    if (deuda && pago && pago <= deuda * tasa) {
      return { valores: { mes: 'Nunca', tot: '—', int: 'Crecen cada mes' } };
    }
    let meses = 0;
    let total = 0;
    let saldo = deuda;
    while (pago && saldo > 0 && meses < 600) {
      saldo *= 1 + tasa;
      const abono = Math.min(pago, saldo);
      saldo -= abono;
      total += abono;
      meses++;
    }
    return {
      valores: {
        mes: meses ? `${meses} meses` : '0',
        tot: pesos(total),
        int: pesos(meses ? total - deuda : 0),
      },
    };
  },

  cosecha: (v) => {
    const venta = v('ven');
    const costos = ['sem', 'pre', 'fer', 'jor', 'tra', 'otr'].reduce((s, k) => s + v(k), 0);
    return {
      valores: {
        cos: pesos(costos),
        gan: pesos(venta - costos),
        mar: pesos(venta ? ((venta - costos) / venta) * 100 : 0),
      },
    };
  },

  equilibrio: (v) => {
    const precio = v('pre');
    const margen = precio - v('var');
    if (margen <= 0) {
      return { valores: { uni: precio ? 'El precio no cubre el costo' : '—', din: '—' } };
    }
    const unidades = Math.ceil(v('fij') / margen);
    return {
      valores: {
        uni: `${unidades.toLocaleString('es-CO')} unidades`,
        din: pesos(unidades * precio),
      },
    };
  },

  precio: (v) => {
    const costo = v('cos');
    const ganancia = (costo * v('mar')) / 100;
    return { valores: { pre: pesos(costo + ganancia), gan: pesos(ganancia) } };
  },

  payback: (v) => {
    const inversion = v('inv');
    const neto = v('ing') - v('gas');
    return {
      valores: {
        net: pesos(neto),
        mes:
          neto > 0 ? `${Math.ceil(inversion / neto)} meses` : inversion ? 'No se recupera' : '—',
      },
    };
  },

  alquiler: (v) => {
    const comprar = v('com') / (v('vid') || 1) + v('man');
    const alquilar = v('alq') * v('dia');
    return {
      valores: { cc: pesos(comprar), ca: pesos(alquilar) },
      notas:
        comprar && alquilar
          ? { cc: comprar < alquilar ? 'Comprar sale más barato' : 'Alquilar sale más barato' }
          : {},
    };
  },

  queso: (v) => {
    const leche = v('lpk') * v('pl');
    const queso = v('pq') - v('oc');
    return {
      valores: { vl: pesos(leche), vq: pesos(queso), dif: pesos(queso - leche) },
      notas:
        leche && v('pq')
          ? {
              dif:
                queso > leche ? 'Transformar deja más por kilo' : 'Vender la leche deja más',
            }
          : {},
    };
  },
};
