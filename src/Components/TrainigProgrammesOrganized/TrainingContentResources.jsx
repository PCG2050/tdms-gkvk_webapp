import React, { useRef, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/styles/Training.module.css";
import NumberField from '../../Layouts/NumberField';
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import { FaPlus } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import UploadPhoto from "../../Layouts/UploadPhoto";
import PageScroll from "../../Layouts/PageScroll";

const TrainingContentResources = ({ formData = {}, setFormData }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [aidForm, setAidForm] = useState(
    {
      resourceName: "", resourceDesignation: "", resourceType: "", responsibility: "", resourceDepartment: "",
      type: "", purpose: "", number: "",
      Date: "", topicTitle: "", photoUpload: ""
    });
  const { control, register, watch } = useForm();



  const openAddResourceDialog = () => {
    setAidForm({ resourceName: "", resourceDesignation: "", resourceType: "", responsibility: "", resourceDepartment: "" });
    setEditIndex(null);
    setDialogType("resource");
    setDialogOpen(true);
  }

  const openAddTopicDialog = () => {
    setAidForm({ date: "", topicTitle: "", photoUpload: "" });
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

    if (type === "resource") {
      setAidForm(formData.resources?.[index] || { resourceName: "", resourceDesignation: "", resourceType: "", responsibility: "", resourceDepartment: "" });
      setDialogType("resource");
    }

    else if (type === "topic") {
      setAidForm(formData.topics?.[index] || { date: "", topicTitle: "", photoUpload: "" });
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
    if (dialogType === "resource") {
      const updated = [...(formData.resources || [])];
      if (editIndex !== null) {
        updated[editIndex] = aidForm;
      } else {
        updated.push(aidForm);
      }
      setFormData({ ...formData, resources: updated });

    }

    else if (dialogType === "topic") {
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
    if (type === "resource") {
      const updated = formData.resources.filter((_, i) => i !== index);
      setFormData({ ...formData, resources: updated });
    }
    else if (type === "topic") {
      const updated = formData.topics.filter((_, i) => i !== index);
      setFormData({ ...formData, topics: updated });
    } else {
      const updated = formData.aids.filter((_, i) => i !== index);
      setFormData({ ...formData, aids: updated });
    }
  };

  const AidDevelopedOptions = [
    { value: "Select", label: "--Select--" },
    { value: "CDs", label: "CDs" },
    
    { value: "Posters", label: "Posters" },
    { value: "Power Point Presentations", label: "Power Point Presentations" },
    { value: "Short Videos", label: "Short Videos" },
    { value: "Training Manual", label: "Training Manual" },
    { value: "Other", label: "Other" },
  ];

  const ResourceTypeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "External", label: "External" },
    { value: "Internal", label: "Internal" },

  ];

  const ResponsibilityOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Associate Leader", label: "Associate Leader" },
    { value: "Chairman", label: "Chairman" },
    { value: "Co-Chairman", label: "Co-Chairman" },
    { value: "Committee Member", label: "Committee Member" },
    { value: "Organizer", label: "Organizer" },
    
    { value: "Resource Person", label: "Resource Person" },
    { value: "Other", label: "Other" },

  ];



  return (
    <>
      <>
        <div className={`${styles.borderFields} ${styles.tabContent}`} >

          <div className={styles.formGroup5}>
            <div className={styles.formItem5Label}>

              <label style={{ fontSize: "1.4em" }} >Resource Person</label>

              <button className={styles.dialogbtn}
                onClick={openAddResourceDialog}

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
                    <th>Name</th>
                    <th>Designation</th>
                    <th>Resource Type</th>
                    <th>Responsibility</th>
                    <th>Institution / Department</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.resources && formData.resources.length > 0 ? (
                    formData.resources.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.resourceName}</td>
                        <td>{item.resourceDesignation}</td>
                        <td>{item.resourceType}</td>
                        <td>{item.responsibility}</td>
                        <td>{item.resourceDepartment}</td>
                        <td>
                          <FaEdit
                            onClick={() => openEditDialog(index, "resource")}
                            style={{
                              color: "#28a745",
                              cursor: "pointer",
                              marginRight: "10px",
                            }}
                          />
                          <FaTrash
                            onClick={() => handleDelete(index, "resource")}
                            style={{ color: "red", cursor: "pointer" }}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (<tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}>
                      No data added yet
                    </td>
                  </tr>
                  )}
                </tbody>
              </table>
            </div>


            <div className={styles.formItem5Label}>
              <label style={{ fontSize: "1.4em" }}>Topics Covered in Class</label>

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
                    <th>Photo Upload</th>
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
                          {item.coveredTopicsPhoto && item.coveredTopicsPhoto.length > 0 ? (
                            item.coveredTopicsPhoto.map((file, i) => {
                              const filePath = typeof file === "string" ? file : URL.createObjectURL(file);
                              const fileName = typeof file === "string"
                                ? file.split("\\").pop().split("/").pop()
                                : file.name;

                              return (
                                <span key={i}>
                                  <a href={filePath} target="_blank" rel="noopener noreferrer">
                                    {fileName}
                                  </a>
                                  {i !== item.coveredTopicsPhoto.length - 1 ? ", " : ""}
                                </span>
                              );
                            })
                          ) : (
                            ""
                          )}
                        </td>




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
                    <td colSpan="7" style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}>
                      No data added yet
                    </td>
                  </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className={styles.formItem5Label}>
              <label style={{ fontSize: "1.4em" }}>Teaching Aids Developed</label>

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

      </>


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

          <div className={styles.formGroup5}>

            <div className={`${styles.formItem} ${styles.paddingDialog}`}>
              <label style={{ paddingLeft: '5em', fontSize: "22px" }}>
                {editIndex !== null ?
                  dialogType === "topic" ? "Edit Topic"
                    : dialogType === "aid" ? "Edit Aid"
                      : "Edit Resource Details"
                  : dialogType === "topic" ? "Add Topic"
                    : dialogType === "aid" ? "Add Aid"
                      : "Add Resource Details"}</label>

              {
                dialogType === "resource" ? (
                  <>
                    <div className={`${styles.formGroup5}`} >
                      <div className={styles.formItem}>
                        <label>Name:</label>
                        <input
                          type="text"
                          placeholder="Enter Name"
                          value={aidForm?.resourceName || ""}
                          onChange={(e) =>
                            setAidForm({ ...aidForm, resourceName: e.target.value })
                          }

                        />

                      </div>

                      <div className={styles.formItem}>
                        <label>Designation:</label>
                        <input
                          type="text"
                          placeholder="Enter Designation"
                          value={aidForm?.resourceDesignation || ""}
                          onChange={(e) =>
                            setAidForm({ ...aidForm, resourceDesignation: e.target.value })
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
                                  (opt) => opt.value === aidForm.resourceType
                                ) || null
                              }
                              onChange={(opt) =>
                                setAidForm({ ...aidForm, resourceType: opt.value })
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
                                  (opt) => opt.value === aidForm.responsibility
                                ) || null
                              }
                              onChange={(opt) =>
                                setAidForm({ ...aidForm, responsibility: opt.value })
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
                          value={aidForm?.resourceDepartment || ""}
                          onChange={(e) =>
                            setAidForm({ ...aidForm, resourceDepartment: e.target.value })
                          }

                        />

                      </div>
                    </div>


                  </>
                ) :

                  dialogType === "topic" ? (
                    <>
                      <label>Date:</label>
                      <input
                        type="date"
                        value={aidForm.date}
                        onChange={(e) => setAidForm({ ...aidForm, date: e.target.value })}
                      />

                      <label style={{ marginTop: "1em" }}>Topic Title:</label>
                      <input
                        type="text"
                        value={aidForm.topicTitle}
                        onChange={(e) => setAidForm({ ...aidForm, topicTitle: e.target.value })}
                      />

                      <UploadPhoto
                        fieldKey="coveredTopicsPhoto"
                        label="Upload File:"
                        note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 2MB)"
                        accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                        maxSizeMB={2}
                        formData={aidForm}
                        setFormData={setAidForm}
                        className={` ${styles.formItem}`}
                        style={{ paddingLeft: "0", marginTop: "1em" }}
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
