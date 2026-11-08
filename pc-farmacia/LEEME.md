# El proceso de a2 en la PC de la farmacia

Cada hora, de 8:00 a.m. a 8:00 p.m., copia las tablas de a2 que hacen falta,
lee de esa copia el nombre, el precio y las unidades de cada producto y se los
manda a la base del sitio (Neon), por la API de Render. De esta PC salen esos
tres datos y nada más: el costo y el resto de la ficha se quedan acá.

**No cambia nada en a2.** No abre sus archivos para escribir y no los traba
mientras los lee (son unos pocos MB: un instante). Lee cada tabla dos veces y
solo sigue si las dos lecturas salen iguales: si a2 justo estaba escribiendo,
espera y lo vuelve a intentar. Trabaja sobre la copia y la borra al terminar.

**No hay que instalar nada**: es PowerShell, que ya viene con Windows 10 y 11.
En Windows 7 u 8 no anda.

La página muestra el precio (con ISV) y "Disponible" o "No disponible", en
cada producto y en las cajas del catálogo; cuántas unidades hay queda en la
base y no se publica. Cuando algo de eso cambia, la API le pide a Vercel que
vuelva a publicar el sitio, que tarda unos minutos.

## Una sola vez

Todo se escribe en el Símbolo del sistema (Inicio → `cmd`), dentro de la
carpeta: `cd C:\farmacia-a2`.

1. **Copiar esta carpeta** (`pc-farmacia`, con todo lo que tiene adentro) a
   `C:\farmacia-a2`, en la PC de la farmacia.
2. **`a2 respaldo`**, antes que nada. Pide permiso de administrador y crea un
   punto de restauración de Windows, "Antes del proceso de a2". Si la
   protección del sistema está apagada, abre la ventana para prenderla (el
   disco C:, Configurar, Activar protección del sistema) y hay que volver a
   correrlo. Después busca dónde guarda a2 sus tablas (lo anota en
   `config.json`) y copia esa carpeta entera a `respaldo-a2-<fecha>`, al lado.
   Antes de copiar pide cerrar a2 un momento, para que la copia salga entera.
3. **`a2 autoprueba`**: prueba el lector con unas tablas inventadas, sin tocar
   a2. Tiene que decir "Autoprueba bien".
4. **`a2 reconocer`**: los campos de cada tabla de a2. En pantalla salen
   `Sinventario` y `Sfixed`; todas, en `reconocer.txt`. No muestra ningún dato.
   Las flechitas (`<- ¿el nombre?`, `<- ¿un precio?`, `<- ¿las unidades?`)
   son adivinanzas por el nombre del campo, no certezas.
5. **`a2 buscar "pedialyte"`**: todos los campos de las fichas que dicen eso,
   en `Sinventario` y en `Sfixed`. Elegí un producto cuyo precio y unidades
   sepas (o miralos en a2) y fijate en qué campo está cada número. a2 tiene
   varios precios: el que va es el que se cobra en el mostrador, y conviene
   ver si trae el ISV con un cosmético, que lo lleva. Si una tabla no tiene el
   nombre, buscá por el código del producto (`a2 buscar 000123`), y en otras
   tablas así: `a2 buscar 000123 Sinvdep`.
6. **Completar `config.json`** con el Bloc de notas:
   - `nombre`, `precio` y `existencia`: cada uno como `Tabla.Campo`, por
     ejemplo `"Sinventario.FI_DESCRIPCION"`.
   - `codigo`: solo si el precio o las unidades están en otra tabla que el
     nombre. El campo del código del producto en cada tabla, por ejemplo
     `{"Sinventario": "FI_CODIGO", "Sfixed": "FT_CODIGO"}`. Si una tabla tiene
     varias fichas por producto (una por depósito, por ejemplo), las unidades
     se suman.
   - `carpeta` ya la anotó el paso 2. Si se escribe a mano, cada barra va
     doble: `"C:\\a2\\Empre001\\Data"`.

   En Farmacia San Karlos (a2 Básico, 8 de noviembre de 2026) quedó así: el
   nombre en `Sinventario.FI_DESCRIPCION`; el precio en `Sinvlote.FL_PRECIO`,
   un lote por compra con su propio precio (va el del lote más nuevo, con el
   ISV, que es lo que paga el cliente); las unidades en
   `SinvDep.FT_EXISTENCIA`, una ficha por lote, que se suman (`SFixed` también
   tiene `FX_EXISTENCIA`, pero no coincide con lo que muestra a2). Los códigos:
   `FI_CODIGO`, `FL_CODIGO` y `FT_CODIGOPRODUCTO`.
