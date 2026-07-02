import CartItem from "./CartItem";
import { useCart } from "../Context/CartContext";

const Cart = () => {
  //console.log(useCart());
  const { cart, calculateTotal } = useCart();

  return (
    <div>
      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => {
            return <CartItem item={item} key={item.id} />;
          })}
          <div>
            <p>Total: {calculateTotal()} </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
