const PizzaTopping = ({ topping, addToCart }) => {
  return (
    <li key={topping.id}>
      <h4>{topping.name}</h4>
      <button
        onClick={() => {
          addToCart(topping);
        }}
      >
        Add To Cart
      </button>
    </li>
  );
};

export default PizzaTopping;
