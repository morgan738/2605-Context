import PizzaTopping from "./PizzaTopping";

const PizzaToppings = ({ pizzaToppings, setSelectedTopping, addToCart }) => {
  const handleClick = (topping) => {
    setSelectedTopping(topping);
  };
  return (
    <div>
      <h2>Pizza Toppings</h2>
      <ul>
        {pizzaToppings.map((topping) => {
          return (
            <div key={topping.id}>
              <PizzaTopping
                topping={topping}
                setSelectedTopping={setSelectedTopping}
                addToCart={addToCart}
              />
              <button
                onClick={() => {
                  handleClick(topping);
                }}
              >
                See Details
              </button>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default PizzaToppings;
