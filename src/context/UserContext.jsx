import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(false);
  const [email, setEmail] = useState("");

  // LOGIN
  const login = async ({ email, password }) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Error al iniciar sesión");
      }

      setToken(data.token);
      setEmail(data.email);

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  // REGISTER
  const register = async ({ email, password }) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Error al registrar usuario");
      }

      setToken(data.token);
      setEmail(data.email);

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  // PROFILE
  const getProfile = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Error al obtener perfil");
      }

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  // LOGOUT
  const logout = () => {
    setToken(false);
    setEmail("");
  };

  return (
    <UserContext.Provider
      value={{
        token,
        email,
        login,
        register,
        logout,
        getProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};