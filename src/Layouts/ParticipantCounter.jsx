
import React from "react";

export default function ParticipantCounter({ label, value, onChange }) {
  return (
    <>
      <label>{label} </label>
      <div style={styles.counterWrapper}>

        <button
          type="button"
          style={styles.counterBtn}
          onClick={() => onChange(Math.max(0, value - 1))}
        >
          −
        </button>
        <span style={styles.valueBox}>{value}</span>
        <button
          type="button"
          style={styles.counterBtn}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </>
  );
}

const styles = {
  counterWrapper: {
    display: "inline-flex",
    alignItems: "center",
    // border: "1px solid #ccc",
    overflow: "hidden",
    fontFamily: "Segoe UI, sans-serif",

    border: "1px solid #ce5d13",
    borderRadius: "5px",
    width: "50%",
    maxWidth: "320px",
    fontSize: "clamp(0.5rem, 10vw, 1rem)",
    boxSizing: "border-box",
    backgroundColor: "whitesmoke"
  },


  counterBtn: {
    flex: "0 0 30%",   // left & right fixed size
    color: "black",
    backgroundColor: "lightgrey",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    height: "100%",
    padding: "clamp(0.1rem, 1vh, 1rem) clamp(0.5rem, 1vw, 1.2rem)",
  },
  valueBox: {
    flex: "1",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: "600",
    background: "#f9f9f9",
    color:"black"
  }
};