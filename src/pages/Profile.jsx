import {
  useContext,
  useEffect,
  useState,
} from "react";

import { Navigate } from "react-router-dom";

import { UserContext } from "../context/UserContext";

const Profile = () => {
  const {
    token,
    logout,
    getProfile,
  } = useContext(UserContext);

  const [userEmail, setUserEmail] =
    useState("");

  // obtener perfil
  useEffect(() => {
    const fetchProfile = async () => {
      const data = await getProfile();

      if (data?.email) {
        setUserEmail(data.email);
      }
    };

    fetchProfile();
  }, []);

  // protección extra
  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h2>Perfil</h2>

      <p>Email: {userEmail}</p>

      <button onClick={logout}>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Profile;