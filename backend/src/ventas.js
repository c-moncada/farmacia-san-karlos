/* Las ventas de un reporte de a2, para ordenar el catálogo (scripts/ventas.js).
 *
 * Lee el CSV que da Excel con "Guardar como" (a2 exporta .xls): busca la fila
 * de los títulos, la columna del nombre y la de las unidades vendidas, y suma
 * las unidades de cada producto por su clave, la misma de la base. Sin base
 * ni archivos, para poder probarlo (ventas.test.js).
 */
import { normalizar } from './categorias.js';

/* Los títulos que se reconocen solos, ya normalizados; otros se pasan con
   --nombre o --ventas. "Existencia" no está, a propósito: es lo que queda en
   el estante, no lo que se vendió. */
const NOMBRES = ['PRODUCTO', 'DESCRIPCION', 'ARTICULO', 'NOMBRE'];
const VENTAS = ['UNIDADES VENDIDAS', 'VENDIDAS', 'CANTIDAD VENDIDA', 'CANT VENDIDA', 'UNIDADES', 'CANTIDAD'];

/* Excel guarda en UTF-8 solo si se elige "CSV UTF-8"; el CSV común sale en
   Windows-1252, y leído como UTF-8 la "ó" de "Descripción" se rompe. */
export function decodificar(buffer) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer).replace(/^﻿/, '');
  } catch {
    return new TextDecoder('windows-1252').decode(buffer);
  }
}

/* Filas y columnas, respetando las comillas: hay nombres que las llevan
   (Aceite Carminativo 25 ml "G"). El separador es el que más aparece al
   principio: Excel usa la coma o el punto y coma según cómo esté Windows. */
export function leerTabla(texto) {
  const muestra = texto.slice(0, 5000);
  const separador = [',', ';', '\t'].reduce((a, b) => (muestra.split(b).length > muestra.split(a).length ? b : a));

  const filas = [];
  let fila = [];
  let campo = '';
  let entreComillas = false;
  for (let i = 0; i < texto.length; i++) {
    const caracter = texto[i];
    if (entreComillas) {
      if (caracter !== '"') campo += caracter;
      else if (texto[i + 1] === '"') {
        campo += '"';
        i++;
      } else entreComillas = false;
    } else if (caracter === '"') entreComillas = true;
    else if (caracter === separador) {
      fila.push(campo);
      campo = '';
    } else if (caracter === '\n') {
      fila.push(campo);
      filas.push(fila);
      fila = [];
      campo = '';
    } else if (caracter !== '\r') campo += caracter;
  }
  if (campo || fila.length) {
    fila.push(campo);
    filas.push(fila);
  }
  return filas;
}

/* Las unidades de una celda: "1,950" o "1950.00" (en Honduras la coma separa
   los miles). Null si no es un número: así se saltean los títulos que a2
   repite en cada grupo, las filas de grupo y las vacías. */
function unidades(celda) {
  const limpio = String(celda ?? '').replace(/[\s,]/g, '');
  return /^-?\d+(\.\d+)?$/.test(limpio) ? Math.round(Number(limpio)) : null;
}

/**
 * @param {string[][]} filas  las de leerTabla
 * @param {{nombre?: string, ventas?: string}} columnas  los títulos, si no se reconocen solos
 * @returns {{porClave: Map<string, {nombre: string, unidades: number}>, columnas: string[], salteadas: number}}
 */
export function ventasPorClave(filas, { nombre, ventas } = {}) {
  const titulos = (fila) => fila.map((celda) => normalizar(String(celda)));
  const buscar = (cabecera, pedido, conocidos) =>
    pedido ? cabecera.indexOf(normalizar(pedido)) : (conocidos.map((t) => cabecera.indexOf(t)).find((i) => i !== -1) ?? -1);

  const inicio = filas.findIndex((fila) => buscar(titulos(fila), nombre, NOMBRES) !== -1);
  if (inicio === -1) {
    throw new Error(`no encontré la columna del nombre (${nombre ?? NOMBRES.join(', ')}). Pasala con --nombre="…"`);
  }
  const cabecera = titulos(filas[inicio]);
  const iNombre = buscar(cabecera, nombre, NOMBRES);
  const iVentas = buscar(cabecera, ventas, VENTAS);
  if (iVentas === -1) {
    throw new Error(
      `no encontré la columna de las unidades vendidas. Los títulos son: ${filas[inicio].join(' | ')}. ` +
        'Pasala con --ventas="…"',
    );
  }

  const porClave = new Map();
  let salteadas = 0;
  for (const fila of filas.slice(inicio + 1)) {
    const escrito = String(fila[iNombre] ?? '').trim().replace(/\s+/g, ' ');
    const clave = normalizar(escrito);
    const cuantas = unidades(fila[iVentas]);
    /* "Total general" no es un producto: sería el primero de los que no
       están en la base y taparía a los que sí hay que mirar. Exacto, y no
       "empieza con": "Total Block" es un protector solar. */
    if (!clave || cuantas === null || /^TOTAL(ES)?( GENERAL)?$/.test(clave)) {
      salteadas++;
      continue;
    }
    /* El mismo producto dos veces (a2 lo tiene con dos códigos): se suman. */
    const antes = porClave.get(clave);
    porClave.set(clave, { nombre: antes?.nombre ?? escrito, unidades: (antes?.unidades ?? 0) + cuantas });
  }
  return { porClave, columnas: [filas[inicio][iNombre].trim(), filas[inicio][iVentas].trim()], salteadas };
}
