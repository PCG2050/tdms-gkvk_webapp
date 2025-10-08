import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import NumberField from "/src/Layouts/NumberField";

const ProgramDetails = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);

  function initialFormState() {
    return {
      typeOfCourse: "",
      customCourse: "",
      title: "",
      admittedMale: 0,
      admittedFemale: 0,
      attendedMale: 0,
      attendedFemale: 0,
      passedMale: 0,
      passedFemale: 0,
      submittedDate: "", // ✅ Added
    };
  }

  const typeOptions = [
    "CCINM",
    "Diploma courses",
    "Certificate Courses",
    "Summer Special courses",
    "PGDMA",
    "Orientation Programmes",
    "Collaborative Programs",
    "Short term course",
    "Others",
  ];

  // ✅ Helper to format date in 12hr format
  const formatDateTime = () => {
    return new Date().toLocaleString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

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
    const entry = { ...formData };

    // If not "Others", clear customCourse
    if (entry.typeOfCourse !== "Others") {
      entry.customCourse = "";
    }

    if (editIndex !== null) {
      // Update existing row, keep old submittedDate
      const updated = [...data];
      updated[editIndex] = {
        ...entry,
        submittedDate: data[editIndex].submittedDate,
      };
      setData(updated);
    } else {
      // New row → add submittedDate
      entry.submittedDate = formatDateTime();
      setData([...data, entry]);
    }

    // Reset dialog & form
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
              Course Details
              <button onClick={openAddDialog} className={styles.dialogbtn}>
                <FaPlus style={{ color: "orangered" }} /> Add
              </button>
            </p>

            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th rowSpan={2}>Sl No</th>
                    <th rowSpan={2}>Type of Course</th>
                    <th rowSpan={2}>Title</th>
                    <th colSpan={2}>No. of Candidates Admitted</th>
                    <th colSpan={2}>No. of Candidates Attended Exam</th>
                    <th colSpan={2}>No. of Candidates Passed</th>
                    <th rowSpan={2}>Submitted Date</th> {/* ✅ New column */}
                    <th rowSpan={2}>Actions</th>
                  </tr>
                  <tr>
                    <th>Male</th>
                    <th>Female</th>
                    <th>Male</th>
                    <th>Female</th>
                    <th>Male</th>
                    <th>Female</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>
                          {item.typeOfCourse === "Others"
                            ? item.customCourse
                            : item.typeOfCourse}
                        </td>
                        <td>{item.title}</td>
                        <td>{item.admittedMale}</td>
                        <td>{item.admittedFemale}</td>
                        <td>{item.attendedMale}</td>
                        <td>{item.attendedFemale}</td>
                        <td>{item.passedMale}</td>
                        <td>{item.passedFemale}</td>
                        <td>{item.submittedDate}</td> {/* ✅ Show date */}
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
                        colSpan={11}
                        style={{ textAlign: "center", color: "#999" }}
                      >
                        No records yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* ✅ Dialog remains unchanged (form fields same as your version) */}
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
                      color: "rgb(30, 15, 165)"
                    }}
                  >
                    {editIndex !== null ? "Edit Entry" : "Add Entry"}
                  </h4>

                  {/* ✅ Your form fields stay as-is */}
                  {/* Type of Course Dropdown */}
                  <div style={{ width: "100%", marginBottom: "15px" }}>
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        display: "block",
                        color: "rgb(30, 15, 165)"
                      }}
                    >
                      Type of Course
                    </label>
                    <select
                      value={formData.typeOfCourse}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          typeOfCourse: e.target.value,
                        })
                      }
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "100%",
                        padding: "8px",
                        backgroundColor: "whitesmoke",
                      }}
                    >
                      <option value="">-- Select Type --</option>
                      {typeOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Custom Course (Others) */}
                  {formData.typeOfCourse === "Others" && (
                    <div style={{ width: "100%", marginBottom: "15px" }}>
                      <label
                        style={{
                          fontWeight: "bold",
                          marginBottom: "5px",
                          display: "block",
                          color: "rgb(30, 15, 165)"
                        }}
                      >
                        Enter Course Name
                      </label>
                      <input
                        type="text"
                        value={formData.customCourse}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customCourse: e.target.value,
                          })
                        }
                              className={`${styles.inputField}`}
                        placeholder="Enter other Course Name"
                        style={{
                          border: "1px solid #ce5d13",
                          borderRadius: "5px",
                          width: "60%",
                          padding: "8px",
                          backgroundColor: "whitesmoke",
                        }}
                      />
                    </div>
                  )}

                  {/* Title */}
                  <div style={{ width: "100%", marginBottom: "15px" }}>
                    <label
                      style={{
                        fontWeight: "bold",
                        marginBottom: "5px",
                        display: "block",
                        color: "rgb(30, 15, 165)"
                      }}
                    >
                      Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Enter title"
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "60%",
                        padding: "8px",
                        backgroundColor: "whitesmoke",
                      }}
                    />
                  </div>

                  {/* Number Fields */}
                  {[
                    {
                      male: "admittedMale",
                      female: "admittedFemale",
                      label: "No. of Candidates Admitted",
                    },
                    {
                      male: "attendedMale",
                      female: "attendedFemale",
                      label: "No. of Candidates Attended Exam",
                    },
                    {
                      male: "passedMale",
                      female: "passedFemale",
                      label: "No. of Candidates Passed",
                    },
                  ].map((field, idx) => (
                    <div
                      key={idx}
                      style={{ width: "100%", marginBottom: "15px" }}
                    >
                      <label
                        style={{
                          fontWeight: "bold",
                          marginBottom: "5px",
                          display: "block",
                          color: "rgb(30, 15, 165)"
                        }}
                      >
                        {field.label}
                      </label>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <div>
                          <span style={{color: "rgb(30, 15, 165)"}}>Male</span>
                          <div className={styles.formItemNumber}>
                            <div className={styles.formItem}>
                              <NumberField
                                value={formData[field.male]}
                                onChange={(val) =>
                                  setFormData({
                                    ...formData,
                                    [field.male]: val,
                                  })
                                }
                              />
                            </div>
                          </div>
                        </div>
                        <div>
                          <span style={{color: "rgb(30, 15, 165)"}}>Female</span>
                          <div className={styles.formItemNumber}>
                            <div className={styles.formItem}>
                              <NumberField
                                value={formData[field.female]}
                                onChange={(val) =>
                                  setFormData({
                                    ...formData,
                                    [field.female]: val,
                                  })
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Buttons */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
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
                        padding: "5px 15px",
                        border: "2px solid #d98400",
                        color: "white",
                        backgroundColor: "orange",
                        borderRadius: "20px",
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

export default ProgramDetails;