7. **`a2 probar`**: los primeros 15 productos como se mandarían, con su
   precio y sus unidades, sin mandar nada. Comparalos con a2. Con un texto,
   solo esos: `a2 probar "acetaminofen asol"`.
8. **La clave.** En Render, el servicio `farmacia-san-karlos-api`,
   Environment: la variable `A2_CLAVE`. Va en `"clave"` de `config.json`. Si
   no está, "Add Environment Variable", nombre `A2_CLAVE`, "Generate" y
   guardar (Render reinicia la API en un par de minutos). Es solo de esta PC:
   deja escribir precios y unidades y nada más. No es la clave del panel.
9. **`a2`**, solo: la primera pasada de verdad. Anota en `registro.txt`
   cuántos leyó, cuántos cambiaron en la base y cuántos no están en el
   catálogo del sitio. Esos últimos casi siempre son productos renombrados en
   el panel o en a2, o fichas muertas: no es un error.
10. **`a2 instalar`**: pide administrador, lee una vez más para confirmar que
    anda y programa la tarea "Farmacia San Karlos - a2", cada hora de 8:00
    a.m. a 8:00 p.m. Corre como SYSTEM: sin ventana encima de a2 y sin
    guardar ninguna contraseña. Si la PC estaba apagada a la hora, corre
    apenas se prende.

## Cómo saber si anda

- `registro.txt`: una línea por pasada. "a2 no cambió desde la última pasada"
  es lo normal cuando no hubo ventas, y en ese caso no se manda nada.
- Programador de tareas → "Farmacia San Karlos - a2" → "Resultado de la
  última ejecución": 0x0 es que anduvo; 0x1, mirar `registro.txt`.

## Para volver atrás

- **`a2 quitar`** saca la tarea. Con eso no corre nada más y la carpeta
  `C:\farmacia-a2` se puede borrar.
- **El punto de restauración**: Inicio → "Crear un punto de restauración" →
  "Restaurar sistema" → "Antes del proceso de a2 (Farmacia San Karlos)".
  Vuelve Windows a como estaba. Los datos de a2 no los toca.
- a2 no se modifica en ningún momento. Igual, sus datos del día de la
  instalación quedan en `respaldo-a2-<fecha>`.

## Si algo sale mal

- **"no tiene la forma de una tabla de DBISAM 4"**: esa versión de a2 guarda
  distinto o las tablas están cifradas. Sin mirar `reconocer.txt` no se puede
  seguir: llevalo (no tiene datos de productos, solo la estructura).
- **"a2 estuvo escribiendo … en las tres lecturas"**: a2 estaba muy ocupado.
  La próxima hora lo vuelve a intentar.
- **"(401)"**: la clave de `config.json` no es la `A2_CLAVE` de Render.
- **Mandar todo otra vez** aunque a2 no haya cambiado: borrar
  `ultimo-envio.txt` y correr `a2`.
- **Datos de a2 en otra PC de la red**: la tarea corre como SYSTEM y no ve la
  red. `a2 instalar` lo avisa y no instala nada.
- Lo único de a2 que podría chocar con la copia es lo que abre una tabla en
  exclusiva (reindexar, reparar), y solo si cae justo en el instante en que se
  lee. Si a2 dice "tabla en uso" a la hora en punto, se vuelve a intentar.
