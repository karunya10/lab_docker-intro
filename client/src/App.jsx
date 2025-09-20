// client/src/App.jsx
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // The backend URL is now relative to the proxy we will set up
    fetch("http://localhost:3006/api")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Failed to fetch:", err));
  }, []);

  return (
    <div className="App">
      <h1>MERN Docker App</h1>
      <p>
        Message from backend: <strong>{message || "Loading..."}</strong>
      </p>
    </div>
  );
}

export default App;
