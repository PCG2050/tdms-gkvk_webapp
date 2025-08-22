import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/Styles/GeneralInfo.module.css";

import Header from "/src/Layouts/Header";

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
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = formData;
      setData(updated);
    } else {
      setData([...data, formData]);
    }

    setDialogOpen(false);
    setFormData(initialFormState());
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <Header />
      <div className={styles.container}>
        <div className={styles.subContainer}>
          <div className={styles.addTables}>
            <h3>
              Celebration of Important Events / Days / Programs
              <button
                onClick={openAddDialog}
                style={{
                  marginLeft: "20px",
                  padding: "5px 10px",
                  backgroundColor: addActive ? "orange" : "whitesmoke",
                  color: "black",
                  border: "2px solid black",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
            </h3>

            {data.length > 0 && (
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
                    {data.map((item, index) => (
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
                  width: "600px",
                  maxHeight: "80vh",
                  overflowY: "auto",
                  borderRadius: "8px",
                }}
              >
                <h4>{editIndex !== null ? "Edit Entry" : "Add Entry"}</h4>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "15px",
                  }}
                >
                  {[
                    { name: "date", label: "Date", type: "date" },
                    {
                      name: "eventName",
                      label: "Name of the Event",
                      type: "text",
                    },
                    {
                      name: "activities",
                      label: "Activities Carried Out",
                      type: "text",
                    },
                    { name: "village", label: "Village & Taluk", type: "text" },
                    { name: "male_scst", label: "Male SC/ST", type: "number" },
                    { name: "male_gen", label: "Male Gen", type: "number" },
                    {
                      name: "female_scst",
                      label: "Female SC/ST",
                      type: "number",
                    },
                    { name: "female_gen", label: "Female Gen", type: "number" },
                    { name: "ext_m", label: "Extn. Male", type: "number" },
                    { name: "ext_f", label: "Extn. Female", type: "number" },
                  ].map((field) => (
                    <div
                      key={field.name}
                      style={{ flex: "1 1 48%", minWidth: "150px" }}
                    >
                      <label style={{ display: "block", marginBottom: "5px" }}>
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
                        style={{ width: "100%", padding: "6px" }}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ textAlign: "right", marginTop: "20px" }}>
                  <button
                    onClick={() => {
                      setDialogOpen(false);
                      setEditIndex(null);
                    }}
                    style={{ marginRight: "10px" }}
                  >
                    Cancel
                  </button>
                  <button onClick={handleSave}>Save</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralInfoFour;
