import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import NumberField from "/src/Layouts/NumberField";

const Advisory = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);

  function initialFormState() {
    return {
      type: "",
      numbers: 0,
      beneficiaries: 0,
      submittedDate: "",
    };
  }

  const typeOptions = [
    "Facebook sms",
    "sms sent to registered farmers",
    "No of Whatsapp groups",
    "No of whatsapp sms",
    "No of whatsapp queries answered",
    "No of Phone calls",
    "No of Face to Face Discussions",
    "No of Group Discussions",
    "No of Emails sent",
    "No of News Paper coverage",
  ];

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

  const formatDateTime = () => {
    const now = new Date();
    return now.toLocaleString("en-US", {
      dateStyle: "short",
      timeStyle: "short",
      hour12: true,
    });
  };

  const handleSave = () => {
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = { ...formData };
      setData(updated);
    } else {
      setData([
        ...data,
        { ...formData, submittedDate: formatDateTime() },
      ]);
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
              Advisory Services
              <button onClick={openAddDialog} className={styles.dialogbtn}>
                <FaPlus style={{ color: "orangered" }} />
                Add
              </button>
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Type</th>
                    <th>Numbers</th>
                    <th>Number of Beneficiaries</th>
                    <th>Submitted Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.type}</td>
                        <td>{item.numbers}</td>
                        <td>{item.beneficiaries}</td>
                        <td>{item.submittedDate}</td>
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
                        colSpan={6}
                        style={{ textAlign: "center", color: "#999" }}
                      >
                        No records yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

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
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginBottom: "15px",
                      color: " rgb(30, 15, 165)"

                    }}
                  >
                    {editIndex !== null ? "Edit Entry" : "Add Entry"}
                  </h4>

                  {/* Dropdown field */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      width: "100%",
                      marginBottom: "15px",
                    }}
                  >
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        textAlign: "left",
                        fontSize: "clamp(0.5rem, 2vw, 1rem)",
                         color: "rgb(30, 15, 165)"

                      }}
                    >
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                     
                      }
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "100%",
                        padding: "8px",
                        backgroundColor: "whitesmoke",
                        fontSize: "clamp(0.5rem, 2vw, 1rem)",
                      }}
                    >
                      <option value="" style={{color: "rgb(81, 70, 180)"}}>-- Select Type --</option>
                      {typeOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Number inputs */}
                  {[
                    { name: "numbers", label: "Numbers" },
                    { name: "beneficiaries", label: "Number of Beneficiaries" },
                  ].map((field) => (
                    <div
                      key={field.name}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        marginBottom: "15px",
                        width: "100%",
                      }}
                    >
                      <label
                        style={{
                          fontWeight: "bold",
                          marginBottom: "5px",
                          textAlign: "left",
                          fontSize: "clamp(0.5rem, 2vw, 1rem)",
                          color: "rgb(30, 15, 165)"
                        }}
                      >
                        {field.label}
                      </label>
                      <div className={styles.formItemNumber}>
                        <div className={styles.formItem}>
                          <NumberField
                            value={formData[field.name]}
                            onChange={(val) =>
                              setFormData({ ...formData, [field.name]: val })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}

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

export default Advisory;
