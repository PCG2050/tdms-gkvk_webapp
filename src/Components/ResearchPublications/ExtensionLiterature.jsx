import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/styles/Training.module.css";
import NumberField from "/src/Layouts/NumberField";
import { FaPlus } from "react-icons/fa";

const ExtensionLiterature = ({ formData = {}, setFormData }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [extensionLiterature, setExtensionLiterature] = useState({
    extensionDate: "",
    extensionPubName: "",
    numberSoldOrDistributed: "",
    totalNumberOfFarmers: "",
  });

  // Open Add Dialog
  const openAddDialog = () => {
    setExtensionLiterature({
      extensionDate: "",
      extensionPubName: "",
      numberSoldOrDistributed: "",
      totalNumberOfFarmers: "",
    });
    setEditIndex(null);
    setDialogOpen(true);
  };

  // Open Edit Dialog
  const openEditDialog = (index) => {
    setExtensionLiterature(
      formData.extensions?.[index] || {
        extensionDate: "",
        extensionPubName: "",
        numberSoldOrDistributed: "",
        totalNumberOfFarmers: "",
      }
    );
    setEditIndex(index);
    setDialogOpen(true);
  };

  // Save entry
  const handleSave = () => {
    const updated = [...(formData.extensions || [])];
    if (editIndex !== null) {
      updated[editIndex] = extensionLiterature;
    } else {
      updated.push(extensionLiterature);
    }
    setFormData({ ...formData, extensions: updated });
    setDialogOpen(false);
    setEditIndex(null);
    setExtensionLiterature({
      extensionDate: "",
      extensionPubName: "",
      numberSoldOrDistributed: "",
      totalNumberOfFarmers: "",
    });
  };

  // Delete entry
  const handleDelete = (index) => {
    const updated = formData.extensions.filter((_, i) => i !== index);
    setFormData({ ...formData, extensions: updated });
  };

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={styles.formGroup5}>
          <div className={styles.formItem5Label}>
            <label style={{ fontSize: "24px" }}>
              Extension Literature any publication sold or distributed
            </label>
            <button className={styles.dialogbtn} onClick={openAddDialog}>
              <FaPlus className={styles.plusIcon} />
              Add
            </button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>SLNo</th>
                  <th>Date</th>
                  <th>Name of the Publication</th>
                  <th>Number sold / distributed</th>
                  <th>Total Number of farmers</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {formData.extensions && formData.extensions.length > 0 ? (
                  formData.extensions.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.extensionDate}</td>
                      <td>{item.extensionPubName}</td>
                      <td>{item.numberSoldOrDistributed}</td>
                      <td>{item.totalNumberOfFarmers}</td>
                      <td>
                        <FaEdit
                          onClick={() => openEditDialog(index)}
                          style={{
                            color: "#28a745",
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
                      style={{
                        textAlign: "center",
                        padding: "10px",
                        color: "rgb(81, 70, 180)",
                      }}
                    >
                      No data added yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Dialog Box */}
      {dialogOpen && (
        <div
          style={{
            position: "fixed",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "20px",
            zIndex: 1000,
            width: "500px",
            borderRadius: "8px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "10px",
              color: "rgb(30, 15, 165)",
            }}
          >
            {editIndex !== null ? "Edit Entry" : "Add Entry"}
          </h2>

          <div className={styles.formGroup1}>
            <div className={`${styles.formItem} ${styles.paddingDialog}`}>
              <label>Date:</label>
              <input
                type="date"
                value={extensionLiterature.extensionDate}
                onChange={(e) =>
                  setExtensionLiterature({
                    ...extensionLiterature,
                    extensionDate: e.target.value,
                  })
                }
                style={{ width: "100%", padding: "6px" }}
              />

              <label style={{ marginTop: "1em" }}>
                Name of the Publication:{" "}
              </label>
              <input
                type="text"
                value={extensionLiterature.extensionPubName}
                onChange={(e) =>
                  setExtensionLiterature({
                    ...extensionLiterature,
                    extensionPubName: e.target.value,
                  })
                }
                style={{ width: "100%", padding: "6px" }}
                placeholder="Enter Publication  Name"
              />

              <label style={{ marginTop: "1em" }}>
                Number sold / distributed:
              </label>
              <NumberField
                value={extensionLiterature.numberSoldOrDistributed || 0}
                onChange={(val) =>
                  setExtensionLiterature({
                    ...extensionLiterature,
                    numberSoldOrDistributed: val,
                  })
                }
              />

              <label style={{ marginTop: "1em" }}>
                Total Number of farmers:
              </label>
              <NumberField
                value={extensionLiterature.totalNumberOfFarmers || 0}
                onChange={(val) =>
                  setExtensionLiterature({
                    ...extensionLiterature,
                    totalNumberOfFarmers: val,
                  })
                }
              />
            </div>
          </div>

          <div className={styles.backContinueBtn}>
            <button
              className={styles.continueButton}
              onClick={() => {
                setDialogOpen(false);
                setEditIndex(null);
              }}
              style={{ marginRight: "10px" }}
            >
              Cancel
            </button>
            <button className={styles.continueButton} onClick={handleSave}>
              {editIndex !== null ? "Save" : "Add"}{" "}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ExtensionLiterature;
