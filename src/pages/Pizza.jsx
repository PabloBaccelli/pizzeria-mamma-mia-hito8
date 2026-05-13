import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";

import { CartContext } from "../context/CartContext";

const Pizza = () => {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/pizzas/${id}`
        );

        const data = await res.json();

        setPizza(data);
      } catch (error) {
        console.error("Error al obtener pizza:", error);
      }
    };

    getPizza();
  }, [id]);

  // loading
  if (!pizza) return <p>Cargando pizza...</p>;

  const handleAdd = () => {
    addToCart({
      id: pizza.id,
      name: pizza.name,
      price: pizza.price,
      img: pizza.img,
    });
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <img
        src={pizza.img}
        alt={pizza.name}
        style={{
          width: "100%",
          borderRadius: "10px",
        }}
      />

      <h2 style={{ marginTop: "20px" }}>
        {pizza.name}
      </h2>

      <p>{pizza.desc}</p>

      <h3>Ingredientes:</h3>

      <ul>
        {pizza.ingredients.map((ing, index) => (
          <li key={index}>🍕 {ing}</li>
        ))}
      </ul>

      <h3>
        ${pizza.price.toLocaleString()}
      </h3>

      <button
        style={{ marginTop: "10px" }}
        onClick={handleAdd}
      >
        Añadir 🛒
      </button>
    </div>
  );
};

export default Pizza;