import React, { useState } from "react";
import styles from "/src/Styles/Training.module.css";
import NumberField from "../../Layouts/NumberField";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import OtherTextField from "../../Layouts/OtherTextField";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";

const ParticipantDemographics = () => {
  const { control, register, } = useForm();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const { institute } = useContext(LoginUserContext);

  // List of saved entries
  const [data, setData] = useState([]);


  // Form state for single entry
  const [formData, setFormData] = useState(initialFormState());

  function initialFormState() {
    return {
      participant: "",
      male_sc: 0,
      maleHostelSc: 0,
      male_st: 0,
      maleHostelSt: 0,
      male_gen: 0,
      maleHostelGen: 0,
      male_obc: 0,
      maleHostelObc: 0,
      female_sc: 0,
      femaleHostelSc: 0,
      female_st: 0,
      femaleHostelSt: 0,
      female_gen: 0,
      femaleHostelGen: 0,
      female_obc: 0,
      femaleHostelObc: 0,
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

  const selectedInstitute = localStorage.getItem("selectedInstitute");
  const isStayedInHostel = (institute.includes("Development Extension Unit (DEU)") ||
    institute.includes("Institute of Baking Technology and Value Addition(IBT & VA)"));



  const participantOrDealerOptions = [
    { value: "Candidate / Student", label: "Candidate / Student" },
    { value: "Dealer", label: "Dealer" },
    { value: "Entrepreneurs", label: "Entrepreneurs" },
    { value: "Extension Personnel", label: "Extension Personnel" },
    { value: "Farmer", label: "Farmer" },
    { value: "Line Departments / Extension Functionaries", label: "Line Departments / Extension Functionaries" },
    { value: "Other", label: "Others" },
    { value: "Rural Youths", label: "Rural Youths" },
    { value: "Scientist", label: "Scientist" },
    { value: "Women", label: "Women" },

  ];

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        {/* <div className={styles.formItem}>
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
        </div> */}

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
                  <th rowSpan="2">Sl No</th>
                  <th rowSpan="2">Participant</th>

                  <th colSpan={isStayedInHostel ? "4" : "8"}>Male</th>

                  <th colSpan={isStayedInHostel ? "4" : "8"}>Female</th>
                  <th rowSpan="2">Total</th>
                  <th rowSpan="2">Actions</th>
                </tr>


                <tr>
                  <th >SC</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th>ST</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th >Gen</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th>OBC</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}

                  <th>SC</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th>ST</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th >Gen</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                  <th>OBC</th>
                  {!isStayedInHostel && <th style={{ maxWidth: "3em" }}>Stayed In Hostel</th>}
                </tr>

              </thead>
              <tbody>
                {data.length > 0 ? (
                  data.map((item, index) => {
                    const total =
                      Number(item.male_sc || 0) +
                      Number(item.male_st || 0) +
                      Number(item.male_gen || 0) +
                      Number(item.male_obc || 0) +
                      Number(item.female_sc || 0) +
                      Number(item.female_st || 0) +
                      Number(item.female_gen || 0) +
                      Number(item.female_obc || 0);

                    return (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.participant}</td>
                        <td>{item.male_sc}</td>
                        {!isStayedInHostel && <td>{item.maleHostel_sc}</td>}
                        <td>{item.male_st}</td>
                        {!isStayedInHostel && <td>{item.maleHostel_st}</td>}
                        <td>{item.male_gen}</td>
                        {!isStayedInHostel && <td>{item.maleHostel_gen}</td>}
                        <td>{item.male_obc}</td>
                        {!isStayedInHostel && <td>{item.maleHostel_obc}</td>}

                        <td>{item.female_sc}</td>
                        {!isStayedInHostel && <td>{item.femaleHostel_sc}</td>}
                        <td>{item.female_st}</td>
                        {!isStayedInHostel && <td>{item.femaleHostel_st}</td>}
                        <td>{item.female_gen}</td>
                        {!isStayedInHostel && <td>{item.femaleHostel_gen}</td>}
                        <td>{item.female_obc}</td>
                        {!isStayedInHostel && <td>{item.femaleHostel_obc}</td>}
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
                      colSpan="20"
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
                <div className={styles.formGroup5}>
                  <div className={`${styles.formItem} ${styles.paddingDialog}`}>
                    <label style={{ fontSize: "22px", textAlign: "center" }}>
                      {editIndex !== null ? "Edit Entry" : "Add Entry"}
                    </label>
                    <hr />

                    {/* Participant Dropdown */}
                    <label>Participant/Dealer</label>
                    <Controller
                      name="participantOrDealer"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={participantOrDealerOptions}
                          value={
                            participantOrDealerOptions.find(
                              (opt) => opt.value === formData.participantOrDealer
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, participantOrDealer: opt.value })
                          }
                          placeholder="-- Select --"
                          classNamePrefix="controllerSelect"
                          className={styles.controllerSelect}
                        />
                      )}
                    />


                    <OtherTextField
                      watchValue={formData.participantOrDealer}
                      expectedValue="Other"
                      register={register}
                      name="otherTypeOfParticipant"
                      label="Others"
                      value={formData?.otherTypeOfParticipant || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, otherTypeOfParticipant: val })
                      }
                      className={styles.formItem}
                      style={{ paddingLeft: "0" }}

                    />

                    <div className={styles.pdLabel}>
                      <label>Male: </label>
                    </div>
                    <div className={styles.formGroup5}>

                      <div className={`${styles.borderFields} ${styles.tabContent}`} >
                        <div className={styles.participantInputs}>

                          {[

                            { name: "male_sc", label: "SC" },
                            !isStayedInHostel && { name: "maleHostel_sc", label: "Stayed In Hostel" },
                            { name: "male_st", label: "ST" },
                            !isStayedInHostel && { name: "maleHostel_st", label: "Stayed In Hostel" },
                            { name: "male_gen", label: "Gen" },
                            !isStayedInHostel && { name: "maleHostel_gen", label: "Stayed In Hostel" },
                            { name: "male_obc", label: "OBC" },
                            !isStayedInHostel && { name: "maleHostel_obc", label: "Stayed In Hostel" },

                          ].filter(Boolean).map((field) => (
                            <div key={field.name} className={styles.formItemNumber}>
                              <label>{field.label}</label>
                              <NumberField
                                value={formData[field.name]}
                                min={0}
                                max={
                                  field.name.includes("Hostel")
                                    ? formData[field.name.replace("Hostel", "")] || 0
                                    : undefined
                                }
                                onChange={(val) => {
                                  setFormData({ ...formData, [field.name]: val });

                                }
                                }
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={styles.pdLabel}>
                      <label>Female: </label>
                    </div>
                    <div className={styles.formGroup5}>

                      <div className={`${styles.borderFields} ${styles.tabContent}`} >
                        <div className={styles.participantInputs}>

                          {[


                            { name: "female_sc", label: "SC" },
                            !isStayedInHostel && { name: "femaleHostel_sc", label: "Stayed In Hostel" },
                            { name: "female_st", label: "ST" },
                            !isStayedInHostel && { name: "femaleHostel_st", label: "Stayed In Hostel" },
                            { name: "female_gen", label: "Gen" },
                            !isStayedInHostel && { name: "femaleHostel_gen", label: "Stayed In Hostel" },
                            { name: "female_obc", label: "OBC" },
                            !isStayedInHostel && { name: "femaleHostel_obc", label: "Stayed In Hostel" },
                          ].filter(Boolean).map((field) => (

                            <div key={field.name} className={styles.formItemNumber}>

                              <label>{field.label}</label>

                              <NumberField
                                value={formData[field.name]}
                                min={0}
                                max={
                                  field.name.includes("Hostel")
                                    ? formData[field.name.replace("Hostel", "")] || 0
                                    : undefined
                                }
                                onChange={(val) => {
                                  setFormData({ ...formData, [field.name]: val });
                                  console.log(field.name, val, "max:", formData[field.name.replace("Hostel_", "")]);
                                }
                                }
                              />
                            </div>


                          ))}
                        </div>
                      </div>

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

    </>
  );
};

export default ParticipantDemographics;
