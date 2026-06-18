import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    setCounter((prev) => {
      if (prev >= 20) {
        alert("Enough count");
        return 20;
      }
      return prev + 1;
    });
  };

  const reduceVal = () => {
    setCounter((prev) => {
      if (prev <= 0) {
        alert("Count can't be negative");
        return 0;
      }
      return prev - 1;
    });
  };

  return (
    <>
      <h1>Counter Page</h1>

      <h3>Counter: {counter}</h3>

      <button onClick={addValue}>
        Increase Value: {counter}
      </button>

      <br /><br />

      <button onClick={reduceVal}>
        Reduce Value: {counter}
      </button>

      <p>Current Value: {counter}</p>
    </>
  );
}

export default App;