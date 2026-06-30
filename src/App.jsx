import "./App.css";
import PizzaToppings from "./PizzaToppings/PizzaToppings";
import PizzaToppingSelect from "./PizzaToppings/PizzaToppingSelect";
import { PIZZATOPPINGSLIST } from "./data";
import { useState } from "react";

function App() {
  const [pizzaToppings, setPizzaToppings] = useState(PIZZATOPPINGSLIST);
  const [selectedTopping, setSelectedTopping] = useState(null);

  return (
    <div>
      <h1>Welcome to the AwesomeSoCool Pizza shop!</h1>
      <PizzaToppings
        pizzaToppings={pizzaToppings}
        setSelectedTopping={setSelectedTopping}
      />
      <hr />
      <PizzaToppingSelect selectedTopping={selectedTopping} />
    </div>
  );
}

export default App;
