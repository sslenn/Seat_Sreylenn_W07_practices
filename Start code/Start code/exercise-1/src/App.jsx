import React from "react";

function App() {
  // Step 1: Boolean state - true means raining, false means sunny
  const [isRaining, setIsRaining] = React.useState(false);

  // Step 2: Handle button events
  function onSunnyClick() {
    setIsRaining(false);
  }

  function onRainClick() {
    setIsRaining(true);
  }

  // Step 3: Return title based on state
  function getTitle() {
    return isRaining ? "RAIN TIME!" : "SUN TIME!";
  }

  // Step 3: Return CSS class based on state (defined in index.css)
  function getBackgroundClass() {
    return isRaining ? "rainy" : "sunny";
  }

  return (
    <main className={getBackgroundClass()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunnyClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
