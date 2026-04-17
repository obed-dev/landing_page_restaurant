import { useNavigate } from 'react-router-dom';
import './Footer.css'

export const Footer = () => {

const navigate = useNavigate();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <h3>Bistro</h3>
          <p>Sabores auténticos, servicio amable y un ambiente perfecto para cada ocasión.</p>
        </div>

        <div className="footer-links">
          <a href="#"  onClick={ (e) => { e.preventDefault(); navigate("/") }}>  Inicio </a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate("/about"); }}>About</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate("/menu"); }}>Menú</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate("/contact"); }}>Contacto</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Bistro. Todos los derechos reservados.</p>
        <p>Diseñado para brindar una experiencia gastronómica única.</p>
      </div>
    </footer>
  )
}
