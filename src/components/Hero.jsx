import { FOTOS } from "../data/fotos.js";
import { enlaceWhatsApp, mensajeGeneral, NEGOCIO } from "../data/negocio.js";
import { Boton } from "./Boton.jsx";
import { Estado } from "./Estado.jsx";
import { Foto } from "./Foto.jsx";
import { Icono } from "./Iconos.jsx";
import { Piso } from "./Piso.jsx";

export function Hero() {
  const { direccion, horario } = NEGOCIO;

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-texto">
          {/* El titular sale entero en el HTML, sin partir en palabras: es lo
              primero que lee Google y no se anima. El único movimiento de la
              pantalla es el piso de abajo y el trazo amarillo de "de verdad".
              Esta columna termina antes del zócalo: sobre el piso no se lee. */}
          <h1>
            Tu bienestar y el de tu economía, en tu farmacia del{" "}
            <span className="destaca">Barrio Guanacaste</span>.
          </h1>

          {/* Una frase desde el 7 de noviembre de 2026 (lo eligió el usuario):
              los productos se ven en la vitrina de abajo y no hace falta
              contarlos acá. Se quedan los trámites, que traen gente al
              mostrador. */}
          <p className="lead">
            <strong>
              Medicamentos de marca y genéricos, cosméticos y servicio a
              domicilio
            </strong>
            , y tus trámites al instante: Rapibac, corresponsal de Banco de
            Occidente y recargas Tigo y Claro.
          </p>

          {/* WhatsApp es lo que resuelve algo sin salir de casa (precio,
              disponibilidad, domicilio). Cómo llegar ya está en la placa de la
              derecha y en el header, no hace falta un tercer botón. */}
          <div className="cta">
            <Boton href={enlaceWhatsApp(mensajeGeneral())} externo>
              <Icono nombre="whatsapp" />
              Escribinos por WhatsApp
            </Boton>
            <Boton href="/catalogo" variante="s">
              Ver el catálogo
            </Boton>
          </div>

          <Estado />
        </div>

        <div className="hero-media">
          {/* El interior y no la fachada: los estantes llenos dicen "farmacia"
              de un vistazo, y abajo a la derecha se ve el piso verde que el
              resto de la página repite. La fachada va en la galería. */}
          <Foto foto={FOTOS.heroLocal} className="foto-hero" />

          {/* Los dos datos que la gente vino a buscar, arriba del pliegue y
              sin scroll, apoyados sobre el piso. La placa entera es el enlace
              a Maps. */}
          <a
            className="hero-datos"
            href={NEGOCIO.mapaBusqueda}
            target="_blank"
            rel="noopener"
          >
            <span className="hero-dato">
              <Icono nombre="pin" />
              <span>{`${direccion.calle}, ${direccion.referencia}, ${direccion.barrio}.`}</span>
            </span>
            <span className="hero-dato">
              <Icono nombre="reloj" />
              <span>
                {`${horario.filas[0][0]} de ${horario.abreTexto} a ${horario.cierraTexto} Domingo de ${horario.abreTexto} a ${horario.domingo.cierraTexto}`}
              </span>
            </span>
            <span className="hero-datos-pie">
              Cómo llegar
              <Icono nombre="flecha" />
            </span>
          </a>
        </div>
      </div>

      <Piso />
    </section>
  );
}
