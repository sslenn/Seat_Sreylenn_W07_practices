import { useState } from 'react'
import 'tailwindcss';
import './App.css'

const CounterControls = ({ onAdd, onReset }) => {
  return (
    <div className="flex gap-2">
      <button onClick={onAdd} className="border p-2">
        Add Click
      </button>
      <button onClick={onReset} className="border p-2">
        Reset
      </button>
    </div>
  );
};

function App() {
  const [states, setStates] = useState({clicks: 0, lastUpdate: ""});

  const updateStats = (newClicks, action) => {
    const updatedStats = {...states, clicks: newClicks, lastUpdate: action};
    setStates(updatedStats);
    localStorage.setItem('counter_stats', JSON.stringify(updatedStats));
  }

  return (
    <>
      <div className="p-10">
        <h3>Clicks: {states.clicks } | Last Update: {states.lastUpdate}</h3>

        <CounterControls
          onAdd = {() => updateStats(states.clicks + 1, "Added")}
          onReset = {() => updateStats(0, "Reset")}
         
        />  
      </div>
    </>
  )
}

export default App
