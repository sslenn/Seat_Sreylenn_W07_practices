import { useState } from 'react'
import 'tailwindcss';
import './App.css'

const Rating = ({ currentStar, onUpdate}) => {
  return (
    <div className="flex gap-2">
      <p>Current Rating: {currentStar}</p>
     
      <button onClick={() => onUpdate(currentStar + 1)} className="border p-2">
        +
      </button>
    </div>
  );
}

function App() {
  const [movie, setMovie] = useState({title: 'Inception', rating: 0});

   const handleScoreUpdate = (newStar) => {
      const updatedMovie = {...movie, rating: newStar};
      setMovie(updatedMovie);
      localStorage.setItem('movie', JSON.stringify(updatedMovie));
  };  


  return (
    <>
      <h1>{movie.title}</h1>
      <Rating currentStar={movie.rating} onUpdate={handleScoreUpdate} />
    </>
  )
}

export default App
