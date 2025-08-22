import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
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
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = formData;
      setData(updated);
    } else {
      setData([...data, formData]);
    }
    closeDialog();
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
    <div className={styles.container}>
      <div className={styles.subContainer}>
        {/* Existing text+image blocks */}
        <div>
          <textarea
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            placeholder="Enter text here"
            className={styles.textarea}
            style={{ width: "100%", minHeight: "80px", marginBottom: "10px" }}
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
              style={{ maxWidth: "200px", marginTop: "10px" }}
            />
          )}
        </div>

        <div style={{ marginTop: "20px" }}>
          <textarea
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            placeholder="Enter text here"
            className={styles.textarea}
            style={{ width: "100%", minHeight: "80px", marginBottom: "10px" }}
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
        <div style={{ marginTop: "40px" }}>
          <h3>
            Recommendations & Actions
            <button
              onClick={openAddDialog}
              className={`${styles.addbtn} ${
                addBtnActive ? styles.activeBtn : ""
              }`}
              style={{ marginLeft: "20px" }}
            >
              Add
            </button>
          </h3>

          {data.length > 0 && (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Recommendation</th>
                    <th>Action Taken</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.recommendation}</td>
                      <td>{item.actionTaken}</td>
                      <td>{item.date}</td>
                      <td>
                        <FaEdit
                          onClick={() => openEditDialog(index)}
                          style={{
                            color: "blue",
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
                  ))}
                </tbody>
              </table>
            </div>
          )}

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
                }}
              >
                <h4>{editIndex !== null ? "Edit Entry" : "Add Entry"}</h4>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                  }}
                >
                  <label>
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
                      style={{ width: "100%" }}
                    />
                  </label>

                  <label>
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
                      style={{ width: "100%" }}
                    />
                  </label>

                  <label>
                    Date:
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      style={{ width: "100%", padding: "6px" }}
                    />
                  </label>
                </div>

                <div style={{ textAlign: "right", marginTop: "20px" }}>
                  <button
                    onClick={closeDialog}
                    style={{ marginRight: "10px", cursor: "pointer" }}
                  >
                    Cancel
                  </button>
                  <button onClick={handleSave} style={{ cursor: "pointer" }}>
                    Save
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
