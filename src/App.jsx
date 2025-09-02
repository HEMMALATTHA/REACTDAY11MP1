import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // Auto-increment counter every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1); // use functional update
    }, 1000);

    // cleanup when component unmounts
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>⏱️ Auto Counter</h1>
      <h2>{count}</h2>
    </div>
  );
}
