import React from "react";

function App() {
  // Step 2: State to keep the value of text entered (string, default empty)
  const [text, setText] = React.useState("");

  // Step 1: Handle key pressed event on the input
  function handleTextChange(e) {
    setText(e.target.value);
  }

  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      {/* Step 1: Listen to onChange to capture every keystroke */}
      <input onChange={handleTextChange} value={text} />

      <p>
        <label>Here is the text in upper case</label>
        {/* Step 3: Display the text in upper case */}
        <input disabled value={text.toUpperCase()} />
      </p>
    </main>
  );
}

export default App;
