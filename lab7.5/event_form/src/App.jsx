import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('form_data');
    return saved ? JSON.parse(saved) : { username: "", email: "" };
  });

  // This hook ensures we only talk to the browser storage when 'formData' changes
  useEffect(() => {
    localStorage.setItem('form_data', JSON.stringify(formData));
  }, [formData]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert(`Success! Data saved for ${formData.username}`);
  };

  return (
    <div className="p-10">
      <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 max-w-sm">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username} // Makes the input "persistent" on screen
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            className="border border-gray-300 p-2 rounded"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email} // Makes the input "persistent" on screen
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="border border-gray-300 p-2 rounded"
          />
        </div>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
          Submit
        </button>
      </form>
    </div>
  )
}

export default App