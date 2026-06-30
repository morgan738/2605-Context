const PizzaToppings = ({ pizzaToppings, setSelectedTopping }) => {
  const handleClick = (topping) => {
    setSelectedTopping(topping);
  };
  return (
    <div>
      <h2>Pizza Toppings</h2>
      <ul>
        {pizzaToppings.map((topping) => {
          return (
            <li
              key={topping.id}
              onClick={() => {
                handleClick(topping);
              }}
            >
              {topping.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PizzaToppings;
