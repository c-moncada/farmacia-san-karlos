-- Esquema de la base del catálogo (Lakebase Postgres en Neon).
--
-- Se aplica con `npm run migrar` y se puede correr las veces que haga falta:
-- todo es "if not exists". Si algún día hay que cambiar una columna, se
-- agrega una sentencia nueva al final, no se edita una vieja.
--
-- Lo que NO está acá, a propósito: costo y margen. Lo que no se guarda no se
-- puede publicar por descuido. El precio sí, desde octubre de 2026, y las
-- unidades desde noviembre, aparte (tabla `precios`, al final): las escribe la
-- PC de la farmacia leyendo a2. El sitio no publica precios.

create table if not exists productos (
  id          serial primary key,
  nombre      text not null,
  -- El nombre normalizado (sin tildes, mayúsculas, número separado de la
  -- letra). Evita cargar dos veces el mismo producto escrito distinto:
  -- "Jbe 120ml" y "JBE 120 ML" son la misma clave.
  clave       text not null unique,
  categoria   text not null,
  -- Unidades vendidas en el período del inventario del que salió la carga
  -- inicial. No se muestra: ordena la cola de revisión de fotos, para que lo
  -- que más se vende tenga foto primero, y las listas del sitio (la API
  -- manda el orden, nunca la cantidad).
  vendidas    integer not null default 0,
  -- Ocultar en vez de borrar: un producto que se deja de traer puede volver.
  visible     boolean not null default true,

  -- La foto aprobada. Solo llega acá después de que alguien la revisó en el
  -- panel: la búsqueda automática deja candidatos, nunca publica sola.
  imagen_url        text,
  imagen_miniatura  text,
  imagen_fuente     text,
  imagen_pagina     text,

  -- Cuándo corrió la búsqueda automática de fotos sobre este producto. Null
  -- es "todavía no se buscó"; así el script se puede cortar y retomar.
  imagenes_buscadas timestamptz,

  creado      timestamptz not null default now(),
  actualizado timestamptz not null default now()
);

create index if not exists productos_categoria on productos (categoria);

-- Fotos encontradas por la búsqueda automática, esperando que alguien diga
-- cuál es la correcta. Un medicamento con la foto de otra presentación es
-- peor que uno sin foto, por eso ninguna pasa sin revisión.
create table if not exists candidatos (
  id           serial primary key,
  producto_id  integer not null references productos (id) on delete cascade,
  url          text not null,
  miniatura    text not null,
  fuente       text not null,
  pagina       text,
  titulo       text,
  puntaje      real not null default 0,
  estado       text not null default 'pendiente'
               check (estado in ('pendiente', 'aprobado', 'rechazado')),
  creado       timestamptz not null default now(),
  unique (producto_id, url)
);

create index if not exists candidatos_pendientes
  on candidatos (producto_id) where estado = 'pendiente';

-- Cada vez que el panel pide recompilar el sitio. Sirve para saber si hay
-- cambios que todavía no están publicados.
create table if not exists publicaciones (
  id      serial primary key,
  pedido  timestamptz not null default now(),
  ok      boolean not null,
  detalle text
);

-- Dos o tres líneas sobre el producto, escritas por la farmacia: qué es, la
-- presentación, si pide receta. Va en su página, debajo del nombre. Sin
-- ella, las 2.860 páginas dicen lo mismo salvo el nombre, y Google no tiene
-- de dónde sacar que esa página responde algo (Search Console, octubre
-- 2026: los productos se quedan en la posición 9). La escribe una persona,
-- no una búsqueda automática: es información de salud.
alter table productos add column if not exists nota text;

-- Los productos que se dieron de alta desde el repositorio (db/altas.js) y no
-- desde el panel. `npm run migrar` aplica cada alta una sola vez y la anota
-- acá: si después se renombra u oculta en el panel, el próximo arranque no la
-- vuelve a crear con el nombre del repositorio.
create table if not exists altas (
  nombre   text primary key,
  aplicada timestamptz not null default now()
);

-- Las notas que se cargaron desde el repositorio (db/notas.js), por la clave
-- del producto. `npm run migrar` aplica cada una una sola vez y solo si el
-- producto no tenía nota: si después se edita o se borra en el panel, el
-- próximo arranque no la vuelve a poner.
create table if not exists notas_cargadas (
  clave   text primary key,
  cargada timestamptz not null default now()
);

-- Lo único que comparten las dos piezas: el proceso de la PC de la farmacia
-- escribe acá lo que lee de a2 y el bot lo lee para contestarle al cliente. Por
-- la clave del producto (productos.clave), aparte de `productos` para que
-- ninguna consulta del sitio o del panel se lo lleve sin querer. De a2 no viene
-- más que esto: el costo no sale de esa PC.
create table if not exists precios (
  clave       text primary key,
  precio      numeric(10, 2) not null check (precio >= 0),
  hay         boolean not null,
  actualizado timestamptz not null default now()
);

-- Por dónde va cada cliente con el bot. Lleva su nombre y su dirección mientras
-- arma el pedido: se borra al terminar, y lo que quedó a medias, al otro día.
create table if not exists conversaciones (
  cliente     text primary key,
  estado      jsonb not null,
  actualizado timestamptz not null default now()
);

-- Cuántos mensajes mandó el bot cada mes: Meta regala 1.000 (ver atencion.js).
create table if not exists mensajes_bot (
  mes      text primary key,
  enviados integer not null default 0
);

-- Cuántas unidades hay, según a2 (noviembre de 2026: el usuario quiere que la
-- página las muestre). Con decimales porque a2 los acepta, y puede quedar
-- negativa si se vendió sin existencia cargada. `hay` es esto mayor que 0.
-- Null hasta la primera pasada del proceso de la PC de la farmacia.
alter table precios add column if not exists existencia numeric(12, 3);

-- "Avisame cuando llegue" (22 de noviembre de 2026, src/avisos.js): la suscripción de
-- notificaciones de un teléfono y el producto que espera. Se borra al avisar, o a los
-- 90 días.
create table if not exists avisos (
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  clave text not null,
  creado timestamptz not null default now(),
  primary key (endpoint, clave)
);
create index if not exists avisos_clave on avisos (clave);

-- Los nombres viejos de los productos renombrados en el panel (22 de noviembre de 2026):
-- la compilación deja en cada dirección vieja una página que lleva a la nueva
-- (src/catalogo/renombres.js del sitio), para no perder lo que Google conocía de ella.
-- `viejo` es la clave del nombre de antes; la anota editarProducto (src/servidor.js).
create table if not exists renombres (
  viejo text primary key,
  producto_id integer not null references productos (id) on delete cascade,
  creado timestamptz not null default now()
);
-- Los cinco algodones, que el 13 de octubre de 2026 perdieron el precio viejo pegado
-- al nombre: sus direcciones de antes tuvieron impresiones en Google.
insert into renombres (viejo, producto_id)
select v.viejo, p.id
  from (values ('ALGODON BOLSA 2 50 G SOLF 5 00', 'ALGODON BOLSA 2 50 G SOLF'),
               ('ALGODON BOLSA 5 0 G 10 00', 'ALGODON BOLSA 5 0 G'),
               ('ALGODON BOLSA 20 G SOLF 22 00', 'ALGODON BOLSA 20 G SOLF'),
               ('ALGODON BOLSA 50 G 36 00', 'ALGODON BOLSA 50 G'),
               ('ALGODON BOLSA 100 G 60 00', 'ALGODON BOLSA 100 G')) as v (viejo, nuevo)
  join productos p on p.clave = v.nuevo
on conflict (viejo) do nothing;
