import React from 'react'
import '/src/Styles/Number.css'

const NumberField = ({ value, onChange, min = 0, max, step = 1 }) => {
  const increment = (e) => {
    e.preventDefault();
    const newVal = (value || 0) + step;
    onChange(max !== undefined ? Math.min(newVal, max) : newVal);
  };

  const decrement = (e) => {
    e.preventDefault();
    const newVal = (value || 0) - step;
    onChange(Math.max(newVal, min));
  };

  const handleChange = (e) => {
    const val = e.target.value;

    if (val === "") {
      onChange(""); // allow empty while typing
      return;
    }

    const num = parseInt(val, 10);
    if (!isNaN(num)) {
      let newVal = num;
      if (min !== undefined) newVal = Math.max(newVal, min);
      if (max !== undefined) newVal = Math.min(newVal, max);
      onChange(newVal);
    }
  };

  return (
    <div className="numberInput">
      <button type="button" onClick={decrement} className="decrement">-</button>

      <input
        type="text"
        value={value ?? ""}
        onChange={handleChange}
        min={min}
        max={max}
        step={step}
      />

      <button type="button" onClick={increment} className="increment">+</button>
    </div>
  );
};

export default NumberField;
