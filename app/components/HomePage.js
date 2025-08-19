import { useState } from "react";

function HomePage() {
  const [count, setCount] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div>
      <h2>Welcome to the Home Page</h2>
      <p>This is the starting point of the application.</p>

      {/* Counter Example */}
      <section className="section">
        <h3>Interactive Counter</h3>
        <button className="btn-primary" onClick={() => setCount(count + 1)}>
          Click Me
        </button>
        <p>Current Count: <strong>{count}</strong></p>
        {count >= 5 ? (
          <p className="success">🎉 Great job! You clicked 5 or more times!</p>
        ) : (
          <p className="info">Keep clicking to reach 5!</p>
        )}
      </section>

      {/* Toggle Info Example */}
      <section className="section">
        <h3>Extra Info Toggle</h3>
        <button className="btn-secondary" onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? "Hide Info" : "Show Info"}
        </button>
        {showInfo && <p>This text is conditionally rendered!</p>}
      </section>
    </div>
  );
}

export default HomePage;
