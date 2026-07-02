import { createContext, useContext, useState } from "react";

//1. Create Context
const CartContext = createContext();

//2. Create a provider for the context
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (topping) => {
    const itemExists = cart.find((item) => {
      return item.id === topping.id;
    });
    if (itemExists) {
      const mappedCart = cart.map((item) => {
        return item.id === topping.id ? { ...item, quantity: item.quantity + 1 } : item;
      });
      setCart(mappedCart);
    } else {
      const item = { ...topping, quantity: 1 };
      setCart([...cart, item]);
    }
  };

  const reduceCartItemQuantity = (topping) => {
    const mappedCart = cart.map((item) => {
      return item.id === topping.id ? { ...item, quantity: item.quantity - 1 } : item;
    });
    const filteredCart = mappedCart.filter((item) => {
      return item.quantity > 0;
    });
    setCart(filteredCart);
  };

  const calculateTotal = () => {
    return cart.reduce((acc, cur) => {
      return acc + cur.quantity * cur.price;
    }, 0);
  };
  const value = { cart, setCart, addToCart, reduceCartItemQuantity, calculateTotal };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

//3. Create hook for the components to consume the context
export function useCart() {
  const context = useContext(CartContext);
  //guard case
  if (!context) {
    throw Error("useCart must be used within a CartContext Provider");
  }

  return context;
}
