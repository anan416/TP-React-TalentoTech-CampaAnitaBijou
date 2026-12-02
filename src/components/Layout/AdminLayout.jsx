import { Outlet, Navigate, Link } from "react-router-dom";
import { Header } from "../Header/Header";
import { useAuth } from "../../context/AuthContext";

export const AdminLayout = () => {
  const { user, logout } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.rol !== "admin") return <Navigate to="/" replace />;

  return (
    <>
      <Header />
      <header>
        <nav>
          <ul className="letras">
            <li className="linkLogin"><Link to="/altaProductos">Alta de productos</Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
};