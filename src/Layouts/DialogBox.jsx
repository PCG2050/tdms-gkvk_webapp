import React, { useState } from "react";
import styles from "/src/Styles/DialogBox.module.css";

const DialogBox = ({ isOpen, onClose, onSave, title }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    salary: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = () => {
    onSave(formData); // pass data to parent
    setFormData({ name: "", age: "", salary: "" }); // reset fields
    onClose(); // close dialog
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <h2>{title}</h2>

        {/* Input fields */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="number"
          name="salary"
          placeholder="Enter Salary"
          value={formData.salary}
          onChange={handleChange}
          className={styles.input}
        />

        {/* Save button */}
        <button onClick={handleSave} className={styles.saveBtn}>
          Add
        </button>
      </div>
    </div>
  );
};

export default DialogBox;
