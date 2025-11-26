import { Component } from "react";

export class ClassTrafficLight extends Component {
  state = {
    color: "red",
  };

  nextState = () => {
    const { color } = this.state;

    if (color === "red") {
      this.setState({ color: "green" });
    } else if (color === "green") {
      this.setState({ color: "yellow" });
    } else if (color === "yellow") {
      this.setState({ color: "red" });
    }
  };
  render() {
    const { color } = this.state;
    return (
      <div className="traffic-light-box">
        <h2>Class Traffic Light</h2>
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
        <button className="next-state-button" onClick={this.nextState}>
          Next State
        </button>
      </div>
    );
  }
}
