// Lo que dice la voz y cuándo. Cada frase es un archivo aparte, para que caiga
// justo con lo que pasa en la pantalla: `cuadro` sale de las marcas de capturar.mjs.
// Son las mismas palabras de los rótulos, con voseo y con los números escritos en
// letras, que es como los lee bien la voz.
export const VOCES = {
  karla: 'es-HN-KarlaNeural',
  carlos: 'es-HN-CarlosNeural',
};

export const GUION = [
  { id: 'a-hola', texto: '¡Hola, ahora en Farmacia San Karlos tenemos página web!', cuadro: () => 4 },
  { id: 'b-productos', texto: 'Son más de dos mil ochocientos productos.', cuadro: (m) => m.catalogo + 2 },
  { id: 'c-encontra', texto: 'Encontrá lo que buscás.', cuadro: (m) => m.resultados0 + 2 },
  { id: 'd-agrega', texto: 'Agregalo a tu lista.', cuadro: (m, t) => t.find((x) => x.tipo === 'agregar').f - 3 },
  // "Sumá lo que" sale pegado ("sumalo que"): con "todo" en el medio se entiende.
  { id: 'e-suma', texto: 'Y sumá todo lo que necesitás.', cuadro: (m) => m.escribe1 + 12 },
  { id: 'f-manda', texto: 'Mandala por WhatsApp.', cuadro: (m) => m.enviar - 8 },
  // Con "Te decimos" sola, Carlos se oye "Terecimos". "Ahí" es en WhatsApp.
  { id: 'g-precio', texto: 'Ahí te decimos el precio y si lo tenemos.', cuadro: (m) => m.enviar + 29 },
  { id: 'h-cierre', texto: 'Entrá cuando querás, ¡te esperamos!', cuadro: (m) => m.finChat + 14 },
];
