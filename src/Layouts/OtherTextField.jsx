import React from 'react'
import styles from '/src/Styles/Training.module.css'

const OtherTextField = ({ watchValue, expectedValue = "Other", value, onChange, name, label, className = "",
  style = {},
  inputClassName = "",
  inputStyle = {}, }) => {
  // Support both string and object formats
  const isOther =
    (typeof watchValue === "string" && watchValue === expectedValue) ||
    (typeof watchValue === "object" && watchValue?.value === expectedValue);

  return (
    <>
      {isOther && (
        <div className={className} style={style}>
          <label>{label || "Please specify:"}</label>
          <input
            type="text"
            name={name}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Enter ${label?.toLowerCase() || "value"}`}
            className={styles.inputField}
          />
        </div>
      )}
    </>
  );
};
export default OtherTextField;