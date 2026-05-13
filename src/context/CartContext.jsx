import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // AGREGAR AL CARRITO
  const addToCart = (pizza) => {
    const pizzaExists = cart.find(
      (item) => item.id === pizza.id
    );

    if (pizzaExists) {
      const updatedCart = cart.map((item) =>
        item.id === pizza.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...pizza,
          quantity: 1,
        },
      ]);
    }
  };

  // AUMENTAR
  const increment = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  // DISMINUIR
  const decrement = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  // TOTAL
  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increment,
        decrement,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};