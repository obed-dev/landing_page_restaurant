import { Navbar, Menu } from './components/index'
import { Link, useNavigate  } from "react-router-dom";
import './App.css'

function App() {
  const navigate = useNavigate();



  return (
    <div className="app">
    

      <main className="hero-section" id="home">
        <div className="hero-content">
          <span className="eyebrow">Restaurante</span>
          <h1 className="hero-title">Sabores auténticos, ambiente cálido y experiencias memorables</h1>
          <p className="hero-text">
            En Bistro ofrecemos un menú completo con entradas frescas, platos principales artesanales, cocteles especiales y postres irresistibles.
            Reserva tu mesa o pide para llevar y descubre por qué somos el lugar favorito para comer en familia o con amigos.
          </p>
          <div className="hero-actions">
            <a href="#" className="button button-primary" onClick={(e) => {  e.preventDefault();  navigate("/menu");  } }  >Ver menú</a>
            <a href="#" className="button button-secondary" onClick={ (e) => { e.preventDefault(); navigate("/contact")  } }  >Reservar ahora</a>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-card">
            <h2>Bienvenido a tu nuevo lugar favorito</h2>
            <p>
              Cocina de alta calidad, ingredientes frescos y servicio amable en cada visita.
              Ven a disfrutar de un restaurante donde cada plato está pensado para sorprender.
            </p>
          </div>
        </div>
      </main>

      <section className="section" id="about">
        <h2 className="section-title">Todo lo que incluye nuestra experiencia</h2>
        <p className="section-description">
          Nuestro restaurante cuenta con:
          servicio de reservaciones, opciones vegetarianas y veganas, ambiente familiar, terraza al aire libre,
          platos para llevar y catering para eventos especiales.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Menú variado</h3>
            <p>Desde entradas ligeras hasta platos principales llenos de sabor y postres deliciosos para cerrar con broche de oro.</p>
          </div>
          <div className="feature-card">
            <h3>Ingredientes frescos</h3>
            <p>Trabajamos con proveedores locales para garantizar calidad, frescura y sostenibilidad en cada receta.</p>
          </div>
          <div className="feature-card">
            <h3>Ambiente acogedor</h3>
            <p>Espacios diseñados para cenas íntimas, reuniones con amigos o comidas familiares en un entorno relajado.</p>
          </div>
        </div>
      </section>

       

      <section className="section" id="contact">
        <h2 className="section-title">Contáctanos y visítanos</h2>
        <p className="section-description">
          Reserva tu mesa, haz un pedido para llevar o ven a conocer nuestras ubicaciones. Estamos listos para atenderte con la mejor experiencia.
        </p>

        <div className="venue-grid">
          <div className="venue-card">
            <h3>Dirección</h3>
            <p>Calle Principal 123, Centro Ciudad</p>
          </div>
          <div className="venue-card">
            <h3>Horario</h3>
            <p>Lunes a Domingo · 12:00 PM - 11:00 PM</p>
          </div>
          <div className="venue-card">
            <h3>Teléfono</h3>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>
      </section>

      
    </div>
  )
}

export default App
