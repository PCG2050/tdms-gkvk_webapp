import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/styles/Training.module.css";
import NumberField from '../../Layouts/NumberField';
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import { FaPlus } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import UploadPhoto from "../../Layouts/UploadPhoto";

const TrainingContentResources = ({ formData = {}, setFormData }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [aidForm, setAidForm] = useState(
    {
      type: "", purpose: "", number: "",
      Date: "", topicTitle: ""
    });
  const { control, register, watch } = useForm();

  // const [fileData, setFileData] = useState({
  //   programProposalPhoto: [],
  //   universitySanctionPhoto: [],

  // });

  const checkResourcePerson = watch("resourcePerson", true);

  const openAddTopicDialog = () => {
    setAidForm({ date: "", topicTitle: "" });
    setEditIndex(null);
    setDialogType("topic");
    setDialogOpen(true);
  }

  // Open Add Dialog
  const openAddAidDialog = () => {
    setAidForm({ type: "", purpose: "", number: "" });
    setEditIndex(null);
    setDialogType("aid");
    setDialogOpen(true);
  };

  // Open Edit Dialog
  const openEditDialog = (index, type) => {

    if (type === "topic") {
      setAidForm(formData.topics?.[index] || { date: "", topicTitle: "" });
      setDialogType("topic");

    } else {
      setAidForm(formData.aids?.[index] || { type: "", purpose: "", number: "" });
      setDialogType("aid");
    }

    setEditIndex(index);
    setDialogOpen(true);
  };

  // Save entry
  const handleSave = () => {
    if (dialogType === "topic") {
      const updated = [...(formData.topics || [])];
      if (editIndex !== null) {
        updated[editIndex] = aidForm;
      } else {
        updated.push(aidForm);
      }
      setFormData({ ...formData, topics: updated });

    } else if (dialogType === "aid") {
      const updated = [...(formData.aids || [])];
      if (editIndex !== null) {
        updated[editIndex] = aidForm;
      } else {
        updated.push(aidForm);
      }
      setFormData({ ...formData, aids: updated });

    }

    setDialogOpen(false);
    setEditIndex(null);
    setAidForm({});
  };

  // Delete entry
  const handleDelete = (index, type) => {
    if (type === "topic") {
      const updated = formData.topics.filter((_, i) => i !== index);
      setFormData({ ...formData, topics: updated });
    } else {
      const updated = formData.aids.filter((_, i) => i !== index);
      setFormData({ ...formData, aids: updated });
    }
  };

  const AidDevelopedOptions = [
    { value: "Posters", label: "Posters" },
    { value: "Power Point Presentations", label: "Power Point Presentations" },
    { value: "Short Videos", label: "Short Videos" },
    { value: "CDs", label: "CDs" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },

  ];

  const ResourceTypeOptions = [
    { value: "Internal", label: "Internal" },
    { value: "External", label: "External" },
  ];

  const ResponsibilityOptions = [
     { value: "Organizer", label: "Organizer" },
     { value: "Committee Member", label: "Committee Member" },
     { value: "Associate Leader", label: "Associate Leader" },
     { value: "Resource Person", label: "Resource Person" },
     { value: "Chairman", label: "Chairman" },
     { value: "Co-Chairman", label: "Co-Chairman" },
    { value: "Other", label: "Other" },
  ];


  const multiFileFields = ["programProposalPhoto", "universitySanctionPhoto"];
  const handleFileChange = (e, key) => {
    const files = Array.from(e.target.files);

    const validFiles = files.filter((file) => {
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is larger than 5MB and will be skipped.`);
        return false;
      }
      return true;
    });

    setFormData((prev) => {
      if (multiFileFields.includes(key)) {
        return {
          ...prev,
          [key]: [...(prev[key] || []), ...validFiles],
        };
      }
      return {
        ...prev,
        [key]: validFiles[0] || null,
      };
    });


  };

  const handleRemoveFile = (key, index) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} >
            <label htmlFor='resourcePerson' > Resource Person
            </label>
          </div>

          <div className={`${styles.formGroup1}`} >
            <div className={styles.formItem}>
              <label>Name:</label>
              <input
                type="text"
                placeholder="Enter Name"
                value={formData?.resourceName || ""}
                onChange={(e) =>
                  setFormData({ ...formData, resourceName: e.target.value })
                }

              />

            </div>

            <div className={styles.formItem}>
              <label>Designation:</label>
              <input
                type="text"
                placeholder="Enter Designation"
                value={formData?.resourceDesignation || ""}
                onChange={(e) =>
                  setFormData({ ...formData, resourceDesignation: e.target.value })
                }

              />

            </div>



            <div className={styles.formItem}>
              <label>Resource Type:</label>
              <Controller
                name="resourceType"
                control={control}
                // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={ResourceTypeOptions}
                    value={
                      ResourceTypeOptions.find(
                        (opt) => opt.value === formData.resourceType
                      ) || null
                    }
                    onChange={(opt) =>
                      setFormData({ ...formData, resourceType: opt.value })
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
                      input: (base) => ({
                        ...base,
                        border: "none",
                        boxShadow: "none",
                      }),
                      indicatorSeparator: () => ({
                        display: "none",
                      }),

                      placeholder: (base) => ({
                        ...base,
                        color: "gray",
                      }),
                    }}
                  />
                )}
              />
            </div>

            <div className={styles.formItem}>
              <label>Responsibilty:</label>
              <Controller
                name="responsibility"
                control={control}
                // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={ResponsibilityOptions}
                    value={
                      ResponsibilityOptions.find(
                        (opt) => opt.value === formData.responsibility
                      ) || null
                    }
                    onChange={(opt) =>
                      setFormData({ ...formData, responsibility: opt.value })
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
                      input: (base) => ({
                        ...base,
                        border: "none",
                        boxShadow: "none",
                      }),

                      placeholder: (base) => ({
                        ...base,
                        color: "gray",
                      }),
                    }}
                  />
                )}
              />
            </div>

            <div className={styles.formItem}>
              <label>Institution / Department:</label>
              <input
                type="text"
                placeholder="Enter Institution / Department"
                value={formData?.resourceDepartment || ""}
                onChange={(e) =>
                  setFormData({ ...formData, resourceDepartment: e.target.value })
                }

              />

            </div>
          </div>



        </div>


        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} >
            <label htmlFor='proposal' > Proposal
            </label>
          </div>

          <div className={`${styles.formGroup1}`} >
            <div className={styles.formItem}>
              <label>Date:</label>
              <input
                type="date"
                value={formData?.proposalDate || ""}
                onChange={(e) =>
                  setFormData({ ...formData, proposalDate: e.target.value })
                }

              />

            </div>

            <UploadPhoto
              fieldKey="programProposalPhoto"
              label="Upload Photo:"
              formData={formData}
              setFormData={setFormData}
            />


          </div>
        </div>

        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} >
            <label htmlFor='sanctionLetter' > University Sanction Letter
            </label>
          </div>

          <div className={`${styles.formGroup1}`} >
            <div className={styles.formItem}>
              <label>Date:</label>
              <input
                type="date"
                value={formData?.sanctionDate || ""}
                onChange={(e) =>
                  setFormData({ ...formData, sanctionDate: e.target.value })
                }

              />

            </div>

            <UploadPhoto
              fieldKey="universitySanctionPhoto"
              label="Upload Photo:"
              formData={formData}
              setFormData={setFormData}
            />

          </div>
        </div>


        <div className={styles.formGroup5}>
          <div className={styles.formItem5Label}>
            <label >Topics Covered in Class</label>

            <button className={styles.dialogbtn}
              onClick={openAddTopicDialog}

            >
              <FaPlus className={styles.plusIcon} />
              Add

            </button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Date</th>
                  <th>Title</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {formData.topics && formData.topics.length > 0 ? (
                  formData.topics.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.date}</td>
                      <td>{item.topicTitle}</td>
                      <td>
                        <FaEdit
                          onClick={() => openEditDialog(index, "topic")}
                          style={{
                            color: "#28a745",
                            cursor: "pointer",
                            marginRight: "10px",
                          }}
                        />
                        <FaTrash
                          onClick={() => handleDelete(index, "topic")}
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

          <div className={styles.formItem5Label}>
            <label >Teaching Aids Developed</label>

            <button className={styles.dialogbtn}
              onClick={openAddAidDialog}

            >
              <FaPlus className={styles.plusIcon} />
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
                          onClick={() => openEditDialog(index, "aid")}
                          style={{
                            color: "#28a745",
                            cursor: "pointer",
                            marginRight: "10px",
                          }}
                        />
                        <FaTrash
                          onClick={() => handleDelete(index, "aid")}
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
              <label style={{ paddingLeft: '5em', fontSize: "20px" }}>
                {editIndex !== null ?
                  dialogType === "topic" ? "Edit Topic" : "Edit Aid"
                  : dialogType === "topic" ? "Add Topic" : "Add Aid"}</label>
              <span style={{ height: '1px', width: '100%', backgroundColor: 'gray', marginBottom: '1em' }}></span>


              {dialogType === "topic" ? (
                <>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={aidForm.date}
                    onChange={(e) => setAidForm({ ...aidForm, date: e.target.value })}
                  />

                  <label>Topic Title:</label>
                  <input
                    type="text"
                    value={aidForm.topicTitle}
                    onChange={(e) => setAidForm({ ...aidForm, topicTitle: e.target.value })}
                  />

                </>
              ) : (
                <>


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
                  <label style={{ marginTop: "1em" }}>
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
                    <label style={{ marginTop: "1em" }}>Number:</label>
                    <NumberField
                      value={aidForm.number}
                      onChange={(val) => setAidForm({ ...aidForm, number: val })}
                    />
                  </div>
                </>
              )}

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
              {editIndex !== null ? "Save" : "Add"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TrainingContentResources;
