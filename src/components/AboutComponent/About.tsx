import './About.css'

export const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-intro">
        <span className="about-eyebrow">Acerca de nosotros</span>
        <h2 className="about-title">Un restaurante con sabor, tradición y cariño</h2>
        <p className="about-text">
          Bistro nació para reunir buena comida, servicio cercano y una atmósfera acogedora.
          Cada plato está inspirado en recetas clásicas y se prepara con ingredientes frescos de calidad.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h3>Nuestra misión</h3>
          <p>
            Crear experiencias gastronómicas memorables donde las personas disfruten platos sabrosos y un ambiente relajado.
          </p>
        </article>

        <article className="about-card">
          <h3>Qué ofrecemos</h3>
          <p>
            Menú variado, opciones vegetarianas y veganas, coctelería especial y servicio tanto en sala como para llevar.
          </p>
        </article>

        <article className="about-card">
          <h3>Por qué elegirnos</h3>
          <p>
            Porque combinamos calidad, atención personalizada y una atmósfera cálida donde cada visita se siente única.
          </p>
        </article>
      </div>
    </section>
  )
}
