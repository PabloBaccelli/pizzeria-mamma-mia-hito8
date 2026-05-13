import "../../styles/card.css";
import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../../context/CartContext";

const CardPizza = ({ id, name, price, ingredients, img }) => {
  const { addToCart } = useContext(CartContext);

  const handleAdd = () => {
    addToCart({
      id,
      name,
      price,
      img,
    });
  };

  return (
    <div className="card">
      <img src={img} alt={name} />

      <h2>{name}</h2>

      <ul>
        {ingredients.map((ing, index) => (
          <li key={index}>🍕 {ing}</li>
        ))}
      </ul>

      <p>${price.toLocaleString()}</p>

      <div className="card-buttons">
        <Link to={`/pizza/${id}`}>
          <button>Ver más 👀</button>
        </Link>

        <button onClick={handleAdd}>
          Añadir 🛒
        </button>
      </div>
    </div>
  );
};

export default CardPizza;