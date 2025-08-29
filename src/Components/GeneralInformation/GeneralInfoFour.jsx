import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/GeneralInfo.module.css";
import NumberField from "/src/Layouts/NumberField";

const GeneralInfoFour = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);
  const [addActive, setAddActive] = useState(false);

  function initialFormState() {
    return {
      date: "",
      eventName: "",
      activities: "",
      village: "",
      male_scst: 0,
      male_gen: 0,
      female_scst: 0,
      female_gen: 0,
      ext_m: 0,
      ext_f: 0,
    };
  }

  const openAddDialog = () => {
    setFormData(initialFormState());
    setEditIndex(null);
    setDialogOpen(true);
    setAddActive(true);
  };

  const openEditDialog = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
    setDialogOpen(true);
  };

const handleSave = () => {
  const entryWithDate = {
    ...formData,
    submittedAt: new Date().toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true, // 👈 12-hour format with AM/PM
    }),
  };

  if (editIndex !== null) {
    const updated = [...data];
    updated[editIndex] = entryWithDate;
    setData(updated);
  } else {
    setData([...data, entryWithDate]);
  }

  setDialogOpen(false);
  setFormData(initialFormState());
  setEditIndex(null);
};




  const handleDelete = (index) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.borderFields}>
      <div className={styles.tabContent}>
        <div className={styles.addTables}>
          <p className={styles.titleaddbtn}>
            Celebration of Important Events / Days / Programs
            <button
              onClick={openAddDialog}
              style={{
                marginLeft: "20px",
                padding: "5px 10px",
                backgroundColor: addActive ? "orange" : "whitesmoke",
                color: "black",
                border: "2px solid orangered",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>

          {
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th rowSpan="2">Sl No</th>
                    <th rowSpan="2">Date</th>
                    <th rowSpan="2">Name of the Event</th>
                    <th rowSpan="2">Activities Carried Out</th>
                    <th rowSpan="2">Village & Taluk</th>
                    <th colSpan="4">No of Participants</th>
                    <th colSpan="2">Extn. Person</th>
                    <th rowSpan="3">Submitted Date</th>
                    <th rowSpan="2">Actions</th>
                  </tr>
                  <tr>
                    <th>Male SC/ST</th>
                    <th>Male Gen</th>
                    <th>Female SC/ST</th>
                    <th>Female Gen</th>
                    <th>M</th>
                    <th>F</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.date}</td>
                        <td>{item.eventName}</td>
                        <td>{item.activities}</td>
                        <td>{item.village}</td>
                        <td>{item.male_scst}</td>
                        <td>{item.male_gen}</td>
                        <td>{item.female_scst}</td>
                        <td>{item.female_gen}</td>
                        <td>{item.ext_m}</td>
                        <td>{item.ext_f}</td>
                        <td>{item.submittedAt || "-"}</td>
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
                        colSpan={13}
                        style={{ textAlign: "center", color: "#999" }}
                      >
                        No records yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          }

          {dialogOpen && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0, 0, 0, 0.3)", // overlay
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
                  width: "600px",
                  border: "1px solid #ccc",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  maxHeight: "93vh",
                  overflowY: "auto",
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

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "15px",
                    width: "100%",
                    justifyContent: "center",
                  }}
                >
                  {/* Normal text/date inputs */}
                  {[
                    { name: "date", label: "Date", type: "date" },
                    {
                      name: "eventName",
                      label: "Name of the Event",
                      type: "text",
                      placeholder:"Event Name"
                    },
                    {
                      name: "activities",
                      label: "Activities Carried Out",
                      type: "text",
                      placeholder:"Enter Activities"
                    },
                    {
                      name: "village",
                      label: "Village & Taluk",
                      type: "text",
                      placeholder:"Enter Village"
                    },
                  ].map((field) => (
                    <div
                      key={field.name}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "45%",
                        marginBottom: "12px",
                      }}
                    >
                      <label
                        style={{
                          fontWeight: "bold",
                          marginBottom: "5px",
                          textAlign: "left",
                          fontSize: "clamp(0.5rem, 2vw, 1rem)",
                        }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={formData[field.name]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [field.name]: e.target.value,
                          })
                        }
                         placeholder={field.placeholder || ""}
                        style={{
                          border: "1px solid #ce5d13",
                          borderRadius: "5px",
                          width: "100%",
                          fontSize: "clamp(0.5rem, 2vw, 1rem)",
                          backgroundColor: "whitesmoke",
                          padding: "8px",
                          boxSizing: "border-box",
                        }}
                      />
                      
                    </div>
                  ))}

                  {/* Numeric fields using NumberField */}
                  {[
                    { name: "male_scst", label: "Male SC/ST" },
                    { name: "male_gen", label: "Male Gen" },
                    { name: "female_scst", label: "Female SC/ST" },
                    { name: "female_gen", label: "Female Gen" },
                    { name: "ext_m", label: "Extn. Male" },
                    { name: "ext_f", label: "Extn. Female" },
                  ].map((field) => (
                    <div
                      key={field.name}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        marginBottom: "15px",
                        width: "40%",
                      }}
                    >
                      <label
                        style={{
                          fontWeight: "bold",
                          marginBottom: "5px",
                          textAlign: "start",
                          fontSize: "clamp(0.5rem, 10vw, 1rem)",
                        }}
                      >
                        {field.label}
                      </label>
                      <div className={styles.formItemNumber}>
                        <NumberField
                          value={formData[field.name]}
                          onChange={(val) =>
                            setFormData({ ...formData, [field.name]: val })
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>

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
                      display: "block",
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
                      display: "block",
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
  );
};

export default GeneralInfoFour;
