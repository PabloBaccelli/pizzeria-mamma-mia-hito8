import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useContext } from "react";

import Navbar from "./js/components/Navbar";
import Footer from "./js/components/Footer";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Pizza from "./pages/Pizza";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

import { CartProvider } from "./context/CartContext";

import {
  UserProvider,
  UserContext,
} from "./context/UserContext";

// RUTAS PROTEGIDAS
const AppRoutes = () => {
  const { token } = useContext(UserContext);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          token ? (
            <Navigate to="/" />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/register"
        element={
          token ? (
            <Navigate to="/" />
          ) : (
            <Register />
          )
        }
      />

      <Route path="/cart" element={<Cart />} />

      <Route
        path="/pizza/:id"
        element={<Pizza />}
      />

      <Route
        path="/profile"
        element={
          token ? (
            <Profile />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/404"
        element={<NotFound />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
};

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />

          <AppRoutes />

          <Footer />
        </BrowserRouter>
      </CartProvider>
    </UserProvider>
  );
}

export default App;