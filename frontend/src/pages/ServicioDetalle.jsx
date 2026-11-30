import { Link } from "react-router-dom";
import icCamion from "@/assets/iconos/camion.png";
import icHerramienta from "@/assets/iconos/herramienta.png";

/* Contenido de cada página de detalle */
const DETALLES = {
  importacion: {
    icono: icCamion,
    titulo: "IMPORTACIÓN DE ACCESORIOS",
    texto:
      "En esta sección el usuario puede solicitar la importación de piezas o accesorios " +
      "específicos para su vehículo. Debe indicar el nombre del artículo o una referencia " +
      "visual para identificarlo con precisión. El equipo de Procraft Parts se encarga de " +
      "gestionar la búsqueda, cotización, envío y seguimiento del pedido, garantizando que " +
      "el accesorio llegue en condiciones y dentro del plazo acordado.",
  },
  instalacion: {
    icono: icHerramienta,
    titulo: "INSTALACIÓN PROFESIONAL",
    texto:
      "En esta sección el usuario puede solicitar la instalación de accesorios o piezas " +
      "en su vehículo, tanto si fueron adquiridos a través de Procraft Parts como de " +
      "manera particular. El equipo técnico realiza la instalación aplicando protocolos " +
      "de seguridad y precisión, asegurando un resultado óptimo y compatible con cada " +
      "modelo. Además, se ofrece asesoramiento previo para definir el tipo de " +
      "instalación más conveniente según el uso del vehículo.",
  },
};

/**
 * Página de detalle de un servicio.
 * @param {{tipo: "importacion"|"instalacion"}} props
 * @returns {JSX.Element}
 */
const ServicioDetalle = ({ tipo }) => {
  const detalle = DETALLES[tipo];

  return (
    <main className="servicio-page">
      {/* icono decorativo arriba a la izquierda */}
      <img className="servicio-page__icon" src={detalle.icono} alt="" aria-hidden="true" loading="lazy" />

      <section className="container servicio-page__content" aria-labelledby="titulo-servicio">
        <h1 id="titulo-servicio">{detalle.titulo}</h1>
        <p>{detalle.texto}</p>
        <Link className="btn-asesoramiento" to="/asesoramiento">
          Solicitar asesoramiento
        </Link>
      </section>
    </main>
  );
};

export default ServicioDetalle;
