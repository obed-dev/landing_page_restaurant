import './Menu.css'
import { Navbar } from '../NabvarComponent/Navbar';

interface MenuItem {
  title: string
  description: string
  price: string
}

const menuItems: MenuItem[] = [
  {
    title: 'Pizza artesanal',
    description: 'Base crujiente, salsa casera y queso fundido con ingredientes premium.',
    price: '$12.95',
  },
  {
    title: 'Ensalada fresca',
    description: 'Mezcla de hojas verdes, vegetales de temporada y aderezo balsámico.',
    price: '$9.50',
  },
  {
    title: 'Hamburguesa gourmet',
    description: 'Carne jugosa, pan artesanal y guarnición de papas rústicas.',
    price: '$14.25',
  },
  {
    title: 'Postre de la casa',
    description: 'Delicioso y suave, perfecto para terminar con un sabor inolvidable.',
    price: '$7.50',
  },
]

export const Menu = () => {
  return (
      <section className="menu-section" id="menu">
      
             <h2 className="section-title">Platos destacados</h2>
      <p className="section-description">
        Descubre algunas de nuestras opciones más populares y favoritas de los clientes.
      </p>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <article key={item.title} className="menu-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span>{item.price}</span>
          </article>
        ))}
      </div>
    </section>
  )
}