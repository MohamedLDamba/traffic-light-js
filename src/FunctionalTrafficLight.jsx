import { useState } from "react";

export const FunctionalTrafficLight = () => {
  const [color, setColor] = useState("red");

  function nextState() {
    if (color === "red") setColor("green");
    else if (color === "green") setColor("yellow");
    else if (color === "yellow") setColor("red");
  }
  return (
    <div className="traffic-light-box">
      <h2>Functional Traffic Light</h2>
      <div className="traffic-light">
        {/* Background color can be black | yellow | red | green */}
        <div className={`circle ${color === "red" ? "red" : "black"}`}></div>
        <div
          className={`circle ${color === "yellow" ? "yellow" : "black"}`}
        ></div>
        <div
          className={`circle ${color === "green" ? "green" : "black"}`}
        ></div>
      </div>
      <button className="next-state-button" onClick={nextState}>
        Next State
      </button>
    </div>
  );
};
