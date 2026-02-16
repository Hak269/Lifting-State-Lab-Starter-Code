import { useState } from "react";
import "./counter.css";

function CounterDisplay({counter}) {
  return (
    <div className="counter-display">
      <p className="counter-label">Current Count</p>
      <h2 className="counter-value">{counter}</h2>
    </div>
  );
}

export default CounterDisplay;