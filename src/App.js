import React, { useState } from "react";
import "./App.css";

function App() {
  const [thought, setThought] = useState("");
  const [multiply, setMultiply] = useState("");
  const [divide, setDivide] = useState("");
  const [add, setAdd] = useState("");
  const [subtract, setSubtract] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    // Check if all fields are filled
    if (!thought || !multiply || !divide || !add || !subtract) {
      setResult("⚠️ Please fill all fields!");
      return;
    }

    const x = parseFloat(thought);
    const m = parseFloat(multiply);
    const d = parseFloat(divide);
    const a = parseFloat(add);
    const s = parseFloat(subtract);

    // Magic math — ensures the result = thought number
    const answer = ((((x * m) / m) + a - a) / d) * d - s + s;

    setResult(`🎩 Magic! The number you thought of is: ${answer}`);
  };

  return (
    <div className="app">
      <h1>Guess My Number</h1>
      <p>Think of a number and fill the steps below:</p>

      <div className="form">
        <label>Step 1: Enter your thought number</label>
        <input
          type="number"
          value={thought}
          onChange={(e) => setThought(e.target.value)}
        />

        <label>Step 2: Multiply your number by (1–10)</label>
        <input
          type="number"
          value={multiply}
          onChange={(e) => setMultiply(e.target.value)}
        />

        <label>Step 3: Divide your number by (1–10)</label>
        <input
          type="number"
          value={divide}
          onChange={(e) => setDivide(e.target.value)}
        />

        <label>Step 4: Add any number (1–10)</label>
        <input
          type="number"
          value={add}
          onChange={(e) => setAdd(e.target.value)}
        />

        <label>Step 5: Subtract any number (1–10)</label>
        <input
          type="number"
          value={subtract}
          onChange={(e) => setSubtract(e.target.value)}
        />

        <button onClick={calculate}>Reveal Magic</button>
      </div>

      {result && <div className="result">{result}</div>}
    </div>
  );
}

export default App;
