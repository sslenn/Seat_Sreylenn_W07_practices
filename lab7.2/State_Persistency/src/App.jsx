import { useState } from 'react'
import 'tailwindcss';
import './App.css'

function App() {
  const [profile, setProfile] = useState({name : 'Ronan', isOnline : false});

  const toggleOnlineStatus = () => {
    const updatedProfile = {...profile, isOnline: !profile.isOnline};
    setProfile(updatedProfile);
  };

  localStorage.setItem('user_profile', JSON.stringify(profile));

  return (
    <>
      <div className="p-10">
        <h2 className={[profile.isOnline ? 'text-green-500' : 'text-red-500']}>
          User is {profile.isOnline ? 'Online' : 'Offline'}
        </h2>

  
        <button onClick={toggleOnlineStatus} className="border p-2">
         Change Status
        </button>
      </div>
    </>
  )
}

export default App
