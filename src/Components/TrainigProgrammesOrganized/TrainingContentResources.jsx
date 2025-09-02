import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/styles/Training.module.css";
import NumberField from '../../Layouts/NumberField';
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import { FaPlus } from "react-icons/fa";

const TrainingContentResources = ({ formData = {}, setFormData }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [aidForm, setAidForm] = useState({ type: "", purpose: "", number: "" });
  const { control, register, watch } = useForm();

  // Open Add Dialog
  const openAddDialog = () => {
    setAidForm({ type: "", purpose: "", number: "" });
    setEditIndex(null);
    setDialogOpen(true);
  };

  // Open Edit Dialog
  const openEditDialog = (index) => {
    setAidForm(formData.aids?.[index] || { type: "", purpose: "", number: "" });
    setEditIndex(index);
    setDialogOpen(true);
  };

  // Save entry
  const handleSave = () => {
    const updated = [...(formData.aids || [])];
    if (editIndex !== null) {
      updated[editIndex] = aidForm;
    } else {
      updated.push(aidForm);
    }
    setFormData({ ...formData, aids: updated });
    setDialogOpen(false);
    setEditIndex(null);
    setAidForm({ type: "", purpose: "", number: "" });
  };

  // Delete entry
  const handleDelete = (index) => {
    const updated = formData.aids.filter((_, i) => i !== index);
    setFormData({ ...formData, aids: updated });
  };

  const AidDevelopedOptions = [
    { value: "Posters", label: "Posters" },
    { value: "Power Point Presentations", label: "Power Point Presentations" },
    { value: "Short Videos", label: "Short Videos" },
    { value: "CDs", label: "CDs" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },

  ];

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={styles.formGroup5}>
          <div className={styles.formItem5}>
            <label>Topics Covered in a class:</label>
            <textarea
              value={formData?.coveredTopics || ""}
              onChange={(e) =>
                setFormData({ ...formData, coveredTopics: e.target.value })
              }
              placeholder="Enter Name of Covered topics"
              style={{ width: "100%", minHeight: "60px" }}
            />
          </div>

          <div className={styles.formItem5Label}>
            <label >Teaching Aids Developed</label>

            <button className={styles.dialogbtn}
              onClick={openAddDialog}

            >
             <FaPlus className={styles.plusIcon}/>
              Add
               
            </button>
          </div>



          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Type of Aid Developed</th>
                  <th>Other</th>
                  <th>Purpose</th>
                  <th>Number</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {formData.aids && formData.aids.length > 0 ? (
                  formData.aids.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.aidDevelop}</td>
                      <td>
                        {item.aidDevelop === "Other"
                          ? `${item.otherAid || ""}`
                          : "NA"}
                      </td>
                      <td>{item.purpose}</td>
                      <td>{item.number}</td>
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
                ) : (<tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}>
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

          <div className={styles.formGroup1}>

            <div className={`${styles.formItem} ${styles.paddingDialog}`}>
              <label style={{ paddingLeft: '5em', fontSize: "20px" }}>{editIndex !== null ? "Edit Aid" : "Add Aid"}</label>
              <span style={{ height: '1px', width: '100%', backgroundColor: 'gray', marginBottom: '1em' }}></span>
              <label>
                Type of Aid Developed:

              </label>

              <Controller
                name="aidDevelop"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={AidDevelopedOptions}
                    value={AidDevelopedOptions.find(opt => opt.value === aidForm.aidDevelop) || null}
                    onChange={(opt) =>
                      setAidForm({ ...aidForm, aidDevelop: opt.value })
                    }
                    placeholder="-- Select --"
                    classNamePrefix="controllerSelect"
                    className={styles.controllerSelect}
                    isSearchable={true}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        borderColor: state.isFocused ? "transparent" : "black",
                        boxShadow: "none"
                      }),
                      option: (base) => ({
                        ...base,
                        backgroundColor: undefined,
                        color: undefined,
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "gray",
                      }),
                    }}
                  />
                )}
              />



              <OtherTextField
                watchValue={aidForm.aidDevelop}
                expectedValue="Other"
                register={register}
                name="otherAid"
                label="Other Type of Aid"
                value={aidForm?.otherAid || ""}
                onChange={(val) => setAidForm({ ...aidForm, otherAid: val })} />

              {/* </div> */}
              <label style={{marginTop: "1em"}}>
                Purpose: </label>
                <input
                  type="text"
                  value={aidForm.purpose}
                  onChange={(e) =>
                    setAidForm({ ...aidForm, purpose: e.target.value })
                  }
                  style={{ width: "100%", padding: "6px" }}
                />
              

              <div className={styles.formItemNumber} style={{ paddingLeft: '0' }}>
                <label style={{marginTop: "1em"}}>Number:</label>
                <NumberField
                  value={aidForm.number}
                  onChange={(val) => setAidForm({ ...aidForm, number: val })}
                />
              </div>
            </div>


          </div>

          <div className={styles.backContinueBtn}>
            <button className={styles.continueButton}
              onClick={() => {
                setDialogOpen(false);
                setEditIndex(null);
              }}
              style={{ marginRight: "10px" }}
            >
              Cancel
            </button>
            <button className={styles.continueButton} onClick={handleSave}>
              {editIndex !==null ? "Save" : "Add"}
              </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TrainingContentResources;
