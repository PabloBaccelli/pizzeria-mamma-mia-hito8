import {
  useContext,
  useState,
} from "react";

import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Cart = () => {
  const {
    cart,
    total,
    increment,
    decrement,
  } = useContext(CartContext);

  const { token } =
    useContext(UserContext);

  const [mensaje, setMensaje] =
    useState("");

  // CHECKOUT
  const handleCheckout = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/checkouts",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            cart,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Error al procesar compra"
        );
      }

      setMensaje(
        "Compra realizada con éxito ✅"
      );
    } catch (error) {
      console.error(error);

      setMensaje(
        "Error al realizar la compra ❌"
      );
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Carrito 🛒</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          {cart.map((pizza) => (
            <div
              key={pizza.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "20px",
              }}
            >
              <img
                src={pizza.img}
                alt={pizza.name}
                width="100"
              />

              <div>
                <p>{pizza.name}</p>

                <p>
                  ${pizza.price.toLocaleString()}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() =>
                      decrement(pizza.id)
                    }
                  >
                    -
                  </button>

                  <span>
                    {pizza.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increment(pizza.id)
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <h3>
            Total: ${total.toLocaleString()}
          </h3>

          <button
            disabled={!token}
            onClick={handleCheckout}
          >
            Pagar 💳
          </button>

          <p>{mensaje}</p>
        </>
      )}
    </div>
  );
};

export default Cart;