import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";

import { UserContext } from "../context/UserContext";

const RegisterPage = () => {
  const { token, register } =
    useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDACIONES
    if (
      !email ||
      !password ||
      !confirmPassword
    ) {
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

    if (password !== confirmPassword) {
      setMensaje(
        "Los passwords no coinciden"
      );
      return;
    }

    // REGISTER REAL
    const success = await register({
      email,
      password,
    });

    if (success) {
      setMensaje("Registro exitoso ✅");
    } else {
      setMensaje(
        "Error al registrar usuario ❌"
      );
    }
  };

  // REDIRECCIÓN
  if (token) {
    return <Navigate to="/" />;
  }

  return (
    <div>
      <h2>Registro</h2>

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

        <input
          type="password"
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
        />

        <button type="submit">
          Registrarse
        </button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
};

export default RegisterPage;