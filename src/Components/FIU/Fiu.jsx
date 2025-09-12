import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaArrowLeft } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import styles1 from "/src/Styles/MainLayouts.module.css";
import NumberField from "/src/Layouts/NumberField";
import Header from "../../Layouts/Header";
import { useNavigate } from "react-router-dom";

const Fiu = () => {
  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState());
  const [editIndex, setEditIndex] = useState(null);
  const [photo, setPhoto] = useState(null); // 

  const navigate = useNavigate();

  const formatDateTime = () => {
    const now = new Date();
    return now.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,   // ✅ ensures 12-hour format with AM/PM
    });
  };


  function initialFormState() {
    return {
      activity: "",
      number: 0,
    };
  }

  const activityOptions = [
    "Press Visit",
    "Press Release",
    "Press Meet",
    "Press Coverage",
    "Popular/Success Stories Published",
    "Special Articles Published in News Papers",
    "Co-Ordination to TV & Radio Programmes for Telecast / Broadcast",
    "Co-Ordination to Media Persons for Special Articles",
    "Any Other",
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

  const handleSave = () => {
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = {
        ...formData,
        submittedDate: data[editIndex].submittedDate, // keep old date
      };
      setData(updated);
    } else {
      const newEntry = {
        ...formData,
        submittedDate: formatDateTime(), // add new date
      };
      setData([...data, newEntry]);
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
      <button onClick={() => navigate("/fiuMain")} className={styles1.landingBack}>
        <FaArrowLeft /> Back
      </button>
      <div className={styles.fiuContainer} >
        <div className={styles.container}>
          <div className={styles.borderFields}>
            <div className={styles.tabContent}>
              <div className={styles.addTables}>
                <p className={styles.titleaddbtn}>
                  FIU Activities
                  <button
                    onClick={openAddDialog}
                    className={styles.dialogbtn}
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
                        <th>Activity</th>
                        <th>Number</th>
                        <th>Submitted Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.length > 0 ? (
                        data.map((item, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.activity}</td>
                            <td>{item.number}</td>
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

                {/* Photo Upload outside dialog box 👇 */}
                <div
                  style={{
                    marginTop: "20px",
                    display: "flex",
                    flexDirection: "column",
                    width: "300px",
                  }}
                >
                  <label
                    style={{
                      fontWeight: "bold",
                      marginBottom: "5px",
                      fontSize: "clamp(0.5rem, 2vw, 1rem)",
                      color: "rgb(30, 15, 165)"
                    }}
                  >
                    Photo Upload
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                </div>

                {/* Dialog Box (no photo upload inside now) */}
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

                      {/* Dropdown for activity */}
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
                          }}
                        >
                          Activity
                        </label>
                        <select
                          value={formData.activity}
                          onChange={(e) =>
                            setFormData({ ...formData, activity: e.target.value })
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
                          <option value="">-- Select Activity --</option>
                          {activityOptions.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Number input */}
                      <div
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
                          }}
                        >
                          Number
                        </label>
                        <div className={styles.formItemNumber}>
                          <div className={styles.formItem}>
                            <NumberField
                              value={formData.number}
                              onChange={(val) =>
                                setFormData({ ...formData, number: val })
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
      </div>
    </>
  );
};

export default Fiu;
