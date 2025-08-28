import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import NumberField from "/src/Layouts/NumberField";

const Sales = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);

  function initialFormState() {
    return {
      saleInput: "",
      customInput: "",
      unit: "",
      amount: 0,
    };
  }

  const saleOptions = ["Details of Input", "Planting Material", "Other"];
  const unitOptions = ["Nos", "Kg", "Quantity"];

  const openAddDialog = () => {
    setFormData(initialFormState());
    setEditIndex(null);
    setDialogOpen(true);
  };

  const openEditDialog = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
    setDialogOpen(true);
  };

  const handleSave = () => {
    let finalData = { ...formData };
    if (finalData.saleInput === "Other" && finalData.customInput.trim() !== "") {
      finalData.saleInput = finalData.customInput; // replace with entered text
    }
    delete finalData.customInput;

    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = finalData;
      setData(updated);
    } else {
      setData([...data, finalData]);
    }

    setDialogOpen(false);
    setFormData(initialFormState());
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.container}>
      <div className={styles.borderFields}>
        <div className={styles.tabContent}>
          <div className={styles.addTables}>
            <p className={styles.titleaddbtn}>
              Sales Input / Planting Material
              <button
                onClick={openAddDialog}
                style={{
                  marginLeft: "20px",
                  padding: "5px 10px",
                  backgroundColor: "whitesmoke",
                  color: "black",
                  border: "2px solid orangered",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                <FaPlus style={{ color: "orangered" }} />
                Add
              </button>
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Sale Input</th>
                    <th>Unit</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.saleInput}</td>
                        <td>{item.unit}</td>
                        <td>{item.amount}</td>
                        <td>
                          <FaEdit
                            onClick={() => openEditDialog(index)}
                            style={{
                              color: "green",
                              cursor: "pointer",
                              marginRight: "10px",
                            }}
                          />
                          <FaTrash
                            onClick={() => handleDelete(index)}
                            style={{ color: "red", cursor: "pointer" }}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        style={{ textAlign: "center", color: "#999" }}
                      >
                        No records yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Dialog */}
            {dialogOpen && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "rgba(0, 0, 0, 0.3)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 1000,
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "8px",
                    width: "500px",
                    border: "1px solid #ccc",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginBottom: "15px",
                    }}
                  >
                    {editIndex !== null ? "Edit Entry" : "Add Entry"}
                  </h4>

                  {/* Sale Input */}
                  <div style={{ marginBottom: "15px", width: "100%" }}>
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        display: "block",
                        fontSize: "clamp(0.5rem, 2vw, 1rem)",
                      }}
                    >
                      Sale Input
                    </label>
                    <select
                      value={formData.saleInput}
                      onChange={(e) =>
                        setFormData({ ...formData, saleInput: e.target.value })
                      }
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "100%",
                        padding: "8px",
                        backgroundColor: "whitesmoke",
                      }}
                    >
                      <option value="">-- Select --</option>
                      {saleOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {formData.saleInput === "Other" && (
                      <input
                        type="text"
                        placeholder="Enter custom input"
                        value={formData.customInput}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customInput: e.target.value,
                          })
                        }
                        style={{
                          marginTop: "10px",
                          border: "1px solid #ce5d13",
                          borderRadius: "5px",
                          width: "100%",
                          padding: "8px",
                          backgroundColor: "whitesmoke",
                        }}
                      />
                    )}
                  </div>

                  {/* Unit */}
                  <div style={{ marginBottom: "15px", width: "100%" }}>
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        display: "block",
                        fontSize: "clamp(0.5rem, 2vw, 1rem)",
                      }}
                    >
                      Unit
                    </label>
                    <select
                      value={formData.unit}
                      onChange={(e) =>
                        setFormData({ ...formData, unit: e.target.value })
                      }
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "100%",
                        padding: "8px",
                        backgroundColor: "whitesmoke",
                      }}
                    >
                      <option value="">-- Select Unit --</option>
                      {unitOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Amount */}
                  <div style={{ marginBottom: "15px", width: "100%" }}>
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        display: "block",
                        fontSize: "clamp(0.5rem, 2vw, 1rem)",
                      }}
                    >
                      Amount
                    </label>
                    <div className={styles.formItemNumber}>
                                                    <div className={styles.formItem}>  
                    <NumberField
                      value={formData.amount}
                      onChange={(val) =>
                        setFormData({ ...formData, amount: val })
                      }
                    />
                    </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: "20px",
                      width: "100%",
                    }}
                  >
                    <button
                      onClick={() => {
                        setDialogOpen(false);
                        setEditIndex(null);
                      }}
                      style={{
                        marginRight: "10px",
                        cursor: "pointer",
                        height: "1.8rem",
                        width: "80px",
                        border: "2px solid #d98400",
                        color: "white",
                        backgroundColor: "orange",
                        borderRadius: "20px",
                        fontSize: "15px",
                      }}
                    >
                      Cancel
                    </button>
                 <button
                      onClick={handleSave}
                      style={{
                        cursor: "pointer",
                        height: "1.8rem",
                        width: "80px",
                        border: "2px solid #d98400",
                        color: "white",
                        backgroundColor: "orange",
                        borderRadius: "20px",
                        fontSize: "15px",
                      }}
                    >
                      {editIndex !== null ? "Save" : "Add"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
