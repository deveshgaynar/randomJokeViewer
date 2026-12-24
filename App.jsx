import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'




function App() {
  const [joke, setJoke] = useState("Loading...");

  
  async function getJoke() {
    const res = await fetch(
      "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomjokes/joke/random"
    );
    const result = await res.json();
    setJoke(result.data.content);
  }

  
  useEffect(() => {
     getJoke();
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h1>Joke Viewer</h1>
        <p className="joke">{joke}</p>
        <button className="button" onClick={getJoke}>
        🎲 Ek Aur Sunao
        </button>
      </div>
    </div>
  );
}

export default App;
