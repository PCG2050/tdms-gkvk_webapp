import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaArrowLeft } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import styles1 from "/src/Styles/MainLayouts.module.css";
import NumberField from "/src/Layouts/NumberField";
import Header from "../../Layouts/Header";
import { useNavigate } from "react-router-dom";


const VisitorDetails = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);
  const navigate = useNavigate();

  function initialFormState() {
    return {
      institute: "",
      startDate: "",
      endDate: "",
      farmers: 0,
      students: 0,
      public: 0,
    };
  }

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
    const submittedAt = new Date().toLocaleString("en-IN", { hour12: true });

    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = { ...formData, submittedAt };
      setData(updated);
    } else {
      setData([...data, { ...formData, submittedAt }]);
    }

    setDialogOpen(false);
    setFormData(initialFormState());
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Header />
      <button onClick={() => navigate("/asmMain")} className={styles1.landingBack}>
        <FaArrowLeft /> Back
      </button>
      <div className={styles.fiuContainer} >
        <div className={styles.container}>
          <div className={styles.borderFields}>
            <div className={styles.tabContent}>
              <div className={styles.addTables}>
                <p className={styles.titleaddbtn}>
                  Visitor Details
                  <button onClick={openAddDialog} className={styles.dialogbtn}>
                    <FaPlus style={{ color: "orangered" }} /> Add
                  </button>
                </p>

                {/* TABLE */}
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th rowSpan="2">Sl No</th>
                        <th rowSpan="2">Name of Institute</th>
                        <th rowSpan="2">Start Date</th>
                        <th rowSpan="2">End Date</th>
                        <th colSpan="3">No. of Visitors</th>
                        <th rowSpan="2">Submitted Date</th>
                        <th rowSpan="2">Actions</th>
                      </tr>
                      <tr>
                        <th>Farmers</th>
                        <th>Students</th>
                        <th>Public</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.length > 0 ? (
                        data.map((item, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.institute}</td>
                            <td>{item.startDate}</td>
                            <td>{item.endDate}</td>
                            <td>{item.farmers}</td>
                            <td>{item.students}</td>
                            <td>{item.public}</td>
                            <td>{item.submittedAt}</td>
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
                            colSpan={9}
                            style={{ textAlign: "center", color: "#999" }}
                          >
                            No records yet
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* DIALOG */}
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
                        }}
                      >
                        {editIndex !== null ? "Edit Entry" : "Add Entry"}
                      </h4>

                      {/* Text fields with placeholders */}
                      {[
                        {
                          name: "institute",
                          label: "Name of Institute",
                          type: "text",
                          placeholder: "Enter institute name",
                        },
                        {
                          name: "startDate",
                          label: "Start Date",
                          type: "date",
                          placeholder: "Select start date",
                        },
                        {
                          name: "endDate",
                          label: "End Date",
                          type: "date",
                          placeholder: "Select end date",
                        },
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
                            style={{ fontWeight: "bold", marginBottom: "5px", color: "rgb(30, 15, 165)" }}
                          >
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            value={formData[field.name]}
                            placeholder={field.placeholder}
                            className={`${styles.inputField}`}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                [field.name]: e.target.value,
                              })
                            }
                            style={{
                              border: "1px solid #ce5d13",
                              borderRadius: "5px",
                              padding: "8px",
                              backgroundColor: "whitesmoke",
                            }}
                          />
                        </div>
                      ))}

                      {/* Visitor counters */}
                      {[
                        { name: "farmers", label: "No. of Farmers" },
                        { name: "students", label: "No. of Students" },
                        { name: "public", label: "No. of Public" },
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
                            style={{ fontWeight: "bold", marginBottom: "5px", color: "rgb(30, 15, 165)" }}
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
      </div>
    </>
  );
};

export default VisitorDetails;
