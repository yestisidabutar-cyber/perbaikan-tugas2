import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Bersihkan interval ketika komponen dihapus
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "Arial" }}>
      <h1>Jam Digital</h1>
      <h2>{time}</h2>
      <p>Program sederhana menggunakan useEffect</p>
    </div>
  );
}

export default App;
