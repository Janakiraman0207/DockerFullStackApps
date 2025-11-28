import React, { useEffect, useState } from "react";
import "./styles.css";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  return (
    <div className="page">
      <h1>Fullstack App with Docker 🚀</h1>
      <div className="grid">
        {items.map(p => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
