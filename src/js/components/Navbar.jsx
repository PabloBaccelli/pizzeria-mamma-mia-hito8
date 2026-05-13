import "../../styles/navbar.css";

import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../../context/CartContext";
import { UserContext } from "../../context/UserContext";

const Navbar = () => {
  const { total } = useContext(CartContext);

  const { token, logout } =
    useContext(UserContext);

  return (
    <nav className="navbar">
      {/* IZQUIERDA */}
      <div className="nav-left">
        <h2>Pizzería Mamma Mia</h2>

        <Link to="/">
          <button>🍕 Home</button>
        </Link>

        {token ? (
          <>
            <Link to="/profile">
              <button>🔓 Profile</button>
            </Link>

            <button onClick={logout}>
              🔒 Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button>🔐 Login</button>
            </Link>

            <Link to="/register">
              <button>🔐 Register</button>
            </Link>
          </>
        )}
      </div>

      {/* DERECHA */}
      <div className="nav-right">
        <Link to="/cart">
          <button>
            🛒 Total: ${total.toLocaleString()}
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;