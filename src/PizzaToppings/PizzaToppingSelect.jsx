const PizzaToppingSelect = ({ selectedTopping }) => {
  return (
    <div>
      <h4>
        The selected pizza topping is{" "}
        {selectedTopping ? selectedTopping.name : "..."}
      </h4>
      <p>Price: ${selectedTopping ? selectedTopping.price : "..."}</p>
    </div>
  );
};

export default PizzaToppingSelect;
