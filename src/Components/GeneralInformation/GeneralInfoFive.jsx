import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/GeneralInfo.module.css";

const GeneralInfoFive = () => {
  const [text1, setText1] = useState("");
  const [image1, setImage1] = useState(null);
  const [text2, setText2] = useState("");
  const [image2, setImage2] = useState(null);

  const handleImageChange1 = (e) => {
    if (e.target.files && e.target.files[0]) setImage1(e.target.files[0]);
  };
  const handleImageChange2 = (e) => {
    if (e.target.files && e.target.files[0]) setImage2(e.target.files[0]);
  };

  const [data, setData] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    recommendation: "",
    actionTaken: "",
    date: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [addBtnActive, setAddBtnActive] = useState(false);

  const openAddDialog = () => {
    setFormData({ recommendation: "", actionTaken: "", date: "" });
    setEditIndex(null);
    setDialogOpen(true);
    setAddBtnActive(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditIndex(null);
    setAddBtnActive(false);
  };

  const openEditDialog = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
    setDialogOpen(true);
    setAddBtnActive(true);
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

  // Disable body scroll when dialog is open
  useEffect(() => {
    if (dialogOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [dialogOpen]);

  return (
    <div className={styles.borderFields}>
      <div className={styles.tabContent}>
        {/* Existing text+image blocks */}
        <div className={styles.textareaalign}>
          <label className={styles.label}>
            Significant achievements and upload photo
          </label>
          <textarea
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            placeholder="Enter text here"
            className={styles.textarea}
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange1}
            className={styles.fileInput}
          />
          {image1 && (
            <img
              src={URL.createObjectURL(image1)}
              alt="preview"
              className={styles.imagePreview}
              style={{ maxWidth: "200px", marginTop: "30px" }}
            />
          )}
        </div>

        <div className={styles.textareaalign}>
          <label className={styles.label}>Success Story and upload photo</label>
          <textarea
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            placeholder="Enter text here"
            className={styles.textarea}
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange2}
            className={styles.fileInput}
          />
          {image2 && (
            <img
              src={URL.createObjectURL(image2)}
              alt="preview"
              className={styles.imagePreview}
              style={{ maxWidth: "200px", marginTop: "10px" }}
            />
          )}
        </div>

        {/* Recommendations section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <p className={styles.titleaddbtn}>
            <span style={{ fontSize: "24px", fontWeight: "bold" }}>
              Recommendations & Actions
            </span>
            <button
              onClick={openAddDialog}
              className={`${styles.addbtn} ${
                addBtnActive ? styles.activeBtn : ""
              }`}
              style={{ marginLeft: "20px" }}
            >
              <FaPlus style={{ color: "#ce5d13" }}></FaPlus>
              Add
            </button>
          </p>

          {
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Recommendation</th>
                    <th>Action Taken</th>
                    <th>Date</th>
                     <th>Submitted Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.recommendation}</td>
                        <td>{item.actionTaken}</td>
                        <td>{item.date}</td>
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
                        colSpan="6"
                        style={{ textAlign: "center", color: " rgb(81, 70, 180)" }}
                      >
                        No records yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          }

          {/* Dialog Box with Backdrop */}
          {dialogOpen && (
            <>
              {/* Backdrop */}
              <div
                onClick={closeDialog}
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  backgroundColor: "rgba(0, 0, 0, 0.4)",
                  zIndex: 999,
                  cursor: "pointer",
                }}
              />

              {/* Dialog */}
              <div
                style={{
                  position: "fixed",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  backgroundColor: "white",
                  border: "1px solid #ccc",
                  padding: "20px",
                  zIndex: 1000,
                  width: "500px",
                  maxHeight: "80vh",
                  overflowY: "auto",
                  borderRadius: "10px",
                  boxShadow: "0 0 15px rgba(0,0,0,0.3)",
                  display:"flex",
                  flexDirection:"column",
                  justifyContent:"center",
                  alignItems:"center"
                }}
              >
                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: "bold",
                    marginBottom: "15px",
                    color:" rgb(30, 15, 165)"
                  }}
                >
                  {editIndex !== null ? "Edit Entry" : "Add Entry"}
                </h4>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    width:"300px"
                  }}
                >
                  <label style={{ fontWeight: "bold", color:"rgb(30, 15, 165)" }}>
                    Recommendation:
                    <textarea
                      value={formData.recommendation}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          recommendation: e.target.value,
                        })
                      }
                      rows={3}
                       placeholder="Enter recommendation here"
                       className={styles.textareaField} 
                      style={{
                        width: "90%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        border: "2px solid orange",
                         borderRadius:"5px"
                      }}
                    />
                  </label>

                  <label style={{ fontWeight: "bold", color:"rgb(30, 15, 165)" }}>
                    Action Taken:
                    <textarea
                      value={formData.actionTaken}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          actionTaken: e.target.value,
                        })
                      }
                      rows={3}
                       placeholder="Enter recommendation here"
                        className={styles.textareaField} 
                      style={{
                        width: "90%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        border: "2px solid orange",
                        borderRadius:"5px"
                      }}
                    />
                  </label>
                  <div className={styles.formItem}>
                    <label style={{ fontWeight: "bold", color:"rgb(30, 15, 165)" }}>Date: </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      style={{
                        border: "1px solid #ce5d13",
                        borderRadius: "5px",
                        width: "90%",
                        fontSize: "clamp(0.5rem, 10vw, 1rem)",
                        boxSizing: "border-box",
                        backgroundColor: "whitesmoke",
                        padding:
                          "clamp(0.1rem, 1vh, 1rem) clamp(0.5rem, 1vw,1.2rem)",
                      }}
                    />
                  </div>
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneralInfoFive;
