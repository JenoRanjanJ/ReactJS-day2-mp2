import React, { useState } from "react";
import TemperatureDisplay from "./TemperatureDisplay";

function App() {
  const [temp, setTemp] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Temperature Display</h1>

      {/* Input Box */}
      <input
        type="number"
        placeholder="Enter temperature (°C)"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "2px solid #333",
          margin: "15px 0",
          width: "250px",
        }}
      />

      {/* Show card only if input is entered */}
      {temp !== "" && <TemperatureDisplay value={parseInt(temp)} />}
    </div>
  );
}

export default App;
