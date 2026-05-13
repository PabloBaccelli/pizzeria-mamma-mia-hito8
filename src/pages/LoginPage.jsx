import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";

import { UserContext } from "../context/UserContext";

const LoginPage = () => {
  const { token, login } =
    useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMensaje(
        "Todos los campos son obligatorios"
      );
      return;
    }

    if (password.length < 6) {
      setMensaje(
        "El password debe tener al menos 6 caracteres"
      );
      return;
    }

    // LOGIN REAL
    const success = await login({
      email,
      password,
    });

    if (success) {
      setMensaje("Login exitoso ✅");
    } else {
      setMensaje(
        "Email o contraseña incorrectos ❌"
      );
    }
  };

  // REDIRECCIÓN
  if (token) {
    return <Navigate to="/" />;
  }

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Ingresar
        </button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
};

export default LoginPage;