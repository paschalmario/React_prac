import { useState, useEffect } from "react";

import "./App.css";

const Card = ({ title }) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  useEffect(() => {
    console.log(`${title} has been liked: ${hasLiked}`);
  }, [hasLiked]);
  return (
    <div className="card" onClick={() => setCount(count + 1)}>
      <h2>{title} <br /> {count} </h2>

      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "Liked" : "Like"}
      </button>
    </div>
  );
};

const App = () => {
  return (
    <div className="card-container">
      <Card title="Frozen" actors={[{ name: "John Cena", age: 35 }]} />
      <Card title="The Jungle boy" />
      <Card title="Naruto" />
    </div>
  );
};
export default App;
