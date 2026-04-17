import { Routes , Route, } from "react-router-dom";
import { Menu , Contact, Navbar , Footer, About } from '../components/index';
import App from "../App";


export const AppRouter = () => {
  return (
   
<>
   <Navbar />
    <Routes>
        <Route path="/" element={ <App/>} />
        <Route path="/menu" element={ <Menu />  } />
        <Route path="/about" element={ < About /> } />
        <Route path="/contact" element={ <Contact /> } />
    </Routes>   
    <Footer />

</>

  )
}
