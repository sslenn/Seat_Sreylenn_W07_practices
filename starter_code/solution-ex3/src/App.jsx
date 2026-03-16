import React from "react";

function App() {
  // States: values for A and B inputs, result text, and whether result is an error
  const [valA, setValA] = React.useState("");
  const [valB, setValB] = React.useState("");
  const [result, setResult] = React.useState("");
  const [isError, setIsError] = React.useState(false);

  function onA(e) {
    setValA(e.target.value);
  }

  function onB(e) {
    setValB(e.target.value);
  }

  function onCompute() {
    const numA = parseFloat(valA);
    const numB = parseFloat(valB);

    // Check if both inputs are valid numbers
    if (isNaN(numA) || isNaN(numB)) {
      setResult("A and B must be numbers!");
      setIsError(true);
    } else {
      setResult(numA + numB);
      setIsError(false);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* Display result in red when it's an error */}
      <input
        disabled
        value={result}
        style={{ color: isError ? "red" : "inherit" }}
      />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
