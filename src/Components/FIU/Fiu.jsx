import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaArrowLeft } from "react-icons/fa";
import styles from "/src/Styles/Atic.module.css";
import styles1 from "/src/Styles/MainLayouts.module.css";
import styles2 from "/src/Styles/Training.module.css";
import NumberField from "/src/Layouts/NumberField";
import Header from "../../Layouts/Header";
import { useNavigate } from "react-router-dom";
import UploadPhoto from "../../Layouts/UploadPhoto";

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
                        <th>Photo Upload</th>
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
                            <td>
                              {item.fiuPhoto && item.fiuPhoto.length > 0 ? (
                                item.fiuPhoto.map((file, i) => {
                                  const filePath = typeof file === "string" ? file : URL.createObjectURL(file);
                                  const fileName = typeof file === "string"
                                    ? file.split("\\").pop().split("/").pop()
                                    : file.name;

                                  return (
                                    <span key={i}>
                                      <a href={filePath} target="_blank" rel="noopener noreferrer">
                                        {fileName}
                                      </a>
                                      {i !== item.fiuPhoto.length - 1 ? ", " : ""}
                                    </span>
                                  );
                                })
                              ) : (
                                ""
                              )}
                            </td>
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
                            style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}
                          >
                            No records yet
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Photo Upload outside dialog box 👇 */}
                {/* <div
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
                </div> */}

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
                      <div className={styles2.formGroup5}>

                        <div className={`${styles.formItem} `}>
                          <label style={{ paddingLeft: '5em', fontSize: "22px" }}>
                            {editIndex !== null ? "Edit Entry" : "Add Entry"}
                          </label>

                          {/* Dropdown for activity */}
                          <div className={styles.formItem}>
                            <label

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


                            <div className={styles.formItemNumber}>
                              
                                <label >
                                  Number
                                </label>
                                <NumberField
                                  value={formData.number}
                                  onChange={(val) =>
                                    setFormData({ ...formData, number: val })
                                  }
                                />
                              
                            </div>

                            <UploadPhoto
                              fieldKey="fiuPhoto"
                              label="Upload File:"
                              note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 2MB)"
                              accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                              maxSizeMB={2}
                              formData={formData}
                              setFormData={setFormData}
                              className={` ${styles.formItem}`}
                              style={{ paddingLeft: "0", marginTop: "1em" }}
                            />
                          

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
