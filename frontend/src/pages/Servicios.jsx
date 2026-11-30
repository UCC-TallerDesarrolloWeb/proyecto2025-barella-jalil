import { Link } from "react-router-dom";
import icComentario from "@/assets/iconos/comentario.png";
import icCamion from "@/assets/iconos/camion.png";
import icHerramienta from "@/assets/iconos/herramienta.png";

/* Tarjetas de servicios */
const SERVICIOS = [
  {
    icono: icComentario,
    titulo: "Asesoramiento Personalizado",
    texto: "Te guiamos en la elección de accesorios y soluciones a medida según tu vehículo y uso real.",
    ruta: "/asesoramiento",
  },
  {
    icono: icCamion,
    titulo: "Importación de Accesorios",
    texto: "Traemos marcas y modelos específicos bajo pedido, con gestión completa de logística.",
    ruta: "/servicios/importacion",
  },
  {
    icono: icHerramienta,
    titulo: "Instalación Profesional",
    texto: "Montaje prolijo y seguro, con garantía y estándares de taller para 4x4 y autos deportivos.",
    ruta: "/servicios/instalacion",
  },
];

/**
 * Página “Nuestros Servicios”.
 * Renderiza 3 tarjetas con CTA hacia las secciones de detalle.
 * @returns {JSX.Element}
 */
const Servicios = () => {
  return (
    <main className="servicios" aria-labelledby="servicios-title">
      <section className="container">
        <h1 id="servicios-title">Nuestros Servicios</h1>

        <div className="servicios__grid">
          {SERVICIOS.map((s) => (
            <article className="serv-card" key={s.ruta}>
              <img src={s.icono} alt="" loading="lazy" />
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              <Link className="btn-asesoramiento" to={s.ruta}>Ver más</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Servicios;
