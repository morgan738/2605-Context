import "./App.css";
import PizzaToppings from "./PizzaToppings/PizzaToppings";
import PizzaToppingSelect from "./PizzaToppings/PizzaToppingSelect";
import Cart from "./Cart/Cart";
import { PIZZATOPPINGSLIST } from "./data";
import { useState } from "react";

function App() {
  const [pizzaToppings, setPizzaToppings] = useState(PIZZATOPPINGSLIST);
  const [selectedTopping, setSelectedTopping] = useState(null);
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

  return (
    <div>
      <h1>Welcome to the AwesomeSoCool Pizza shop!</h1>
      <PizzaToppings
        pizzaToppings={pizzaToppings}
        setSelectedTopping={setSelectedTopping}
        addToCart={addToCart}
      />
      <hr />
      <PizzaToppingSelect selectedTopping={selectedTopping} />
      <hr />
      <Cart cart={cart} addToCart={addToCart} reduceCartItemQuantity={reduceCartItemQuantity} />
    </div>
  );
}

export default App;
