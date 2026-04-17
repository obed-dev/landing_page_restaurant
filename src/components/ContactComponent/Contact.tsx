import './Contact.css'

export const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-card">
        <h2>Contáctanos</h2>
        <p>
          ¿Tienes alguna pregunta o quieres reservar mesa? Escríbenos y nuestro equipo te responderá rápido.
          También puedes llamarnos o visitarnos en nuestro restaurante.
        </p>

        <div className="contact-grid">
          <article className="contact-item">
            <h3>Dirección</h3>
            <p>Calle Principal 123, Centro Ciudad</p>
          </article>
          <article className="contact-item">
            <h3>Teléfono</h3>
            <p>+1 (555) 123-4567</p>
          </article>
          <article className="contact-item">
            <h3>Horario</h3>
            <p>Lunes a Domingo · 12:00 PM - 11:00 PM</p>
          </article>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Nombre" aria-label="Nombre" />
          <input type="email" placeholder="Correo electrónico" aria-label="Correo electrónico" />
          <textarea placeholder="Tu mensaje" aria-label="Tu mensaje" />
          <button type="submit" className="contact-button">Enviar mensaje</button>
        </form>
      </div>
    </section>
  )
}