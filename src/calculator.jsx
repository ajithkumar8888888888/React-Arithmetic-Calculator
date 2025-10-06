import React, { useState } from "react";
import "./Calculator.css"; 

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <h1 className="title">React Calculator</h1>
        <input
          type="text"
          value={input}
          readOnly
          className="display"
        />
        <div className="buttons">
          {["7","8","9","/",
            "4","5","6","*",
            "1","2","3","-",
            "0",".","+","="].map((item) => (
            <button
              key={item}
              onClick={() =>
                item === "=" ? handleCalculate() : handleClick(item)
              }
            >
              {item}
            </button>
          ))}
          <button onClick={handleClear} className="clear">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
