import { useState } from 'react';
import 'tailwindcss';
import './App.css'

function App() {

  const defaultUser = {
    name: 'Guest',
    visitor: 0
  };

  const [user, setUser] = useState(() => {
  const saved = localStorage.getItem("user_data");
  return saved ? JSON.parse(saved) : defaultUser;
});

  return (
    <>
      <div className ="p-10">
        <h1>welcome {user.name}</h1>
        <p>Visits: {user.visitor}</p>
      </div>
    </>
  )
}

export default App
