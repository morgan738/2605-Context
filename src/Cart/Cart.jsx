import CartItem from "./CartItem";

const Cart = ({ cart, addToCart, reduceCartItemQuantity }) => {
  const calculateTotal = () => {
    return cart.reduce((acc, cur) => {
      return acc + cur.quantity * cur.price;
    }, 0);
  };

  return (
    <div>
      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => {
            return (
              <CartItem
                item={item}
                key={item.id}
                addToCart={addToCart}
                reduceCartItemQuantity={reduceCartItemQuantity}
              />
            );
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
