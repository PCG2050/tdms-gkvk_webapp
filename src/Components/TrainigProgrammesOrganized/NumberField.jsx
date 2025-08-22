import React from 'react'
import '/src/Components/TrainigProgrammesOrganized/Number.css'

const NumberField = ({ value, onChange, min = 0, step = 1 }) => {
  const increment = (e) => {
    e.preventDefault();
    onChange((value || 0) + step);
  };

  const decrement = (e) => {
    e.preventDefault();
    onChange(Math.max((value || 0) - step, min));
  };

  const handleChange = (e) => {
    const val = e.target.value;

    if (val === "") {
      onChange(""); // allow empty while typing
      return;
    }

    const num = parseInt(val, 10);
    if (!isNaN(num)) {
      onChange(num);
    }
  };

  return (
    <div className="number-input">
      <button type="button" onClick={decrement} className="decrement">-</button>

      <input
        type="text"
        value={value ?? ""}
        onChange={handleChange}
        min={min}
        step={step}
      />

      <button type="button" onClick={increment} className="increment">+</button>
    </div>
  );
};

export default NumberField;
