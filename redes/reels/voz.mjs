// Genera la locución: un mp3 por frase del guion y por voz, en voz/<nombre>/.
//
// shortcut: usa el servicio de lectura en voz alta de Edge, gratis y sin cuenta,
// que no es una API oficial ni está pensado para uso comercial. Para publicar en
// firme, las mismas voces salen de Azure AI Speech con una clave de la farmacia,
// o se reemplazan estos archivos por una persona de verdad (mismos nombres).
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { createWriteStream } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { GUION, VOCES } from './guion.mjs';

const lista = await new MsEdgeTTS().getVoices();
for (const [nombre, voz] of Object.entries(VOCES)) {
  if (!lista.some((v) => v.ShortName === voz)) throw new Error(`no existe la voz ${voz}`);
  const carpeta = fileURLToPath(new URL(`./voz/${nombre}/`, import.meta.url));
  await mkdir(carpeta, { recursive: true });
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  for (const { id, texto } of GUION) {
    await new Promise((ok, mal) => {
      const { audioStream } = tts.toStream(texto, { rate: '+10%' });
      const archivo = createWriteStream(`${carpeta}${id}.mp3`);
      audioStream.on('error', mal);
      archivo.on('error', mal);
      archivo.on('finish', ok);
      audioStream.pipe(archivo);
    });
    console.log(`${nombre}/${id}: ${texto}`);
  }
  tts.close();
}
