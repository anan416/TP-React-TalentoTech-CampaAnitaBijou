import {Nav} from "../Nav/Nav";
import logo from "../../assets/Logo.png";
import {Link} from "react-router-dom";
import {useCart} from "../../context/CartContext";
import {useAuth} from "../../context/AuthContext"

import "./Header.css";

export const Header = () => {
    const {getTotalCarrito} = useCart();
    const { user, logout } = useAuth();
    const totalCarrito = getTotalCarrito();
    return(
        <header>
            <h1>CampAnita Bijou</h1>
            <Link to="/"><img className="icono" src={logo} alt="Logo"/></Link>
            <li className="letras">¡Hola, {user.email}! </li>
            <ul>{user ? (<>{user.rol === "admin" && (<li className="linkLogin"><Link to="/altaProductos">Alta productos</Link></li>)}
            <li className="linkLogin letras" onClick={logout}> Cerrar sesión</li>
            </>
        ) : (
          <li className="linkLogin"> 
            <Link to="/login" className="letras">Iniciar sesión</Link>
          </li>
        )}
        </ul>
        <div id="carrito">
            <Link to="/carrito"><i className="fa-solid fa-cart-shopping"></i></Link><p className="letras carrito">{totalCarrito}</p>
        </div>
 
        <Nav/>

        </header>
        
    );
};

