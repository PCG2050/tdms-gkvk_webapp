import React, { useState } from "react";
import styles from "/src/Styles/Training.module.css";
import NumberField from "../../Layouts/NumberField";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const ParticipantDemographics = () => {
  const { control } = useForm();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // List of saved entries
  const [data, setData] = useState([]);

  // Form state for single entry
  const [formData, setFormData] = useState(initialFormState());
  const TypeOptions = [
    { value: "Participant", label: "Participant" },
    { value: "Dealer", label: "Dealer" },
    { value: "Demo", label: "Demo" },

  ];
  function initialFormState() {
    return {
      participant: "",
      male_scst: 0,
      male_gen: 0,
      female_scst: 0,
      female_gen: 0,
    };
  }

  // Open Add Dialog
  const openAddDialog = () => {
    setFormData(initialFormState());
    setEditIndex(null);
    setDialogOpen(true);
  };

  // Open Edit Dialog
  const openEditDialog = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
    setDialogOpen(true);
  };

  // Save entry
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
        hour12: true,
      }),
    };

    if (editIndex !== null) {
      // Update existing
      const updated = [...data];
      updated[editIndex] = entryWithDate;
      setData(updated);
    } else {
      // Add new
      setData([...data, entryWithDate]);
    }

    setDialogOpen(false);
    setFormData(initialFormState());
    setEditIndex(null);
  };

  // Delete entry
  const handleDelete = (index) => {
    const updated = data.filter((_, i) => i !== index);
    setData(updated);
  };

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={styles.formItem}>
          {" "}
          <label>Type:</label>{" "}
          <Controller
            name="typemode"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={TypeOptions}
                value={
                  TypeOptions.find((opt) => opt.value === formData.typemode) ||
                  null
                }
                onChange={(opt) =>
                  setFormData({ ...formData, typemode: opt.value })
                }
                placeholder="-- Select --"
                classNamePrefix="controllerSelect2"
                className={styles.controllerSelect2}
                isSearchable={true}
                styles={{
                  control: (base, state) => ({
                    ...base,
                    borderColor: state.isFocused ? "transparent" : "black",
                    boxShadow: "none",
                  }),
                  option: (base) => ({
                    ...base,
                    backgroundColor: undefined,
                    color: undefined,
                  }),
                  placeholder: (base) => ({ ...base, color: "gray" }),
                }}
              />
            )}
          />{" "}
        </div>
        <div className={styles.formItem}>
          <div className={styles.formGroup5}>
            <div className={styles.formItem5Label}>
              <span></span>
              <button className={styles.dialogbtn} onClick={openAddDialog}>
                <FaPlus className={styles.plusIcon} /> Add
              </button>
            </div>

            {/* Table */}
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th rowSpan="3">Sl No</th>
                    <th rowSpan="3">Participant</th>
                    <th colSpan="4">Staying In Hostel</th>

                    <th rowSpan="3">Total</th>
                    <th rowSpan="3">Actions</th>
                  </tr>

                  <tr>

                    <th colSpan="2">Male</th>
                      
                    <th colSpan="2">Female</th>
                
                  </tr>
                  <tr>
                    <th>SC/ST</th>
                    <th>Gen</th>
                    <th>SC/ST</th>
                    <th>Gen</th>
                  </tr>
                  
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((item, index) => {
                      const total =
                        Number(item.male_scst || 0) +
                        Number(item.male_gen || 0) +
                        Number(item.female_scst || 0) +
                        Number(item.female_gen || 0);

                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{item.participant}</td>
                          <td>{item.male_scst}</td>
                          <td>{item.male_gen}</td>
                          <td>{item.female_scst}</td>
                          <td>{item.female_gen}</td>
                          <td>{total}</td>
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
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="8"
                        style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}
                      >
                        No Record
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Dialog Box */}
            {dialogOpen && (
              <div className={styles.dialogOverlay}>
                <div className={styles.dialogBox}>
                  <div className={styles.formGroup1}>
                    <div className={`${styles.formItem} ${styles.paddingDialog}`}>
                      <label style={{ fontSize: "20px" }}>
                        {editIndex !== null ? "Edit Entry" : "Add Entry"}
                      </label>
                      <hr />

                      {/* Participant Dropdown */}
                      <label>Participant/Dealer/Demo</label>
                      <Controller
                        name="participant"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={[
                              { value: "Farmer", label: "Farmer" },
                              { value: "Dealer", label: "Dealer" },
                              { value: "Student", label: "Student" },
                              { value: "Trainer", label: "Trainer" },

                            ]}
                            value={
                              [
                                { value: "Farmer", label: "Farmer" },
                                { value: "Dealer", label: "Dealer" },
                                { value: "Student", label: "Student" },
                                { value: "Trainer", label: "Trainer" },

                              ].find(
                                (opt) => opt.value === formData.participant
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, participant: opt.value })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                          />
                        )}
                      />

                      {/* Input Fields */}
                      <div className= {styles.pdLabel}>
                      <label>Staying In Hostel: </label>
                      </div>
                      <div className={styles.participantInputs}>
                        
                        {[
                           
                          { name: "male_scst", label: "Male SC/ST" },
                          { name: "male_gen", label: "Male Gen" },
                          { name: "female_scst", label: "Female SC/ST" },
                          { name: "female_gen", label: "Female Gen" },
                        ].map((field) => (
                          <div key={field.name} className={styles.formItemNumber}>
                            <label>{field.label}</label>
                            <NumberField
                              value={formData[field.name]}
                              onChange={(val) =>
                                setFormData({ ...formData, [field.name]: val })
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dialog Actions */}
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
                    <button
                      className={styles.continueButton}
                      onClick={handleSave}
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
    </>
  );
};

export default ParticipantDemographics;
