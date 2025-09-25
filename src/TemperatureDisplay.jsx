import React from "react";
import "./TemperatureDisplay.css";

function TemperatureDisplay({ value }) {
  let status = "";
  let className = "";

  if (value > 30) {
    status = "Hot";
    className = "hot";
  } else if (value < 15) {
    status = "Cold";
    className = "cold";
  } else {
    status = "Normal";
    className = "normal";
  }

  return (
    <div className={`temp-card ${className}`}>
      <h2>{status}</h2>
      <p>{value}°C</p>
    </div>
  );
}

export default TemperatureDisplay;
