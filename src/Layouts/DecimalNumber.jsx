import React from 'react'
import '/src/Styles/Number.css'

const DecimalNumber = ({ value, onChange, min = 0, step = 0.1 }) => {
  const increment = (e) => {
    e.preventDefault();
    onChange((parseFloat(value) || 0) + step);
  };

  const decrement = (e) => {
    e.preventDefault();
    onChange(Math.max((parseFloat(value) || 0) - step, min));
  };

  const handleChange = (e) => {
    const val = e.target.value;

    if (val === "") {
      onChange(""); // allow empty while typing
      return;
    }

    const num = parseFloat(val);
    if (!isNaN(num)) {
      onChange(num);
    }
  };

  return (
    <div className="numberInput1">
      <button type="button" onClick={decrement} className="decrement">-</button>

      <input
        type="number"
        value={value ?? ""}
        onChange={handleChange}
        min={min}
        step={step || "any"}
      />

      <button type="button" onClick={increment} className="increment">+</button>
    </div>
  );
};

export default DecimalNumber;
