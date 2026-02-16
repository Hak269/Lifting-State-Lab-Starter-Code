import "./counter.css";
import { useState } from "react";

function CounterControls({counter, setCounter}) {
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={() => setCounter(counter-1)}
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={() => setCounter(counter+1)}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
