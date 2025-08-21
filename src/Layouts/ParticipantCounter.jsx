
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
    border: "1px solid #ccc",
    borderRadius: "8px",
    overflow: "hidden",
    width: "100px",
    height: "30px",
    fontFamily: "Segoe UI, sans-serif",
  },
  counterBtn: {
    flex: "0 0 30%",   // left & right fixed size
    color: "black",
    backgroundColor:"lightgrey",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    height: "100%",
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