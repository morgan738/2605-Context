import { useCart } from "../Context/CartContext";

const CartItem = ({ item }) => {
  const { reduceCartItemQuantity, addToCart } = useCart();
  return (
    <div>
      <h5>{item.name}</h5>
      <p>Price: {item.price * item.quantity}</p>
      <p>
        Quantity:{" "}
        <button
          onClick={() => {
            reduceCartItemQuantity(item);
          }}
        >
          -
        </button>{" "}
        {item.quantity}{" "}
        <button
          onClick={() => {
            addToCart(item);
          }}
        >
          +
        </button>
      </p>
      <hr />
    </div>
  );
};

export default CartItem;
