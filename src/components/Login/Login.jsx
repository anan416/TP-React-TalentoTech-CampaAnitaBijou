import { useState } from 'react';
import { useAuth, } from "../../context/AuthContext";
import { useNavigate } from 'react-router-dom';

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError(null);

        login(email, password)
        .then(() => navigate("/"))
        .catch((err) => {
        console.error("Error en el login:", err.code, err.message);
        setError("Correo o contraseña incorrectos");
      });
  }; return(
        <div className='login'>
            <h2 >Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <button type="submit">Ingresar</button>
            </form>
        </div>)
};