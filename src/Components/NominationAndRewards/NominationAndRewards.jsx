import React, { useState, useEffect } from "react";
import Header from "../../Layouts/Header";
import styles1 from "/src/Styles/Stepper.module.css";
import styles from "/src/styles/Training.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import OtherTextField from "../../Layouts/OtherTextField";
import UploadPhoto from "../../Layouts/UploadPhoto";
import TextField from "../../layouts/TextField";
import { FaArrowLeft, FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const NominationAndRewards = ({ formData: initialData = {}, onSubmit }) => {
  // 🟢 State for Farmers Recognised
  const [savedFarmersIFS, setSavedFarmersIFS] = useState([]); // Table 1
  const [savedFarmersInnovation, setSavedFarmersInnovation] = useState([]); // Table 2
  const [savedFarmersOrganic, setSavedFarmersOrganic] = useState([]); // Table 3

  const [farmerDialogOpen, setFarmerDialogOpen] = useState(false);
  const [activeFarmerSection, setActiveFarmerSection] = useState(null);
  const [editFarmerIndex, setEditFarmerIndex] = useState(null);
  const [farmerEntry, setFarmerEntry] = useState({});

  // 🟢 State for Entrepreneur
  const [savedEntrepreneurIFS, setSavedEntrepreneurIFS] = useState([]);
  const [savedEntrepreneurInnovation, setSavedEntrepreneurInnovation] =
    useState([]);
  const [savedEntrepreneurOrganic, setSavedEntrepreneurOrganic] = useState([]);

  const [entrepreneurDialogOpen, setEntrepreneurDialogOpen] = useState(false);
  const [activeEntrepreneurSection, setActiveEntrepreneurSection] =
    useState(null);
  const [editEntrepreneurIndex, setEditEntrepreneurIndex] = useState(null);
  const [entrepreneurEntry, setEntrepreneurEntry] = useState({});

  const handleFarmerSave = () => {
    if (activeFarmerSection === "IFS") {
      let updated = [...savedFarmersIFS];
      if (editFarmerIndex !== null) {
        // Edit existing entry
        updated[editFarmerIndex] = farmerEntry;
      } else {
        // Add new entry
        updated.push(farmerEntry);
      }
      setSavedFarmersIFS(updated);
    }

    if (activeFarmerSection === "Innovation") {
      let updated = [...savedFarmersInnovation];
      if (editFarmerIndex !== null) {
        updated[editFarmerIndex] = farmerEntry;
      } else {
        updated.push(farmerEntry);
      }
      setSavedFarmersInnovation(updated);
    }

    if (activeFarmerSection === "Organic") {
      let updated = [...savedFarmersOrganic];
      if (editFarmerIndex !== null) {
        updated[editFarmerIndex] = farmerEntry;
      } else {
        updated.push(farmerEntry);
      }
      setSavedFarmersOrganic(updated);
    }

    // Reset dialog state
    setFarmerDialogOpen(false);
    setEditFarmerIndex(null);
    setFarmerEntry({});
  };

  const handleEntrepreneurSave = () => {
    if (activeEntrepreneurSection === "IFS") {
      let updated = [...savedEntrepreneurIFS];
      if (editEntrepreneurIndex !== null) {
        updated[editEntrepreneurIndex] = entrepreneurEntry;
      } else {
        updated.push(entrepreneurEntry);
      }
      setSavedEntrepreneurIFS(updated);
    }

    if (activeEntrepreneurSection === "Innovation") {
      let updated = [...savedEntrepreneurInnovation];
      if (editEntrepreneurIndex !== null) {
        updated[editEntrepreneurIndex] = entrepreneurEntry;
      } else {
        updated.push(entrepreneurEntry);
      }
      setSavedEntrepreneurInnovation(updated);
    }

    if (activeEntrepreneurSection === "Organic") {
      let updated = [...savedEntrepreneurOrganic];
      if (editEntrepreneurIndex !== null) {
        updated[editEntrepreneurIndex] = entrepreneurEntry;
      } else {
        updated.push(entrepreneurEntry);
      }
      setSavedEntrepreneurOrganic(updated);
    }

    // Reset dialog state
    setEntrepreneurDialogOpen(false);
    setEditEntrepreneurIndex(null);
    setEntrepreneurEntry({});
  };

  const { control } = useForm();
  const [formData, setFormData] = useState({
    fsoDate: "",
    fsoPlace: "",
    fsoEvent: "",
    title: "",
    maleScStCount: 0,
    maleGenCount: 0,
    femaleScStCount: 0,
    femaleGenCount: 0,
    maleExtensionCount: 0,
    femaleExtensionCount: 0,
    firType: "",
    firNameAndAddress: "",
    firPhoneNumber: "",
    firDetailsOfInnovation: "",
    froNameAndAddress: "",
    froPhoneNumber: "",
    froCropsGrown: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { label } = location.state || { label: "" };

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    }
    alert("Form Successfully Submitted!!");
    navigate("/mainLayout", { state: { resetEdit: true } }); // clear editData after save
  };

  const NominationTypeOptions = [
    { value: "Nomination", label: "Nomination" },
    { value: "Awards", label: "Awards" },
  ];

  const NominationCategoryOptions = [
    { value: "Scientific", label: "Scientific" },
    { value: "NonScientific", label: "Non-Scientific" },
    { value: "entrepreneur", label: "Entrepreneur/SAG/FPO" },
    { value: "FarmersRecogniesd", label: "Farmers Recogniesd" },
  ];
  const regionOptions = [
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "InterNational", label: "InterNational" },
    { value: "Others", label: "Others" },
  ];
  const modeOptions = [
    { value: "Elected", label: "Elected" },
    { value: "Nominated", label: "Nominated" },
  ];

  const positionOptions = [
    { value: "President", label: "President" },
    { value: "VicePresident", label: "Vice President" },
    { value: "Secratory", label: "Secratory" },
    { value: "ECMember", label: "EC Member" },
    { value: "Treasure", label: "Treasure" },
    { value: "Member", label: "Member" },
    { value: "Chair", label: "Chair" },
    { value: "CoChair", label: "CoChair" },
    { value: "AssociateEditor", label: "Associate Editor" },
    { value: "Fellower", label: "Fellower" },
    { value: "Reviwer", label: "Reviwer" },
    { value: "convener", label: "Convener" },
    { value: "Evaluator", label: "Evaluator" },
    { value: "Rapporteur", label: "Rapporteur" },
    { value: "Examiner", label: "Examiner" },
    { value: "Others", label: "Others" },
  ];
  const awardregionOptions = [
    { value: "International", label: "International" },
    { value: "National", label: "National" },
    { value: "State", label: "State" },
    { value: "University", label: "University" },
    { value: "Society", label: "Registered Society" },
    { value: "Others", label: "Others" },
  ];

  const contributionOptions = [
    { value: "Research", label: "Research" },
    { value: "Innovation", label: "Innovation" },
    { value: "CertificationOfMerit", label: "Certification of Merit" },
    { value: "TechnologyTransfer", label: "Technology Transfer" },
    { value: "SanctionOfProject", label: "Sanction Of Project" },
    { value: "TechnologyTransfer", label: "Technology Transfer" },
    { value: "Extension", label: "Extension" },
    {
      value: "PaperPosterAbstractPresentation",
      label: "Paper  Poster  Abstract Presentation",
    },
    { value: "ArticleBookPublished", label: "Article  Book Published" },
    { value: "Others", label: "Others" },
  ];

  const AwardModeOptions = [
    { value: "Online", label: "Online" },
    { value: "Offline", label: "Offline" },
  ];
  //Duration Calculation
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [duration, setDuration] = useState("");

  const calculateDuration = (start, end) => {
    if (!start || !end) return "";

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (endDate < startDate) return "0"; // avoid negative duration

    // Calculate months difference
    let months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    // If end day is before start day, reduce one month
    if (endDate.getDate() < startDate.getDate()) {
      months -= 1;
    }

    return months >= 0 ? months.toString() : "0";
  };

  const handleFromDate = (e) => {
    const val = e.target.value;
    setFromDate(val);
    const calculated = calculateDuration(val, toDate);
    setDuration(calculated);
    setFormData({ ...formData, fromDate: val, duration: calculated });
  };

  const handleToDate = (e) => {
    const val = e.target.value;
    setToDate(val);
    const calculated = calculateDuration(fromDate, val);
    setDuration(calculated);
    setFormData({ ...formData, toDate: val, duration: calculated });
  };

  return (
    <>
      <Header />
      <button
        onClick={() => navigate("/mainLayout")}
        className={styles.landingBack}
      >
        <FaArrowLeft /> Back
      </button>
      <form onSubmit={handleSubmit}>
        <div className={styles1.stepperLabel}>
          <div className={styles1.stepperLabel1}>
            {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
          </div>
        </div>

        <div className={styles1.subMain}>
          <div className={styles1.whiteBgContainer}>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={styles.formGroup1}>
                <div className={styles.formItem}>
                  <label>Type:</label>
                  <Controller
                    name="nominationType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={NominationTypeOptions}
                        value={
                          NominationTypeOptions.find(
                            (opt) => opt.value === formData.nominationType
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({
                            ...formData,
                            nominationType: opt.value,
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            borderColor: state.isFocused
                              ? "transparent"
                              : "black",
                            boxShadow: "none",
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
                </div>
              </div>

              {formData.nominationType === "Nomination" && (
                <>
                  <div className={styles.formGroup1}>
                    <div className={styles.formItem}>
                      <label>Nomination Category:</label>
                      <Controller
                        name="nominationCategory"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={NominationCategoryOptions}
                            value={
                              NominationCategoryOptions.find(
                                (opt) =>
                                  opt.value === formData.nominationCategory
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                nominationCategory: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            menuPosition="fixed"
                            menuPlacement="auto"
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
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
                    </div>
                  </div>

                  {/* {formData.nominationCategory === "FarmersRecogniesd" && (
                    <>
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            IFS Farmer recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>


                          <TextField
                            label="Name and Address"
                            value={formData?.firSecNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firSecNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.firSecPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firSecPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Components of IFS"
                            value={formData?.componentsOfIFS || ""}
                            placeholder="Enter Components of IFS"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                componentsOfIFS: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>




                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Farmer Innovation / ITK Identified / Recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>
                          <TextField
                            label="Type"
                            value={formData?.firType || ""}
                            placeholder="Enter Type"
                            onChange={(val) =>
                              setFormData({ ...formData, firType: val })
                            }
                            className={styles.formItem}
                          />

                          <TextField
                            label="Name and Address"
                            value={formData?.firNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.firPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Details of Innovation / ITK's"
                            value={formData?.firDetailsOfInnovation || ""}
                            placeholder="Enter Details of Innovation / ITK's"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firDetailsOfInnovation: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>




                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FRO" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Farmer Recognized for Organic Farming
                          </label>
                        </div>
                        <div className={`${styles.formGroup2}`}>
                          <TextField
                            label="Name and Address"
                            value={formData?.froNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                froNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />

                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              placeholder="Enter Phone Number"
                              pattern="[0-9]{10}"
                              value={formData?.froPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  froPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>
                          <TextField
                            label="Crops Grown and Produce Sold as Organic"
                            value={formData?.froCropsGrown || ""}
                            placeholder="Enter Crops Grown"
                            onChange={(val) =>
                              setFormData({ ...formData, froCropsGrown: val })
                            }
                            className={styles.formItem3}
                          />
                        </div>
                      </div>
                    </>
                  )} */}

                  {formData.nominationCategory === "FarmersRecogniesd" && (
                    <>
                      {/* ============= Table 1: IFS Farmer Recognised ============= */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.formGroup}>
                          <div className={styles.addTables}>
                            <p className={styles.titleaddbtn}>
                              IFS Farmer Recognised
                              <button
                                type="button"
                                className={styles.addbtn}
                                onClick={() => {
                                  setActiveFarmerSection("IFS");
                                  setEditFarmerIndex(null);
                                  setFarmerEntry({});
                                  setFarmerDialogOpen(true);
                                }}
                              >
                                <FaPlus style={{ color: "#ce5d13" }} /> Add
                              </button>
                            </p>
                          </div>

                          <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                              <thead>
                                <tr>
                                  <th>SL No</th>
                                  <th>Name & Address</th>
                                  <th>Phone</th>
                                  <th>Components of IFS</th>
                                  <th>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {savedFarmersIFS.length > 0 ? (
                                  savedFarmersIFS.map((item, index) => (
                                    <tr key={index}>
                                      <td>{index + 1}</td>
                                      <td>{item.ifsnameaddress}</td>
                                      <td>{item.ifsphone}</td>
                                      <td>{item.components}</td>
                                      <td>
                                        <FaEdit
                                          style={{
                                            cursor: "pointer",
                                            marginRight: "10px",
                                            color: "green",
                                          }}
                                          onClick={() => {
                                            setFarmerEntry(item);
                                            setEditFarmerIndex(index);
                                            setActiveFarmerSection("IFS");
                                            setFarmerDialogOpen(true);
                                          }}
                                        />
                                        <FaTrash
                                          style={{
                                            cursor: "pointer",
                                            color: "red",
                                          }}
                                          onClick={() => {
                                            const updated =
                                              savedFarmersIFS.filter(
                                                (_, i) => i !== index
                                              );
                                            setSavedFarmersIFS(updated);
                                          }}
                                        />
                                      </td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td
                                      colSpan={5}
                                      style={{ textAlign: "center" }}
                                    >
                                      No records yet
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* ============= Table 2: Farmer Innovation / ITK ============= */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            Farmer Innovation / ITK
                            <button
                              type="button"
                              className={styles.addbtn}
                              onClick={() => {
                                setActiveFarmerSection("Innovation");
                                setEditFarmerIndex(null);
                                setFarmerEntry({});
                                setFarmerDialogOpen(true);
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} /> Add
                            </button>
                          </p>
                        </div>

                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th>SL No</th>
                                <th>Type</th>
                                <th>Name & Address</th>
                                <th>Phone</th>
                                <th>Details of Innovation</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedFarmersInnovation.length > 0 ? (
                                savedFarmersInnovation.map((item, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.type}</td>
                                    <td>{item.innovationname}</td>
                                    <td>{item.innovationphone}</td>
                                    <td>{item.details}</td>
                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setFarmerEntry(item);
                                          setEditFarmerIndex(index);
                                          setActiveFarmerSection("IFS");
                                          setFarmerDialogOpen(true);
                                        }}
                                      />
                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() => {
                                          const updated =
                                            savedFarmersIFS.filter(
                                              (_, i) => i !== index
                                            );
                                          setSavedFarmersIFS(updated);
                                        }}
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={6}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* ============= Table 3: Organic Farming ============= */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            Organic Farming
                            <button
                              type="button"
                              className={styles.addbtn}
                              onClick={() => {
                                setActiveFarmerSection("Organic");

                                setEditFarmerIndex(null);
                                setFarmerEntry({});
                                setFarmerDialogOpen(true);
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} /> Add
                            </button>
                          </p>
                        </div>

                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th>SL No</th>
                                <th>Name & Address</th>
                                <th>Phone</th>
                                <th>Crops Grown</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedFarmersOrganic.length > 0 ? (
                                savedFarmersOrganic.map((item, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.organicname}</td>
                                    <td>{item.organicphone}</td>
                                    <td>{item.cropsdetails}</td>
                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setFarmerEntry(item);
                                          setEditFarmerIndex(index);
                                          setActiveFarmerSection("IFS");
                                          setFarmerDialogOpen(true);
                                        }}
                                      />
                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() => {
                                          const updated =
                                            savedFarmersIFS.filter(
                                              (_, i) => i !== index
                                            );
                                          setSavedFarmersIFS(updated);
                                        }}
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={5}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  )}

                  {farmerDialogOpen && (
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
                        boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                      }}
                    >
                      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
                        {editFarmerIndex !== null ? "Edit Entry" : "Add Entry"}
                      </h2>

                      {activeFarmerSection === "IFS" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Name and Address</label>
                            <input
                              type="text"
                              placeholder="Name & Address"
                              value={farmerEntry.ifsnameaddress || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  ifsnameaddress: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Phone Number</label>
                            <input
                              type="tel"
                              placeholder="Phone"
                              value={farmerEntry.ifsphone || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  ifsphone: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Components of IFS</label>
                            <input
                              type="text"
                              placeholder="Components of IFS"
                              value={farmerEntry.components || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  components: e.target.value,
                                })
                              }
                            />
                          </div>
                        </>
                      )}

                      {activeFarmerSection === "Innovation" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Type</label>
                            <input
                              type="text"
                              placeholder="Enter Type"
                              value={farmerEntry.type || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  type: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Name and Address</label>
                            <input
                              type="text"
                              placeholder="Name & Address"
                              value={farmerEntry.innovationname || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  innovationname: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Phone Number</label>
                            <input
                              type="tel"
                              placeholder="Phone"
                              value={farmerEntry.innovationphone || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  innovationphone: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Details of Innovation/ITK's</label>
                            <input
                              type="text"
                              placeholder="Enter Details of Innovation/ITK's"
                              value={farmerEntry.details || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  details: e.target.value,
                                })
                              }
                            />
                          </div>
                        </>
                      )}

                      {activeFarmerSection === "Organic" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Name and Address</label>
                            <input
                              type="text"
                              placeholder="Name & Address"
                              value={farmerEntry.organicname || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  organicname: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Phone Number</label>
                            <input
                              type="tel"
                              placeholder="Phone"
                              value={farmerEntry.organicphone || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  organicphone: e.target.value,
                                })
                              }
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>
                              Crops Grown and Produce Sold as Organic
                            </label>
                            <input
                              type="text"
                              placeholder="Enter Crops grown"
                              value={farmerEntry.cropsdetails || ""}
                              onChange={(e) =>
                                setFarmerEntry({
                                  ...farmerEntry,
                                  cropsdetails: e.target.value,
                                })
                              }
                            />
                          </div>
                        </>
                      )}

                      <div className={styles.backContinueBtn}>
                        <button
                          className={styles.continueButton}
                          onClick={() => setFarmerDialogOpen(false)}
                        >
                          Cancel
                        </button>
                        <button
                          className={styles.continueButton}
                          onClick={handleFarmerSave}
                        >
                          {" "}
                          {editFarmerIndex !== null ? "Save" : "Add"}
                        </button>
                      </div>
                    </div>
                  )}

                  {formData.nominationCategory === "entrepreneur" && (
                    <>
                      {/* Table 1: IFS Entrepreneur */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            IFS Entrepreneur Recognised
                            <button
                              type="button"
                              className={styles.addbtn}
                              onClick={() => {
                                setActiveEntrepreneurSection("IFS");
                                setEntrepreneurDialogOpen(true);
                                setEditEntrepreneurIndex(null); // reset edit mode
                                setEntrepreneurEntry({});
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} /> Add
                            </button>
                          </p>
                        </div>
                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th>SL No</th>
                                <th>Name & Address</th>
                                <th>Phone</th>
                                <th>Components of IFS</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedEntrepreneurIFS.length > 0 ? (
                                savedEntrepreneurIFS.map((item, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.ifsnameaddress}</td>
                                    <td>{item.ifsphone}</td>
                                    <td>{item.components}</td>
                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setEntrepreneurEntry(item);
                                          setEditEntrepreneurIndex(index);
                                          setActiveEntrepreneurSection("IFS");
                                          setEntrepreneurDialogOpen(true);
                                        }}
                                      />
                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() => {
                                          const updated =
                                            savedEntrepreneurIFS.filter(
                                              (_, i) => i !== index
                                            );
                                          setSavedEntrepreneurIFS(updated);
                                        }}
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={5}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Table 2: Entrepreneur Innovation */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            Entrepreneur Innovation / ITK
                            <button
                              type="button"
                              className={styles.addbtn}
                              onClick={() => {
                                setActiveEntrepreneurSection("Innovation");
                                setEditEntrepreneurIndex(null); // reset edit mode
                                setEntrepreneurEntry({});
                                setEntrepreneurDialogOpen(true);
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} /> Add
                            </button>
                          </p>
                        </div>
                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th>SL No</th>
                                <th>Type</th>
                                <th>Name & Address</th>
                                <th>Phone</th>
                                <th>Details of Innovation</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedEntrepreneurInnovation.length > 0 ? (
                                savedEntrepreneurInnovation.map(
                                  (item, index) => (
                                    <tr key={index}>
                                      <td>{index + 1}</td>
                                      <td>{item.type}</td>
                                      <td>{item.innovationname}</td>
                                      <td>{item.innovationphone}</td>
                                      <td>{item.details}</td>
                                      <td>
                                        <FaEdit
                                          style={{
                                            cursor: "pointer",
                                            marginRight: "10px",
                                            color: "green",
                                          }}
                                          onClick={() => {
                                            setEntrepreneurEntry(item);
                                            setEditEntrepreneurIndex(index);
                                            setActiveEntrepreneurSection(
                                              "Innovation"
                                            );
                                            setEntrepreneurDialogOpen(true);
                                          }}
                                        />
                                        <FaTrash
                                          style={{
                                            cursor: "pointer",
                                            color: "red",
                                          }}
                                          onClick={() => {
                                            const updated =
                                              savedEntrepreneurInnovation.filter(
                                                (_, i) => i !== index
                                              );
                                            setSavedEntrepreneurInnovation(
                                              updated
                                            );
                                          }}
                                        />
                                      </td>
                                    </tr>
                                  )
                                )
                              ) : (
                                <tr>
                                  <td
                                    colSpan={6}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Table 3: Entrepreneur Organic */}
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            Entrepreneur Recognised for Organic Farming
                            <button
                              type="button"
                              className={styles.addbtn}
                              onClick={() => {
                                setActiveEntrepreneurSection("Organic");
                                setEditEntrepreneurIndex(null); // reset edit mode
                                setEntrepreneurEntry({});
                                setEntrepreneurDialogOpen(true);
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} /> Add
                            </button>
                          </p>
                        </div>
                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th>SL No</th>
                                <th>Name & Address</th>
                                <th>Phone</th>
                                <th>Crops Grown</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedEntrepreneurOrganic.length > 0 ? (
                                savedEntrepreneurOrganic.map((item, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.organicname}</td>
                                    <td>{item.organicphone}</td>
                                    <td>{item.cropsdetails}</td>
                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setEntrepreneurEntry(item);
                                          setEditEntrepreneurIndex(index);
                                          setActiveEntrepreneurSection(
                                            "Organic"
                                          );
                                          setEntrepreneurDialogOpen(true);
                                        }}
                                      />
                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() => {
                                          const updated =
                                            savedEntrepreneurOrganic.filter(
                                              (_, i) => i !== index
                                            );
                                          setSavedEntrepreneurOrganic(updated);
                                        }}
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={5}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  )}

                  {entrepreneurDialogOpen && (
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
                        boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                      }}
                    >
                      {/* Title */}
                      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
                        {editFarmerIndex !== null ? "Edit Entry" : "Add Entry"}
                      </h2>

                      {/* IFS Entrepreneur Form */}
                      {activeEntrepreneurSection === "IFS" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Name & Address</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.ifsnameaddress || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  ifsnameaddress: e.target.value,
                                })
                              }
                              placeholder="Enter name and address"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Phone</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              value={entrepreneurEntry.ifsphone || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  ifsphone: e.target.value,
                                })
                              }
                              placeholder="Enter phone number"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Components of IFS</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.components || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  components: e.target.value,
                                })
                              }
                              placeholder="Enter components of IFS"
                            />
                          </div>
                        </>
                      )}

                      {/* Entrepreneur Innovation Form */}
                      {activeEntrepreneurSection === "Innovation" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Type</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.type || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  type: e.target.value,
                                })
                              }
                              placeholder="Enter type"
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Name & Address</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.innovationname || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  innovationname: e.target.value,
                                })
                              }
                              placeholder="Enter name and address"
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Phone</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              value={entrepreneurEntry.innovationphone || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  innovationphone: e.target.value,
                                })
                              }
                              placeholder="Enter phone number"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Details of Innovation</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.details || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  details: e.target.value,
                                })
                              }
                              placeholder="Enter details of innovation"
                            />
                          </div>
                        </>
                      )}

                      {/* Entrepreneur Organic Form */}
                      {activeEntrepreneurSection === "Organic" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Name & Address</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.organicname || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  organicname: e.target.value,
                                })
                              }
                              placeholder="Enter name and address"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Phone</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              value={entrepreneurEntry.organicphone || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  organicphone: e.target.value,
                                })
                              }
                              placeholder="Enter phone number"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Crops Grown</label>
                            <input
                              type="text"
                              value={entrepreneurEntry.cropsdetails || ""}
                              onChange={(e) =>
                                setEntrepreneurEntry({
                                  ...entrepreneurEntry,
                                  cropsdetails: e.target.value,
                                })
                              }
                              placeholder="Enter crops grown"
                            />
                          </div>
                        </>
                      )}

                      {/* Buttons */}
                      <div className={styles.backContinueBtn}>
                        <button
                          className={styles.continueButton}
                          onClick={() => setEntrepreneurDialogOpen(false)}
                        >
                          Cancel
                        </button>
                        <button
                          className={styles.continueButton}
                          onClick={handleEntrepreneurSave}
                        >
                          {" "}
                          {editFarmerIndex !== null ? "Save" : "Add"}
                        </button>
                      </div>
                    </div>
                  )}

                  {(formData.nominationCategory === "Scientific" ||
                    formData.nominationCategory === "NonScientific") && (
                    <>
                      <div className={styles.formGroup1}>
                        <div className={styles.formItem}>
                          <label>Region:</label>
                          <Controller
                            name="region"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={regionOptions}
                                value={
                                  regionOptions.find(
                                    (opt) => opt.value === formData.region
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    region: opt.value,
                                  })
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                                isSearchable={true}
                                styles={{
                                  control: (base, state) => ({
                                    ...base,
                                    borderColor: state.isFocused
                                      ? "transparent"
                                      : "black",
                                    boxShadow: "none",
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
                        </div>

                        <OtherTextField
                          watchValue={formData.region}
                          expectedValue="Others"
                          name="otherRegion"
                          label="Other Region"
                          value={formData?.otherRegion || ""}
                          onChange={(val) =>
                            setFormData({ ...formData, otherRegion: val })
                          }
                          className={styles.formItem}
                        />

                        <div className={styles.formItem}>
                          <label>Mode:</label>
                          <Controller
                            name="mode"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={modeOptions}
                                value={
                                  modeOptions.find(
                                    (opt) => opt.value === formData.mode
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, mode: opt.value })
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                                isSearchable={true}
                                styles={{
                                  control: (base, state) => ({
                                    ...base,
                                    borderColor: state.isFocused
                                      ? "transparent"
                                      : "black",
                                    boxShadow: "none",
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
                        </div>
                      </div>

                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <label
                          style={{
                            color: "rgb(30, 15, 165)",
                            fontWeight: "bold",
                            fontSize: "24px",
                            paddingLeft: "15px",
                          }}
                        >
                          Institution
                        </label>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Institution/General/Board Name:</label>
                            <input
                              type="text"
                              value={formData.institute || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  institute: e.target.value,
                                })
                              }
                              placeholder="Enter Institution/General/Board Name"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Name:</label>
                            <input
                              type="text"
                              value={formData.resourcePerson || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  resourcePerson: e.target.value,
                                })
                              }
                              placeholder="Enter Name"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Designation:</label>
                            <input
                              type="text"
                              value={formData.designation || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  designation: e.target.value,
                                })
                              }
                              placeholder="Enter Designation"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label>Address:</label>
                            <input
                              type="text"
                              value={formData.address || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  address: e.target.value,
                                })
                              }
                              placeholder="Enter Address"
                            />
                          </div>
                        </div>

                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Position:</label>
                            <Controller
                              name="position"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={positionOptions}
                                  value={
                                    positionOptions.find(
                                      (opt) => opt.value === formData.position
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      position: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                  isSearchable={true}
                                  styles={{
                                    control: (base, state) => ({
                                      ...base,
                                      borderColor: state.isFocused
                                        ? "transparent"
                                        : "black",
                                      boxShadow: "none",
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
                          </div>

                          <OtherTextField
                            watchValue={formData.position}
                            expectedValue="Others"
                            name="otherPosition"
                            label="Other Position"
                            value={formData?.otherPosition || ""}
                            onChange={(val) =>
                              setFormData({ ...formData, otherPosition: val })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>From Date</label>
                            <input
                              type="date"
                              value={formData.fromDate || ""}
                              onChange={(e) => {
                                setFormData({
                                  ...formData,
                                  fromDate: e.target.value,
                                });
                                handleFromDate(e);
                              }}
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>To Date</label>
                            <input
                              type="date"
                              value={formData.toDate || ""}
                              onChange={(e) => {
                                setFormData({
                                  ...formData,
                                  toDate: e.target.value,
                                });
                                handleToDate(e);
                              }}
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Duration (months)</label>
                            <input
                              type="number"
                              value={formData.duration || duration}
                              readOnly
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <label
                          style={{
                            color: "rgb(30, 15, 165)",
                            fontWeight: "bold",
                            fontSize: "24px",
                            paddingLeft: "15px",
                          }}
                        >
                          Nomination Letter
                        </label>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Date</label>
                            <input
                              type="date"
                              value={formData.nominationDate || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  nominationDate: e.target.value,
                                })
                              }
                            />
                          </div>
                          <UploadPhoto
                            fieldKey="nominationLetter"
                            label="Upload Pdf:"
                            formData={formData}
                            setFormData={setFormData}
                            className={` ${styles.formItem}`}
                          />
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}

              {formData.nominationType === "Awards" && (
                <>
                  <div className={styles.formGroup1}>
                    <div className={styles.formItem}>
                      <label>Region:</label>
                      <Controller
                        name="awardregion"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={awardregionOptions}
                            value={
                              awardregionOptions.find(
                                (opt) => opt.value === formData.awardregion
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                awardregion: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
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
                    </div>
                    <OtherTextField
                      watchValue={formData.awardregion}
                      expectedValue="Others"
                      name="awardotherRegion"
                      label="Other Region"
                      value={formData?.awardotherRegion || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, awardotherRegion: val })
                      }
                      className={styles.formItem}
                    />

                    <div className={styles.formItem}>
                      <label>Award Name:</label>
                      <input
                        type="text"
                        value={formData.awardName || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            awardName: e.target.value,
                          })
                        }
                        placeholder="Enter Award Name"
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Contribution:</label>
                      <Controller
                        name="contribution"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={contributionOptions}
                            value={
                              contributionOptions.find(
                                (opt) => opt.value === formData.contribution
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                contribution: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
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
                    </div>
                    <OtherTextField
                      watchValue={formData.contribution}
                      expectedValue="Others"
                      name="contributionOther"
                      label="Other Contribution"
                      value={formData?.contributionOther || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, contributionOther: val })
                      }
                      className={styles.formItem}
                    />

                    <div className={styles.formItem}>
                      <label>Awarding Agency:</label>
                      <input
                        type="text"
                        value={formData.awardingAgency || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            awardingAgency: e.target.value,
                          })
                        }
                        placeholder="Enter Awarding Agency"
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Mode:</label>
                      <Controller
                        name="AwardMode"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={AwardModeOptions}
                            value={
                              AwardModeOptions.find(
                                (opt) => opt.value === formData.AwardMode
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, AwardMode: opt.value })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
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
                    </div>

                    <div className={styles.formGroupTextarea}>
                      <div className={styles.formItem}>
                        <label>Specifics on Contribution Title:</label>
                        <textarea
                          value={formData.SpecificContribution}
                          maxLength={50}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              SpecificContribution: e.target.value,
                            })
                          }
                          style={{
                            width: "100%",
                            minHeight: "80px",
                            border: "1px solid #ce5d13",
                            borderRadius: "5px",
                            backgroundColor: "whitesmoke",
                            fontSize: "14px",
                            resize: "vertical",
                          }}
                          placeholder="Enter Specific on Contribution Title"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      Organizer
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Institution Name:</label>
                        <input
                          type="text"
                          value={formData.organizerinstitute || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organizerinstitute: e.target.value,
                            })
                          }
                          placeholder="Enter Institution Name"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Address:</label>
                        <input
                          type="text"
                          value={formData.organizerAddress || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organizerAddress: e.target.value,
                            })
                          }
                          placeholder="Enter Address"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      Award Application
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.awardApplicationDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              awardApplicationDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="applicationAward"
                        label="Upload Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      Awarding Event
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Event Title:</label>
                        <input
                          type="text"
                          value={formData.eventTitle || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              eventTitle: e.target.value,
                            })
                          }
                          placeholder="Enter Event Title"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.AwardingEventDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              AwardingEventDate: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      University Sanction Letter
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.sactionLetterDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              sactionLetterDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="sanctionLetter"
                        label="Upload Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      Paper/Poster/Abstract
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.paperposterabstract || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paperposterabstract: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="paperPoaterAbstract"
                        label="Printed Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "24px",
                        paddingLeft: "15px",
                      }}
                    >
                      Photos
                    </label>
                    <div className={styles.formGroup2}>
                      <UploadPhoto
                        fieldKey="photosOne"
                        label="Award Receiving Photo:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />

                      <UploadPhoto
                        fieldKey="photosTwo"
                        label="Certificate:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className={styles1.backContinueBtn}>
                <button type="submit" className={styles1.backButton}>
                  {initialData?.id ? "Update" : "Submit"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default NominationAndRewards;
