import React, { useState } from "react";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#e8f5e9",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      {!started ? (
        <>
          <h1>Paradise Nursery</h1>
          <p>Where Green Meets Serenity</p>
          <p>Welcome to our beautiful collection of plants.</p>

          <button
            onClick={() => setStarted(true)}
            style={{
              backgroundColor: "#388e3c",
              color: "white",
              padding: "15px 30px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "18px"
            }}
          >
            Get Started
          </button>
        </>
      ) : (
        <h1>Explore Our Plants</h1>
      )}
    </div>
  );
}

export default App;
