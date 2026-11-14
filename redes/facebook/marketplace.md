# Facebook Marketplace

Pedido del usuario (14 de noviembre de 2026): subir a Marketplace, **siempre
desde la misma cuenta**, productos de **más de L 100** (el envío a domicilio
cuesta L 90) que la competencia vende más caros.

## Qué se puede publicar y qué no

Las reglas de comercio de Meta **prohíben en Marketplace los medicamentos**
(con o sin receta), los suplementos que se toman (vitaminas), los aparatos
médicos y el material de curación. Si se publican, Meta los borra y, si se
repite, puede bloquearle Marketplace a la cuenta. El usuario pidió también
subir los medicamentos para el corazón y la diabetes, y no se hizo por esa
razón: para esos están la página de la farmacia y los reels
(`redes/reels/diabetes/`).

Sí se pueden publicar los cosméticos, la higiene y los productos de bebé que
no son medicamentos (sin los champús medicados, como Kemicol o Medicasp).

## La cuenta

Es el perfil personal **Erick Rodríguez**, el que administra la página
(Marketplace no funciona con una página). Chrome entraba como "Farmacia San
Karlos": se cambia de perfil desde el menú de la cuenta, arriba a la derecha.
En ese perfil hay también ventas personales (tenis, ropa): no tocarlas.

## Cómo se eligieron

Del catálogo (`src/data/catalogo-productos.js`, precio de a2): cosméticos,
higiene, bebé y cuidado femenino, de más de L 100, con "Disponible" y **con
foto propia** (`public/img/productos/`, sin etiquetas de precio). Cada uno se
buscó en Punto Farma (`puntofarma.hn/todos?s=<término>`, precio en el
JSON-LD de cada ficha) y se publicaron solo los que salen más baratos acá
con la misma presentación.

| Producto (catálogo) | Acá | Punto Farma |
|---|---|---|
| Corega Pasta 40G. (Ultra Corega Sin Sabor) | 210 | 294.20 |
| Corega Pasta "P" 20G. | 160 | 165.34 |
| Lactibon Jabon 120G. (Syndet) | 270 | 294.28 |
| Lactibon Fem 240ml | 298 | 357.29 |
| Filtrosol Gel SPF 50 (60 g) | 490 | 562.47 |
| Filtrosol Crema 60G. | 500 | 562.40 |
| Noad SPF 60 89ml | 376 | 403.65 |

**Más caros acá, no se publicaron**: Nestógeno 1 de 900 g (692 contra
673.11) y de 400 g (324 contra 293.79), Roatán Tropic Kids SPF 50 (300 contra
269.10), NO-AD SPF 50 (358 contra 341.55) y SPF 85 (420 contra 419.18).
**Sin comparar** (Punto Farma no los tiene, o no en la misma presentación):
Koleston, Agua Florida, Fixodent, Vaselina Harbatec de 1 libra, Nivea Crema
Bote 400 ml, Nivea Sun 50+, Nutriderm SPF 50 y los Nestógeno 2.

## Cómo va cada publicación

- Categoría **Salud y belleza**, estado **Nuevo**, ubicación Distrito Central.
- Título con la marca, el producto y la presentación; precio, el de a2.
- Descripción: qué es y la presentación, y abajo la dirección, "Envío a
  domicilio en Tegucigalpa: L 90. También podés pasar a recogerlo.", el
  horario y el WhatsApp 3282-8249. Sin enlaces.
- **20 grupos por publicación** (lo pidió el usuario: "no importa si no es
  del tema"). Se eligen primero los de compra y venta y los de hondureños
  afuera: Hondureños en España y Estados Unidos, Buses HN, Fijo lo vendes La
  Paz, Súper ventas y compras (Tegucigalpa), Intercambio de cositas para
  bebés, Aquí Lo Vendes, Hondureños en Phoenix, Ventas de Bazar JEMMKRC,
  Trances y trueques Comayagüela y Tegucigalpa, Hondureños en New York,
  Compra y venta de camisetas, Compra y Venta Olancho, Ventas Cybertrance
  Tegucigalpa, Compra Venta Huipana, Ventas libres Bello Horizonte,
  Intercambio de accesorios, Compra y venta San Lorenzo, Segurito lo Vendo,
  Ventas Cane La Paz y Fijo lo vendes Langue. Publicar lo mismo en muchos
  grupos es lo que Facebook más marca como spam: si empiezan los rechazos o
  un aviso en la cuenta, bajar el número.
- Después de publicar, Facebook ofrece "Impulsar publicación" (pago): se
  cierra.

## Lo publicado el 14 de noviembre de 2026

Las 7 de la tabla. Las tres primeras (las dos Corega y el jabón Lactibón) se
publicaron sin elegir grupos, antes de que el usuario los pidiera; aun así
Facebook marca algunas como "en al menos 1 grupo". La de Lactibón Fem entró
por error en grupos que no se eligieron (entre ellos uno de perros pitbull);
el usuario dijo que se quede. Las dos FiltroSol y el NO-AD van a los 20
grupos. Todas quedan "en revisión" hasta que Facebook las aprueba, y cada
grupo con administrador las aprueba o las rechaza por su cuenta.

## Al hacerlo con Claude in Chrome

- El formulario es `facebook.com/marketplace/create/item`. La foto se sube
  directo al `input[type=file]` (sin abrir el selector de Windows).
- Las referencias de los campos cambian entre publicaciones: buscar "Nuevo"
  y "Descripción" otra vez antes de tocarlos. Con una referencia vieja el
  estado quedó en "Usado" y la descripción en "Etiquetas de productos".
- Las notificaciones de grupos aparecen abajo a la izquierda, **encima del
  botón "Publicar"**: un clic ahí abre la notificación. "Siguiente" y
  "Publicar" se aprietan buscando el botón por su texto.
- Los grupos se marcan por el nombre (`role="checkbox"`, el texto está en el
  elemento padre) y el máximo es 20.
- Cuando cambie el precio en a2, la publicación no se entera: hay que editarla
  o marcarla como agotada a mano.
