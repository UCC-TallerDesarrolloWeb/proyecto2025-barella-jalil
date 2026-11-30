/* Fotos de la galería (el video va aparte, primero) */
const FOTOS = [
  { src: "/imagenes/ramb/frente.png", alt: "Barras LED y faros auxiliares", texto: "Ópticas importadas, ganchos y parrillas (acabado Rust-Oleum)" },
  { src: "/imagenes/ram/rack.png", alt: "Racks y portaequipajes", texto: "Rack + portaequipajes + caja de herramientas" },
  { src: "/imagenes/ram/fenderlargo.jpg", alt: "Protectores y fenders", texto: "Fenders y protectores con setup de cubiertas" },
  { src: "/imagenes/abarth/abarth 1.jpg", alt: "Centro de llanta y óptica en fibra", texto: "Centro de llanta Abarth negro y centro de óptica en fibra de carbono" },
  { src: "/imagenes/bmw/stereo.jpg", alt: "Instalación de stereo", texto: "Instalación de stereo para BMW" },
  { src: "/imagenes/ram/RAMLUCES.png", alt: "Parrilla personalizada con luces", texto: "Parrilla personalizada con luces, barra led y paragolpes en negro mate" },
  { src: "/imagenes/ram/esc-m.jpg", alt: "Escape Akrapovic", texto: "Escape Akrapovic importado" },
  { src: "/imagenes/ram/letras y opticas-g.jpg", alt: "Letras y ópticas", texto: "Letras y paragolpes en negro mate; instalación de ópticas importadas" },
];

const Proyectos = () => {
  return (
    <main className="proyectos" aria-labelledby="proyectos-title">
      <section className="container" aria-label="Galería de proyectos">
        <h1 id="proyectos-title">Proyectos recientes</h1>

        <div className="galeria__grid">
          <figure className="galeria__item">
            <div className="galeria__frame">
              <video className="galeria__media" controls preload="metadata" playsInline>
                <source src="/videos/luz.webm" type="video/webm" />
                <source src="/videos/luz.mp4" type="video/mp4" />
                Tu navegador no soporta video HTML5.
              </video>
            </div>
            <figcaption className="galeria__caption">
              Iluminación LED: barras y faros auxiliares instalados
            </figcaption>
          </figure>

          {FOTOS.map((foto) => (
            <figure className="galeria__item" key={foto.src}>
              <div className="galeria__frame">
                <img className="galeria__media" src={foto.src} alt={foto.alt} loading="lazy" />
              </div>
              <figcaption className="galeria__caption">{foto.texto}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Proyectos;
