import React, { useState, useEffect, useRef } from "react";
import Header from "/src/Layouts/Header";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import OtherTextField from "../../Layouts/OtherTextField";

import { useNavigate, useLocation } from "react-router-dom";
import styles1 from "/src/Styles/Stepper.module.css";

import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import NumberField from "/src/Layouts/NumberField";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { FaArrowUp, FaArrowDown, FaArrowLeft } from "react-icons/fa";
import { style } from "framer-motion/client";

import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";

import ScrollToggleButton from "../../Layouts/ScrollToggleButton";

const Service = ({ formData: initialData = {}, onSubmit }) => {
  const containerRef = useRef(null);

  const { institute } = useContext(LoginUserContext);

  const [formData, setFormData] = useState(initialData);
  const { control } = useForm();
  const navigate = useNavigate();

  //revolving fund status table
  // --- States ---
  const [savedRevolvingFund, setSavedRevolvingFund] = useState([]);
  const [revolvingFundDialogOpen, setRevolvingFundDialogOpen] = useState(false);
  const [revolvingFundEntry, setRevolvingFundEntry] = useState({
    openingBalance: "",
    expenditure: "",
    receipt: "",
    closingBalance: "",
  });
  const [editRevolvingFundIndex, setEditRevolvingFundIndex] = useState(null);

  // --- Handlers ---
  const handleOpenRevolvingFundDialog = () => {
    setRevolvingFundEntry({
      openingBalance: "",
      expenditure: "",
      receipt: "",
      closingBalance: "",
    }); // always reset
    setEditRevolvingFundIndex(null);
    setRevolvingFundDialogOpen(true);
  };

  const handleSaveRevolvingFund = () => {
    if (editRevolvingFundIndex !== null) {
      const updated = [...savedRevolvingFund];
      updated[editRevolvingFundIndex] = revolvingFundEntry;
      setSavedRevolvingFund(updated);
    } else {
      setSavedRevolvingFund((prev) => [...prev, revolvingFundEntry]);
    }
    setRevolvingFundEntry({
      openingBalance: "",
      expenditure: "",
      receipt: "",
      closingBalance: "",
    });
    setEditRevolvingFundIndex(null);
    setRevolvingFundDialogOpen(false);
  };

  const handleEditRevolvingFund = (index) => {
    setRevolvingFundEntry(savedRevolvingFund[index]);
    setEditRevolvingFundIndex(index);
    setRevolvingFundDialogOpen(true);
  };

  const handleDeleteRevolvingFund = (index) => {
    setSavedRevolvingFund((prev) => prev.filter((_, i) => i !== index));
  };

  // Dummy states for accommodation table
  const [savedData, setSavedData] = useState({ table6: [] });
  const [activeSection, setActiveSection] = useState(null);

  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const whiteBoxRef = useRef(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
      setSavedData({ table6: initialData.extensions || [] });
    } else {
      setFormData({});
      setSavedData({ table6: [] });
    }
  }, [initialData]);

  useEffect(() => {
    const checkScroll = () => {
      if (whiteBoxRef.current) {
        const { scrollHeight, clientHeight } = whiteBoxRef.current;
        setShowScrollButtons(scrollHeight > clientHeight);
      }
    };

    checkScroll(); // run once
    window.addEventListener("resize", checkScroll); // re-check on resize

    return () => {
      window.removeEventListener("resize", checkScroll);
    };
  }, [formData]);

  const location = useLocation();
  const { label } = location.state || { label: "" };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onSubmit === "function") {
      onSubmit({
        ...formData,
        extensions: savedData.table6,
        status: "Pending",
        date: new Date().toLocaleString(),
      });
      alert("Submitted successfully");
      setFormData({}); // clear fields
      navigate("/mainLayout", { state: { active: "serviceType" } });
    }
  };

  const ServiceCategoryOptions =
    institute === "Distance Education Unit(DEU)"
      ? [
        { value: "Select", label: "--Select--" },
          {
            value: "TrainingHallRented",
            label: "Training Hall/Conference Hall Rented",
          },
          {
            value: "TechnologyProductProduce",
            label: "Technology Product/Produce",
          }, // learning/demos
          { value: "visitors", label: "Visitors" }, // students, trainees
          { value: "Others", label: "Others" },
        ]
      : institute ===
        "Institute of Baking Technology and Value Addition(IBT & VA)"
      ? [
        { value: "Select", label: "--Select--" },
          {
            value: "TechnologyProductProduce",
            label: "Technology Product/Produce",
          },
          {
            value: "TrainingHallRented",
            label: "Training Hall/Conference Hall Rented",
          },
          { value: "visitors", label: "Visitors" },
          { value: "Others", label: "Others" },
        ]
      : institute === "Agricultural Technology Information Centre (ATIC)"
      ? [
        { value: "Select", label: "--Select--" },
          { value: "FarmProduce", label: "Farm Produce" },
          { value: "RevolvingFundStatus", label: "Revolving Fund Status" },
          { value: "visitors", label: "Visitors" },
          { value: "Others", label: "Others" },
        ]
      : [
        { value: "Select", label: "--Select--" },
          { value: "Accomodation", label: "Accomodation(Hostel)" },
          { value: "Analysis", label: "Analysis" },
          { value: "FarmProduce", label: "Farm Produce" },
          { value: "RevolvingFundStatus", label: "Revolving Fund Status" },
          {
            value: "TechnologyProductProduce",
            label: "Technology Product/Produce",
          },
          {
            value: "TrainingHallRented",
            label: "Training Hall/Conference Hall Rented",
          },
          { value: "visitors", label: "Visitors" },
          { value: "Others", label: "Others" },
        ];

  const ThemeCategoryOptions =
    institute === "Distance Education Unit(DEU)"
      ? [
        { value: "Select", label: "--Select--" },
          { value: "Samplings", label: "Samplings" },
          { value: "SeedKit", label: "SeedKit" },
          { value: "ValueAddedProducts", label: "Value Added Products" }, // if related to learning/demo
          { value: "Others", label: "Others" }, // generic catch-all
        ]
      : institute ===
        "Institute of Baking Technology and Value Addition(IBT & VA)"
      ? [
        { value: "Select", label: "--Select--" },
          { value: "BakeryProducts", label: "Bakery Products" },
          { value: "FarmProduce", label: "Farm produce" },
          { value: "ValueAddedProducts", label: "Value Added Products" },
          {
            value: "Millets",
            label: "Millets processed at KVK milltes processing unit",
          },
          { value: "Others", label: "Others" }, // generic catch-all
        ]
      : institute === "Agricultural Technology Information Centre (ATIC)"
      ? [
        { value: "Select", label: "--Select--" },
          { value: "BioAgents", label: "BioAgents" },
          { value: "BioFertilizer", label: "Bio Fertilizer" },
          { value: "Compost", label: "Compost" },
          { value: "Equipment", label: "Equipment/ Tools" },
          { value: "FarmProduce", label: "Farm produce" },
          { value: "FodderSeeds", label: "Fodder Seeds" },
          { value: "FodderSlips", label: "Fodder Slips/Cutting" },
          { value: "MicroNutrient", label: "Micro Nutrient" },
          { value: "MicroNutrientMixtureKg", label: "MicroNutrient Mixture" },
          {
            value: "Millets",
            label: "Millets processed at KVK milltes processing unit",
          },
          { value: "Plant", label: "Plant" },
          { value: "PlantAndNutrient", label: "Plant And Nutrient" },
          { value: "PlantingMaterial", label: "Planting Material" },
          { value: "Samplings", label: "Samplings" },
          { value: "SeedKit", label: "SeedKit" },
          { value: "Seedlings", label: "Seedlings" },
          { value: "Seeds", label: "Seeds" },
          { value: "VermiCompost", label: "Vermi Compost" },
          { value: "Others", label: "Others" },
        ]
      : [
        { value: "Select", label: "--Select--" },
          { value: "Azolla", label: "Azolla" },
          { value: "BakeryProducts", label: "Bakery Products" },
          { value: "BioAgents", label: "BioAgents" },
          { value: "BioFertilizer", label: "Bio Fertilizer" },
          { value: "Compost", label: "Compost" },
          { value: "Earthworm", label: "Earthworm" },
          { value: "Equipment", label: "Equipment/ Tools" },
          { value: "FarmProduce", label: "Farm produce" },
          { value: "FodderSeeds", label: "Fodder Seeds" },
          { value: "FodderSlips", label: "Fodder Slips/Cutting" },
          { value: "LiveStock", label: "Live Stock" },
          { value: "MicroNutrient", label: "Micro Nutrient" },
          { value: "MicroNutrientMixtureKg", label: "MicroNutrient Mixture" },
          {
            value: "Millets",
            label: "Millets processed at KVK milltes processing unit",
          },
          { value: "OtherAgarabhathi", label: "Any Other:Agarabathi" },
          { value: "Plant", label: "Plant" },
          { value: "PlantAndNutrient", label: "Plant And Nutrient" },
          { value: "PlantingMaterial", label: "Planting Material" },
          { value: "Samplings", label: "Samplings" },
          { value: "SeedKit", label: "SeedKit" },
          { value: "Seedlings", label: "Seedlings" },
          { value: "Seeds", label: "Seeds" },
          { value: "Soil", label: "Soil" },
          { value: "ValueAddedProducts", label: "Value Added Products" },
          { value: "VermiCompost", label: "Vermi Compost" },
          { value: "Water", label: "Water" },
          { value: "Others", label: "Others" },
        ];

  const FundOrGrantOptions = [
    { value: "Select", label: "--Select--" },
    { value: "GoK", label: "GoK" },
    { value: "GoL", label: "GoL" },
    { value: "ICARSponsored", label: "ICARSponsored" },
    { value: "NHM", label: "NHM" },
    { value: "Project", label: "Project" },
    { value: "RevolvingFund", label: "Revolving Fund" },
    { value: "Others", label: "Others" },
  ];

  const QuantityOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Kilogram", label: "Kilogram" },
    { value: "Liter", label: "Liter" },
  ];

  const VisitorOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Administrator", label: "Dist.Administrator" },
    { value: "company", label: "Company" },
    { value: "dealers", label: "Dealers" },
    { value: "entrepreneurs", label: "Entrepreneurs" },
    { value: "farmers", label: "Farmers" },
    { value: "NGO", label: "NGO" },
    { value: "Officer", label: "Officer" },
    { value: "PeopleRepresentative", label: "People Representative" },
    { value: "Scientist", label: "Scientist" },
    { value: "women", label: "Women" },
    { value: "youth", label: "Youth" },
    { value: "Others", label: "Others" },
  ];

  const PurposeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Guidance", label: "Guidance" },
    { value: "officework", label: "Office work" },
    { value: "Others", label: "Others" },
  ];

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
  // Save entry (Hostel table)
  const handleSave = () => {
    let updated = [...(formData.extensions || [])];
    if (editIndex !== null) {
      updated[editIndex] = hostelEntry;
    } else {
      updated.push(hostelEntry);
    }
    setFormData({ ...formData, extensions: updated });
    setSavedData({ ...savedData, table6: updated }); // keep both in sync

    setDialogOpen(false);
    setEditIndex(null);

    // reset dialog fields

    if (institute === "Agricultural Technology Information Centre (ATIC)") {
      setHostelEntry({
        date: "",
        male: 0,
        female: 0,
        village: "",
        daysStayed: "",
        purpose: "",
        amountGenerated: 0,
        submittedAt: new Date().toLocaleDateString(),
      });
    } else {
      setHostelEntry({
        date: "",
        male_sc: 0,
        male_st: 0,
        male_obc: 0,
        male_gen: 0,
        female_sc: 0,
        female_st: 0,
        female_obc: 0,
        female_gen: 0,
        village: "",
        daysStayed: "",
        purpose: "",
        amountGenerated: 0,
        submittedAt: new Date().toLocaleDateString(),
      });
    }
  };

  // Delete entry
  const handleDelete = (index) => {
    const updated = formData.extensions.filter((_, i) => i !== index);
    setFormData({ ...formData, extensions: updated });
  };

  const [hostelEntry, setHostelEntry] = useState(() => {
    if (institute === "Agricultural Technology Information Centre (ATIC)") {
      return {
        date: "",
        male: 0,
        female: 0,
        daysStayed: "",
        purpose: "",
        amountGenerated: 0,
        submittedAt: new Date().toLocaleDateString(),
      };
    } else {
      return {
        date: "",
        male_sc: 0,
        male_st: 0,
        male_obc: 0,
        male_gen: 0,
        female_sc: 0,
        female_st: 0,
        female_obc: 0,
        female_gen: 0,
        daysStayed: "",
        purpose: "",
        amountGenerated: 0,
        submittedAt: new Date().toLocaleDateString(),
      };
    }
  });

  // Farmer Details Table
  const [farmerDetails, setFarmerDetails] = useState([]);

  const [farmerEntry, setFarmerEntry] = useState(() => {
    if (institute === "Agricultural Technology Information Centre (ATIC)") {
      return {
        name: "",
        mobile: "",
        location: "",
        male: 0,
        female: 0,
        submittedDate: new Date().toLocaleDateString(),
      };
    } else {
      return {
        name: "",
        mobile: "",
        location: "",
        male_sc: 0,
        male_st: 0,
        male_obc: 0,
        male_gen: 0,
        female_sc: 0,
        female_st: 0,
        female_obc: 0,
        female_gen: 0,
        submittedDate: new Date().toLocaleDateString(),
      };
    }
  });

  const [farmerDialogOpen, setFarmerDialogOpen] = useState(false);
  const [farmerEditIndex, setFarmerEditIndex] = useState(null);

  //visitor table
  const [visitorDetails, setVisitorDetails] = useState([]);
  const [visitorEntry, setVisitorEntry] = useState({
    name: "",
    mobile: "",
    location: "",
    date: "",
    purpose: "",
  });
  const [visitorDialogOpen, setVisitorDialogOpen] = useState(false);
  const [visitorEditIndex, setVisitorEditIndex] = useState(null);

  const scrollToTop = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToBottom = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({
        top: whiteBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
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

      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div ref={containerRef}  className={styles.whiteBackground}>
            <div className={styles.borderFields}>
              <div className={styles.tabContent}>
                <div className={styles.formGroup1}>
                  {/* Category Dropdown */}
                  <div className={styles.formItem}>
                    <label>Category:</label>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={ServiceCategoryOptions}
                          value={
                            ServiceCategoryOptions.find(
                              (opt) => opt.value === formData.category
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, category: opt.value })
                          }
                          placeholder="-- Select --"
                          classNamePrefix="controllerSelect"
                          className={styles.controllerSelect}
                          isSearchable={true}
                          menuPosition="fixed"
                          menuPlacement="auto"
                        />
                      )}
                    />
                  </div>
                  {formData.category === "Others" && (
                    <OtherTextField
                      watchValue={formData.category}
                      expectedValue="Others"
                      name="otherCategory"
                      label="Other category"
                      value={formData?.otherCategory || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, otherCategory: val })
                      }
                      className={styles.formItem1}
                    />
                  )}
                </div>

                {/* revolving fund status table */}
                {formData.category === "RevolvingFundStatus" && (
                  <>
                    <div
                      className={`${styles.borderFields} ${styles.tabContent}`}
                    >
                      <div className={styles.addTables}>
                        <p className={styles.titleaddbtn}>
                          Revolving Fund Status
                          <button
                            type="button"
                            className={styles.addbtn}
                            onClick={() => {
                              setEditRevolvingFundIndex(null);
                              setRevolvingFundEntry({});
                              setRevolvingFundDialogOpen(true);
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
                              <th>Opening Balance</th>
                              <th>Expenditure</th>
                              <th>Receipt</th>
                              <th>Closing Balance</th>

                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {savedRevolvingFund.length > 0 ? (
                              savedRevolvingFund.map((item, index) => (
                                <tr key={index}>
                                  <td>{index + 1}</td>
                                  <td>{item.openingBalance}</td>
                                  <td>{item.expenditure}</td>
                                  <td>{item.receiptNo}</td>
                                  <td>{item.closingBalance}</td>

                                  <td>
                                    <FaEdit
                                      style={{
                                        cursor: "pointer",
                                        marginRight: "10px",
                                        color: "green",
                                      }}
                                      onClick={() => {
                                        setRevolvingFundEntry(item);
                                        setEditRevolvingFundIndex(index);
                                        setRevolvingFundDialogOpen(true);
                                      }}
                                    />
                                    <FaTrash
                                      style={{
                                        cursor: "pointer",
                                        color: "red",
                                      }}
                                      onClick={() => {
                                        const updated =
                                          savedRevolvingFund.filter(
                                            (_, i) => i !== index
                                          );
                                        setSavedRevolvingFund(updated);
                                      }}
                                    />
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan={7} style={{ textAlign: "center" }}>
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

                {revolvingFundDialogOpen && (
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
                    <h2
                      style={{
                        textAlign: "center",
                        marginBottom: "10px",
                        color: "rgb(30, 15, 165)",
                      }}
                    >
                      {editRevolvingFundIndex !== null
                        ? "Edit Entry"
                        : "Add Entry"}
                    </h2>

                    <div className={styles.formGroup}>
                      <div className={styles.formItem}>
                        <label>Opening Balance</label>
                        <NumberField
                          value={revolvingFundEntry.openingBalance || 0}
                          onChange={(val) =>
                            setRevolvingFundEntry({
                              ...revolvingFundEntry,
                              openingBalance: val,
                            })
                          }
                          min={0}
                          step={1}
                          className={styles.numberInput}
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Expenditure</label>
                        <NumberField
                          value={revolvingFundEntry.expenditure || 0}
                          onChange={(val) =>
                            setRevolvingFundEntry({
                              ...revolvingFundEntry,
                              expenditure: val,
                            })
                          }
                          min={0}
                          step={1}
                          className={styles.numberInput}
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Receipt</label>
                        <NumberField
                          value={revolvingFundEntry.receiptNo || 0}
                          onChange={(val) =>
                            setRevolvingFundEntry({
                              ...revolvingFundEntry,
                              receiptNo: val,
                            })
                          }
                          min={0}
                          step={1}
                          className={styles.numberInput}
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Closing Balance</label>
                        <NumberField
                          value={revolvingFundEntry.closingBalance || 0}
                          onChange={(val) =>
                            setRevolvingFundEntry({
                              ...revolvingFundEntry,
                              closingBalance: val,
                            })
                          }
                          min={0}
                          step={1}
                          className={styles.numberInput}
                        />
                      </div>
                    </div>

                    <div className={styles.backContinueBtn}>
                      <button
                        className={styles.continueButton}
                        onClick={() => {
                          setRevolvingFundDialogOpen(false);
                          setEditRevolvingFundIndex(null);
                          setRevolvingFundEntry({});
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        className={styles.continueButton}
                        onClick={handleSaveRevolvingFund}
                      >
                        {editRevolvingFundIndex !== null ? "Save" : "Add"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Training Hall/Conference Hall rented */}
                {formData.category === "TrainingHallRented" && (
                  <>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label className={styles.formLabel}>Date</label>
                        <input
                          type="date"
                          value={formData.trainingHallDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              trainingHallDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label className={styles.formLabel}>Rented To</label>
                        <input
                          type="text"
                          value={formData.trainingHallRented || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              trainingHallRented: e.target.value,
                            })
                          }
                          placeholder=" Rented To"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label className={styles.formLabel}>
                          Title of Activity conducted
                        </label>
                        <input
                          type="text"
                          value={formData.activityTitle || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              activityTitle: e.target.value,
                            })
                          }
                          placeholder="Enter Title"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Amount Released(Rs.)</label>
                        <NumberField
                          value={hostelEntry.amountRelease || 0}
                          onChange={(val) =>
                            setHostelEntry({
                              ...hostelEntry,
                              amountRelease: val,
                            })
                          }
                          className={styles.numberInput}
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* ✅ Conditional Rendering */}
                {formData.category === "Accomodation" && (
                  <>
                    {/* ===================== ACCOMODATION TABLE ===================== */}
                    <div
                      className={`${styles.borderFields} ${styles.tabContent}`}
                    >
                      <div className={styles.formGroup}>
                        <div className={styles.addTables}>
                          <p className={styles.titleaddbtn}>
                            No of farmers stayed in hostel during the month
                            <button
                              type="button"
                              className={`${styles.addbtn} ${
                                activeSection === "table6"
                                  ? styles.activeBtn
                                  : ""
                              }`}
                              onClick={() => {
                                setActiveSection("table6");
                                setDialogOpen(true);
                              }}
                            >
                              <FaPlus style={{ color: "#ce5d13" }} />
                              Add
                            </button>
                          </p>
                        </div>

                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th rowSpan="2">Date</th>
                                {institute ===
                                "Agricultural Technology Information Centre (ATIC)" ? (
                                  <>
                                    <th>Male</th>
                                    <th>Female</th>
                                  </>
                                ) : (
                                  <>
                                    <th colSpan="4">Male</th>
                                    <th colSpan="4">Female</th>
                                  </>
                                )}
                                <th rowSpan="2">Total</th>
                                <th rowSpan="2">No. of Days Stayed</th>
                                <th rowSpan="2">Purpose</th>
                                <th rowSpan="2">Amount Generated (Rs.)</th>
                                <th rowSpan="2">Submitted Date</th>
                                <th rowSpan="2">Actions</th>
                              </tr>
                              {institute !==
                                "Agricultural Technology Information Centre (ATIC)" && (
                                <tr>
                                  <th>SC</th>
                                  <th>ST</th>
                                  <th>OBC</th>
                                  <th>Gen</th>
                                  <th>SC</th>
                                  <th>ST</th>
                                  <th>OBC</th>
                                  <th>Gen</th>
                                </tr>
                              )}
                            </thead>
                            <tbody>
                              {savedData.table6.length > 0 ? (
                                savedData.table6.map((item, index) => (
                                  <tr key={index}>
                                    <td>{item.date || "-"}</td>

                                    {institute ===
                                    "Agricultural Technology Information Centre (ATIC)" ? (
                                      <>
                                        <td>{item.male || 0}</td>
                                        <td>{item.female || 0}</td>
                                        <td>
                                          {(item.male || 0) +
                                            (item.female || 0)}
                                        </td>
                                      </>
                                    ) : (
                                      <>
                                        <td>{item.male_sc || 0}</td>
                                        <td>{item.male_st || 0}</td>
                                        <td>{item.male_obc || 0}</td>
                                        <td>{item.male_gen || 0}</td>
                                        <td>{item.female_sc || 0}</td>
                                        <td>{item.female_st || 0}</td>
                                        <td>{item.female_obc || 0}</td>
                                        <td>{item.female_gen || 0}</td>
                                        <td>
                                          {(item.male_sc || 0) +
                                            (item.male_st || 0) +
                                            (item.male_obc || 0) +
                                            (item.male_gen || 0) +
                                            (item.female_sc || 0) +
                                            (item.female_st || 0) +
                                            (item.female_obc || 0) +
                                            (item.female_gen || 0)}
                                        </td>
                                      </>
                                    )}

                                    <td>{item.daysStayed || "-"}</td>
                                    <td>{item.purpose || "-"}</td>
                                    <td>{item.amountGenerated || 0}</td>
                                    <td>{item.submittedAt || "-"}</td>
                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setHostelEntry(
                                            savedData.table6[index]
                                          );
                                          setEditIndex(index);
                                          setDialogOpen(true);
                                        }}
                                      />

                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() => {
                                          const updated =
                                            savedData.table6.filter(
                                              (_, i) => i !== index
                                            );
                                          setSavedData({
                                            ...savedData,
                                            table6: updated,
                                          });
                                        }}
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan={15}
                                    style={{
                                      textAlign: "center",
                                      color: "rgb(81, 70, 180)",
                                    }}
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

                    {/* Dialog */}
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
                          maxHeight: "80vh",
                          overflowY: "auto",
                        }}
                      >
                        {/* 🔹 Dialog Title */}
                        <h2
                          style={{
                            textAlign: "center",
                            marginBottom: "10px",
                            color: "rgb(30, 15, 165)",
                          }}
                        >
                          {editIndex !== null ? "Edit Entry" : "Add Entry"}
                        </h2>

                        {/* dialog content here */}
                        <div className={styles.formGroup}>
                          <div className={styles.formItem}>
                            <label className={styles.formLabel}>Date</label>
                            <input
                              type="date"
                              value={hostelEntry.date || ""}
                              onChange={(e) =>
                                setHostelEntry({
                                  ...hostelEntry,
                                  date: e.target.value,
                                })
                              }
                            />
                          </div>

                          {institute ===
                          "Agricultural Technology Information Centre (ATIC)" ? (
                            <>
                              <div className={styles.formGroup11}>
                                <div className={styles.formItemNumber}>
                                  <div className={styles.formItem}>
                                    <label>Male</label>
                                    <NumberField
                                      value={hostelEntry.male || 0}
                                      onChange={(val) =>
                                        setHostelEntry({
                                          ...hostelEntry,
                                          male: val,
                                        })
                                      }
                                      className={styles.numberInput}
                                    />
                                  </div>
                                </div>

                                <div className={styles.formItemNumber}>
                                  <div className={styles.formItem}>
                                    <label>Female</label>
                                    <NumberField
                                      value={hostelEntry.female || 0}
                                      onChange={(val) =>
                                        setHostelEntry({
                                          ...hostelEntry,
                                          female: val,
                                        })
                                      }
                                      className={styles.numberInput}
                                    />
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <strong style={{ color: "rgb(30, 15, 165)" }}>
                                Male
                              </strong>
                              <div
                                style={{
                                  display: "flex",
                                  gap: "15px",
                                  width: "100%",
                                }}
                              >
                                <div className={styles.formGroup11}>
                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>SC</label>
                                      <NumberField
                                        value={hostelEntry.male_sc || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            male_sc: val,
                                          })
                                        }
                                        className={styles.numberInput}
                                      />
                                    </div>
                                  </div>

                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>ST</label>
                                      <NumberField
                                        value={hostelEntry.male_st || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            male_st: val,
                                          })
                                        }
                                        className={styles.numberInput}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className={styles.formGroup11}>
                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>OBC</label>
                                      <NumberField
                                        value={hostelEntry.male_obc || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            male_obc: val,
                                          })
                                        }
                                        className={styles.numberInput}
                                      />
                                    </div>
                                  </div>

                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>Gen</label>
                                      <NumberField
                                        value={hostelEntry.male_gen || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            male_gen: val,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <strong style={{ color: "rgb(30, 15, 165)" }}>
                                Female
                              </strong>
                              <div style={{ display: "flex", gap: "15px" }}>
                                <div className={styles.formGroup11}>
                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>SC</label>
                                      <NumberField
                                        value={hostelEntry.female_sc || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            female_sc: val,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>

                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>ST</label>
                                      <NumberField
                                        value={hostelEntry.female_st || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            female_st: val,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className={styles.formGroup11}>
                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>OBC</label>
                                      <NumberField
                                        value={hostelEntry.female_obc || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            female_obc: val,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>

                                  <div className={styles.formItemNumber}>
                                    <div className={styles.formItem}>
                                      <label>Gen</label>

                                      <NumberField
                                        value={hostelEntry.female_gen || 0}
                                        onChange={(val) =>
                                          setHostelEntry({
                                            ...hostelEntry,
                                            female_gen: val,
                                          })
                                        }
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}

                          <div className={styles.formGroup1}>
                            <div className={styles.formItemNumber}>
                              <div className={styles.formItem}>
                                <label>No. of days stayed in Hostel</label>

                                <NumberField
                                  value={hostelEntry.daysStayed || 0}
                                  onChange={(val) =>
                                    setHostelEntry({
                                      ...hostelEntry,
                                      daysStayed: val,
                                    })
                                  }
                                />
                              </div>
                            </div>
                          </div>

                          <div className={styles.formItem}>
                            <label className={styles.formLabel}>
                              Village / Taluk
                            </label>
                            <input
                              className={styles.formInput}
                              type="text"
                              value={hostelEntry.village || ""}
                              onChange={(e) =>
                                setHostelEntry({
                                  ...hostelEntry,
                                  village: e.target.value,
                                })
                              }
                              placeholder="Enter village/taluk"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label className={styles.formLabel}>Purpose</label>
                            <input
                              className={styles.formInput}
                              type="text"
                              value={hostelEntry.purpose || ""}
                              onChange={(e) =>
                                setHostelEntry({
                                  ...hostelEntry,
                                  purpose: e.target.value,
                                })
                              }
                              placeholder="Enter Purpose"
                            />
                          </div>

                          <div className={styles.formItem}>
                            <label className={styles.formLabel}>
                              Amount Generated (Rs.)
                            </label>
                            <input
                              className={styles.formInput}
                              type="number"
                              value={hostelEntry.amountGenerated || 0}
                              onChange={(e) =>
                                setHostelEntry({
                                  ...hostelEntry,
                                  amountGenerated: Number(e.target.value),
                                })
                              }
                            />
                          </div>

                          <div className={styles.backContinueBtn}>
                            <button
                              className={styles.continueButton}
                              onClick={() => {
                                setDialogOpen(false);
                                setEditIndex(null);

                                if (
                                  institute ===
                                  "Agricultural Technology Information Centre (ATIC)"
                                ) {
                                  // 🔹 ATIC: only Male + Female
                                  setHostelEntry({
                                    date: "",
                                    male: 0,
                                    female: 0,
                                    daysStayed: "",
                                    purpose: "",
                                    amountGenerated: 0,
                                    submittedAt:
                                      new Date().toLocaleDateString(),
                                  });
                                } else {
                                  // 🔹 Others: caste-based reset
                                  setHostelEntry({
                                    date: "",
                                    male_sc: 0,
                                    male_st: 0,
                                    male_obc: 0,
                                    male_gen: 0,
                                    female_sc: 0,
                                    female_st: 0,
                                    female_obc: 0,
                                    female_gen: 0,
                                    daysStayed: "",
                                    purpose: "",
                                    amountGenerated: 0,
                                    submittedAt:
                                      new Date().toLocaleDateString(),
                                  });
                                }
                              }}
                              style={{ marginRight: "10px" }}
                            >
                              Cancel
                            </button>

                            <button
                              className={styles.continueButton}
                              onClick={handleSave}
                            >
                              {editIndex !== null ? "Save" : "Add"}{" "}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {formData.category !== "TrainingHallRented" &&
                  formData.category !== "Accomodation" &&
                  formData.category !== "visitors" &&
                  formData.category !== "RevolvingFundStatus" && (
                    <>
                      {/* ===================== OTHER FIELDS ===================== */}
                      <div className={styles.formGroup1}>
                        <div className={styles.formItem}>
                          <label>Theme:</label>
                          <Controller
                            name="theme"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={ThemeCategoryOptions}
                                value={
                                  ThemeCategoryOptions.find(
                                    (opt) => opt.value === formData.theme
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    theme: opt.value,
                                  })
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                              />
                            )}
                          />
                        </div>

                        <OtherTextField
                          watchValue={formData.theme}
                          expectedValue="Others"
                          name="otherThemeCategory"
                          label="Other Theme"
                          value={formData?.otherThemeCategory || ""}
                          onChange={(val) =>
                            setFormData({
                              ...formData,
                              otherThemeCategory: val,
                            })
                          }
                          className={styles.formItem1}
                        />

                        {formData.theme &&
                          formData.theme != "Soil" &&
                          formData.theme != "Water" && (
                            <>
                              <div className={styles.formItem}>
                                <label>Crop/ Plant/ Product Name:</label>
                                <input
                                  type="text"
                                  value={formData.ThemeCrop || ""}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      ThemeCrop: e.target.value,
                                    })
                                  }
                                  placeholder="Enter Name"
                                  className={styles.textInput}
                                />
                              </div>

                              <div className={styles.formItem}>
                                <label>Variety:</label>
                                <input
                                  type="text"
                                  value={formData.Themevariety || ""}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      Themevariety: e.target.value,
                                    })
                                  }
                                  placeholder="Enter Variety"
                                  className={styles.textInput}
                                />
                              </div>
                            </>
                          )}

                        <div className={styles.formItem}>
                          <label>Source of Fund/Grants:</label>
                          <Controller
                            name="fundGrant"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={FundOrGrantOptions}
                                value={
                                  FundOrGrantOptions.find(
                                    (opt) => opt.value === formData.fundGrant
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    fundGrant: opt.value,
                                  })
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                              />
                            )}
                          />
                        </div>

                        <OtherTextField
                          watchValue={formData.fundGrant}
                          expectedValue="Others"
                          name="otherSFundGrantCategory"
                          label="Other Source"
                          value={formData?.otherSFundGrantCategory || ""}
                          onChange={(val) =>
                            setFormData({
                              ...formData,
                              otherSFundGrantCategory: val,
                            })
                          }
                          className={styles.formItem1}
                        />

                        <div className={styles.formItem}>
                          <label>Component:</label>
                          <input
                            type="text"
                            value={formData.title || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                title: e.target.value,
                              })
                            }
                            placeholder=" Enter Component"
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Quantity/Unit:</label>
                          <Controller
                            name="quantity"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={QuantityOptions}
                                value={
                                  QuantityOptions.find(
                                    (opt) => opt.value === formData.quantity
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    quantity: opt.value,
                                  })
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                              />
                            )}
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Number</label>
                          <NumberField
                            value={formData.number || 0}
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                number: val,
                              })
                            }
                            className={styles.numberInput}
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Amount Generated</label>
                          <NumberField
                            value={formData.fundsgenerated || 0}
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                fundsgenerated: val,
                              })
                            }
                            className={styles.numberInput}
                          />
                        </div>
                      </div>
                    </>
                  )}

                {formData.category === "visitors" && (
                  <>
                    {/* Visitors Section */}
                    <div className={styles.borderFields}>
                      <div className={styles.tabContent}>
                        <label
                          style={{
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "rgb(30, 15, 165)",
                          }}
                        >
                          Visitors
                        </label>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Visitors:</label>
                            <Controller
                              name="visitorKVK"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={VisitorOptions}
                                  value={
                                    VisitorOptions.find(
                                      (opt) => opt.value === formData.visitorKVK
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      visitorKVK: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>

                          <OtherTextField
                            watchValue={formData.visitorKVK}
                            expectedValue="Others"
                            name="otherVisitor"
                            label="Other Visitor"
                            value={formData?.otherVisitor || ""}
                            onChange={(val) =>
                              setFormData({ ...formData, otherVisitor: val })
                            }
                            className={styles.formItem1}
                          />
                        </div>

                        {formData.visitorKVK != "farmers" &&
                          formData.category == "visitors" && (
                            <>
                              <div className={styles.tabContent}>
                                <div className={styles.tabContent}>
                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      textalign: "center",
                                      width: "100%",
                                    }}
                                  >
                                    <label
                                      style={{
                                        color: "rgb(30, 15, 165)",
                                        fontSize: "24px",
                                        fontWeight: "bold",
                                        // textalign:"left"
                                      }}
                                    >
                                      Visitors Details
                                    </label>

                                    <button
                                      type="button"
                                      className={styles.addbtn}
                                      onClick={() => {
                                        setVisitorEntry({
                                          name: "",
                                          mobile: "",
                                          location: "",
                                          date: "",
                                          purpose: "",
                                        });
                                        setVisitorEditIndex(null);
                                        setVisitorDialogOpen(true);
                                      }}
                                    >
                                      <FaPlus
                                        style={{
                                          color: "#ce5d13",
                                          textAlign: "right",
                                        }}
                                      />{" "}
                                      Add
                                    </button>
                                  </div>

                                  <div className={styles.tableWrapper}>
                                    <table className={styles.table}>
                                      <thead>
                                        <tr>
                                          <th rowSpan={2}>Sl. No</th>
                                          <th rowSpan={2}>Name</th>
                                          <th rowSpan={2}>Mobile No.</th>
                                          <th rowSpan={2}>Location</th>
                                          <th rowSpan={2}>Date</th>
                                          <th rowSpan={2}>Purpose</th>
                                          <th rowSpan={2}>Action</th>
                                        </tr>
                                      </thead>

                                      <tbody>
                                        {visitorDetails.length > 0 ? (
                                          visitorDetails.map((item, index) => (
                                            <tr key={index}>
                                              <td>{index + 1}</td>
                                              <td>{item.name}</td>
                                              <td>{item.mobile}</td>
                                              <td>{item.location}</td>
                                              <td>{item.date}</td>
                                              <td>{item.purpose}</td>

                                              <td>
                                                <FaEdit
                                                  style={{
                                                    cursor: "pointer",
                                                    marginRight: "10px",
                                                    color: "green",
                                                  }}
                                                  onClick={() => {
                                                    let itemToEdit = {
                                                      ...item,
                                                    };

                                                    // If it's a custom purpose, reset to "Others" + customPurpose
                                                    if (
                                                      itemToEdit.purpose !==
                                                        "Guidance" &&
                                                      itemToEdit.purpose !==
                                                        "OfficeWork" &&
                                                      itemToEdit.purpose !==
                                                        "Others"
                                                    ) {
                                                      itemToEdit = {
                                                        ...itemToEdit,
                                                        purpose: "Others",
                                                        customPurpose:
                                                          itemToEdit.purpose,
                                                      };
                                                    }

                                                    setVisitorEntry(itemToEdit);
                                                    setVisitorEditIndex(index);
                                                    setVisitorDialogOpen(true);
                                                  }}
                                                />

                                                <FaTrash
                                                  style={{
                                                    cursor: "pointer",
                                                    color: "red",
                                                  }}
                                                  onClick={() =>
                                                    setVisitorDetails(
                                                      visitorDetails.filter(
                                                        (_, i) => i !== index
                                                      )
                                                    )
                                                  }
                                                />
                                              </td>
                                            </tr>
                                          ))
                                        ) : (
                                          <tr>
                                            {/* total columns = 11, so colspan should be 11 */}
                                            <td
                                              colSpan={11}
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
                            </>
                          )}
                      </div>

                      {/* Farmer visit Section */}
                      {formData.visitorKVK == "farmers" && (
                        <>
                          <div className={styles.tabContent}>
                            <div className={styles.tabContent}>
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  textalign: "center",
                                  width: "100%",
                                }}
                              >
                                <label
                                  style={{
                                    color: "rgb(30, 15, 165)",
                                    fontSize: "24px",
                                    fontWeight: "bold",
                                    // textalign:"left"
                                  }}
                                >
                                  Farmer visit for Guidance
                                </label>

                                <button
                                  type="button"
                                  className={styles.addbtn}
                                  onClick={() => {
                                    if (
                                      institute ===
                                      "Agricultural Technology Information Centre (ATIC)"
                                    ) {
                                      // 🔹 ATIC → Only Male / Female
                                      setFarmerEntry({
                                        name: "",
                                        mobile: "",
                                        location: "",
                                        male: 0,
                                        female: 0,
                                        submittedDate:
                                          new Date().toLocaleDateString(),
                                      });
                                    } else {
                                      // 🔹 Others → Caste breakdown
                                      setFarmerEntry({
                                        name: "",
                                        mobile: "",
                                        location: "",
                                        male_sc: 0,
                                        male_st: 0,
                                        male_obc: 0,
                                        male_gen: 0,
                                        female_sc: 0,
                                        female_st: 0,
                                        female_obc: 0,
                                        female_gen: 0,
                                        submittedDate:
                                          new Date().toLocaleDateString(),
                                      });
                                    }

                                    setFarmerEditIndex(null);
                                    setFarmerDialogOpen(true);
                                  }}
                                >
                                  <FaPlus
                                    style={{
                                      color: "#ce5d13",
                                      textAlign: "right",
                                    }}
                                  />{" "}
                                  Add
                                </button>
                              </div>

                              <div className={styles.tableWrapper}>
                                <table className={styles.table}>
                                  <thead>
                                    <tr>
                                      <th rowSpan={2}>Sl. No</th>
                                      <th rowSpan={2}>Name</th>
                                      <th rowSpan={2}>Mobile No.</th>
                                      <th rowSpan={2}>Location</th>

                                      {/* top-level header spanning the 4 farmer columns */}
                                      {institute ===
                                      "Agricultural Technology Information Centre (ATIC)" ? (
                                        <>
                                          <th colSpan={2}>No of Farmers</th>
                                        </>
                                      ) : (
                                        <>
                                          <th colSpan={8}>No of Farmers</th>
                                        </>
                                      )}

                                      <th rowSpan={2}>Total</th>
                                      <th rowSpan={2}>Submitted Date</th>
                                      <th rowSpan={2}>Action</th>
                                    </tr>

                                    {/* second header row: the four columns under "No of Farmers" */}

                                    {institute ===
                                    "Agricultural Technology Information Centre (ATIC)" ? (
                                      <>
                                        <tr>
                                          <th>Male</th>
                                          <th>Female</th>
                                        </tr>
                                      </>
                                    ) : (
                                      <>
                                        <tr>
                                          <th>Male SC</th>
                                          <th>Male ST</th>
                                          <th>Male OBC</th>
                                          <th>Male Gen</th>
                                          <th>Female SC</th>
                                          <th>Female ST</th>
                                          <th>Female OBC</th>
                                          <th>Female Gen</th>
                                        </tr>
                                      </>
                                    )}
                                  </thead>

                                  <tbody>
                                    {farmerDetails.length > 0 ? (
                                      farmerDetails.map((item, index) => (
                                        <tr key={index}>
                                          <td>{index + 1}</td>
                                          <td>{item.name}</td>
                                          <td>{item.mobile}</td>
                                          <td>{item.location}</td>

                                          {institute ===
                                          "Agricultural Technology Information Centre (ATIC)" ? (
                                            <>
                                              <td>{item.male || 0}</td>
                                              <td>{item.female || 0}</td>

                                              <td>
                                                {(item.male || 0) +
                                                  (item.female || 0)}
                                              </td>
                                            </>
                                          ) : (
                                            <>
                                              <td>{item.male_sc || 0}</td>
                                              <td>{item.male_st || 0}</td>
                                              <td>{item.male_obc || 0}</td>
                                              <td>{item.male_gen || 0}</td>
                                              <td>{item.female_sc || 0}</td>
                                              <td>{item.female_st || 0}</td>
                                              <td>{item.female_obc || 0}</td>
                                              <td>{item.female_gen || 0}</td>

                                              <td>
                                                {(item.male_sc || 0) +
                                                  (item.male_st || 0) +
                                                  (item.male_obc || 0) +
                                                  (item.male_gen || 0) +
                                                  (item.female_sc || 0) +
                                                  (item.female_st || 0) +
                                                  (item.female_obc || 0) +
                                                  (item.female_gen || 0)}
                                              </td>
                                            </>
                                          )}

                                          <td>{item.submittedDate}</td>
                                          <td>
                                            <FaEdit
                                              style={{
                                                cursor: "pointer",
                                                marginRight: "10px",
                                                color: "green",
                                              }}
                                              onClick={() => {
                                                setFarmerEntry(item);
                                                setFarmerEditIndex(index);
                                                setFarmerDialogOpen(true);
                                              }}
                                            />
                                            <FaTrash
                                              style={{
                                                cursor: "pointer",
                                                color: "red",
                                              }}
                                              onClick={() =>
                                                setFarmerDetails(
                                                  farmerDetails.filter(
                                                    (_, i) => i !== index
                                                  )
                                                )
                                              }
                                            />
                                          </td>
                                        </tr>
                                      ))
                                    ) : (
                                      <tr>
                                        {/* total columns = 11, so colspan should be 11 */}
                                        <td
                                          colSpan={15}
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
                        </>
                      )}
                    </div>
                  </>
                )}

                {/* Submit button */}
                <div className={styles.backContinueBtn}>
                  <button type="submit" className={styles.backButton}>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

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
            width: "400px",
            borderRadius: "8px",
            maxHeight: "80vh", // limit height to 70% of viewport
            overflowY: "auto",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "10px",
              color: "rgb(30, 15, 165)",
            }}
          >
            {farmerEditIndex !== null ? "Edit Entry" : "Add Entry"}
          </h2>

          <div className={styles.formItem}>
            <label>Name:</label>
            <input
              type="text"
              value={farmerEntry.name}
              onChange={(e) =>
                setFarmerEntry({ ...farmerEntry, name: e.target.value })
              }
              placeholder="Enter Name"
            />
          </div>

          <div className={styles.formItem}>
            <label>Mobile No.:</label>
            <input
              type="number"
              value={farmerEntry.mobile}
              onChange={(e) =>
                setFarmerEntry({ ...farmerEntry, mobile: e.target.value })
              }
              placeholder="Enter Mobile No."
            />
          </div>

          <div className={styles.formItem}>
            <label>Location:</label>
            <input
              type="text"
              value={farmerEntry.location}
              onChange={(e) =>
                setFarmerEntry({ ...farmerEntry, location: e.target.value })
              }
              placeholder="Enter Location"
            />
          </div>

          {institute === "Agricultural Technology Information Centre (ATIC)" ? (
            <>
              <div className={styles.formGroup11}>
                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Male</label>
                    <NumberField
                      value={farmerEntry.male || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, male: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>

                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Female</label>
                    <NumberField
                      value={farmerEntry.female || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, female: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.totalField}>
                <label
                  style={{
                    fontWeight: "bold",
                    marginTop: "5px",
                    textAlign: "start",
                    fontSize: "clamp(0.5rem, 10vw, 1rem)",
                    color: "rgb(30, 15, 165)",
                  }}
                >
                  Total
                </label>
                <input
                  type="text"
                  value={(farmerEntry.male || 0) + (farmerEntry.female || 0)}
                  style={{
                    border: "1px solid #ce5d13",
                    padding: "10px",
                    borderRadius: "10px",
                  }}
                  readOnly
                />
              </div>
            </>
          ) : (
            <>
              <div className={styles.formGroup11}>
                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Male SC</label>
                    <NumberField
                      value={farmerEntry.male_sc || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, male_sc: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>

                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Male ST</label>
                    <NumberField
                      value={farmerEntry.male_st || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, male_st: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formGroup11}>
                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Male OBC</label>
                    <NumberField
                      value={farmerEntry.male_obc || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, male_obc: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>

                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Male Gen</label>
                    <NumberField
                      value={farmerEntry.male_gen || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, male_gen: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formGroup11}>
                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Female SC</label>
                    <NumberField
                      value={farmerEntry.female_sc || 0}
                      onChange={(val) =>
                        setFarmerEntry({
                          ...farmerEntry,
                          female_sc: val,
                        })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>

                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Female ST</label>
                    <NumberField
                      value={farmerEntry.female_st || 0}
                      onChange={(val) =>
                        setFarmerEntry({
                          ...farmerEntry,
                          female_st: val,
                        })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formGroup11}>
                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Female OBC</label>
                    <NumberField
                      value={farmerEntry.female_obc || 0}
                      onChange={(val) =>
                        setFarmerEntry({
                          ...farmerEntry,
                          female_obc: val,
                        })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>

                <div className={styles.formItemNumber}>
                  <div className={styles.formItem}>
                    <label>Female Gen</label>
                    <NumberField
                      value={farmerEntry.female_gen || 0}
                      onChange={(val) =>
                        setFarmerEntry({ ...farmerEntry, female_gen: val })
                      }
                      min={0}
                      step={1}
                    />
                  </div>
                </div>
              </div>
              <div className={styles.totalField}>
                <label
                  style={{
                    fontWeight: "bold",
                    marginTop: "5px",
                    textAlign: "start",
                    fontSize: "clamp(0.5rem, 10vw, 1rem)",
                    color: "rgb(30, 15, 165)",
                  }}
                >
                  Total
                </label>
                <input
                  type="text"
                  value={
                    (farmerEntry.male_sc || 0) +
                    (farmerEntry.male_st || 0) +
                    (farmerEntry.male_obc || 0) +
                    (farmerEntry.male_gen || 0) +
                    (farmerEntry.female_sc || 0) +
                    (farmerEntry.female_st || 0) +
                    (farmerEntry.female_obc || 0) +
                    (farmerEntry.female_gen || 0)
                  }
                  style={{
                    border: "1px solid #ce5d13",
                    padding: "10px",
                    borderRadius: "10px",
                  }}
                  readOnly
                />
              </div>
            </>
          )}

          <div
            style={{ marginTop: "15px", textAlign: "center", display: "flex" }}
          >
            <button
              className={styles.continueButton}
              onClick={() => setFarmerDialogOpen(false)}
            >
              Cancel
            </button>
            <button
              className={styles.continueButton}
              onClick={() => {
                let updated = [...farmerDetails];
                if (farmerEditIndex !== null) {
                  updated[farmerEditIndex] = farmerEntry;
                } else {
                  updated.push(farmerEntry);
                }
                setFarmerDetails(updated);
                setFarmerDialogOpen(false);
              }}
              style={{ marginRight: "" }}
            >
              {farmerEditIndex !== null ? "Save" : "Add"}
            </button>
          </div>
        </div>
      )}

      {visitorDialogOpen && (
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
            width: "400px",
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
            {visitorEditIndex !== null ? "Edit Entry" : "Add Entry"}
          </h2>

          <div className={styles.formItem}>
            <label>Name:</label>
            <input
              type="text"
              value={visitorEntry.name}
              onChange={(e) =>
                setVisitorEntry({ ...visitorEntry, name: e.target.value })
              }
              placeholder="Enter Name"
            />
          </div>

          <div className={styles.formItem}>
            <label>Mobile No.:</label>
            <input
              type="number"
              value={visitorEntry.mobile}
              onChange={(e) =>
                setVisitorEntry({
                  ...visitorEntry,
                  mobile: e.target.value,
                })
              }
              placeholder="Enter Mobile No."
            />
          </div>

          <div className={styles.formItem}>
            <label>Date:</label>
            <input
              type="date"
              value={visitorEntry.date}
              onChange={(e) =>
                setVisitorEntry({
                  ...visitorEntry,
                  date: e.target.value,
                })
              }
            />
          </div>
          <div className={styles.formItem}>
            <label>Location:</label>
            <input
              type="text"
              value={visitorEntry.location}
              onChange={(e) =>
                setVisitorEntry({
                  ...visitorEntry,
                  location: e.target.value,
                })
              }
              placeholder="Enter Location."
            />
          </div>

          <div>
            <label style={{ color: "rgb(30, 15, 165)", fontWeight: "bold" }}>
              Purpose:
            </label>
            <div>
              <label style={{ color: "rgb(30, 15, 165)" }}>
                <input
                  type="radio"
                  name="purpose"
                  value="Guidance"
                  checked={visitorEntry.purpose === "Guidance"}
                  onChange={(e) =>
                    setVisitorEntry({
                      ...visitorEntry,
                      purpose: e.target.value,
                    })
                  }
                  style={{ color: "rgb(30, 15, 165)" }}
                />
                Guidance
              </label>

              <label style={{ marginLeft: "15px", color: "rgb(30, 15, 165)" }}>
                <input
                  type="radio"
                  name="purpose"
                  value="OfficeWork"
                  checked={visitorEntry.purpose === "OfficeWork"}
                  onChange={(e) =>
                    setVisitorEntry({
                      ...visitorEntry,
                      purpose: e.target.value,
                    })
                  }
                  style={{ color: "rgb(30, 15, 165)" }}
                />
                Office Work
              </label>

              <label style={{ marginLeft: "15px", color: "rgb(30, 15, 165)" }}>
                <input
                  type="radio"
                  name="purpose"
                  value="Others"
                  checked={visitorEntry.purpose === "Others"}
                  onChange={(e) =>
                    setVisitorEntry({
                      ...visitorEntry,
                      purpose: e.target.value,
                      customPurpose: "",
                    })
                  }
                />
                Others
              </label>

              {visitorEntry.purpose === "Others" && (
                <input
                  type="text"
                  placeholder="Enter purpose"
                  value={visitorEntry.customPurpose || ""}
                  onChange={(e) =>
                    setVisitorEntry({
                      ...visitorEntry,
                      customPurpose: e.target.value,
                    })
                  }
                  style={{
                    border: "2px solid orangered",
                    height: "30px",
                    borderRadius: "5px",
                    width: "318px",
                  }}
                />
              )}
            </div>
          </div>

          <div
            style={{ marginTop: "15px", textAlign: "center", display: "flex" }}
          >
            <button
              className={styles.continueButton}
              onClick={() => setVisitorDialogOpen(false)}
            >
              Cancel
            </button>
            <button
              className={styles.continueButton}
              onClick={() => {
                let updated = [...visitorDetails];
                const finalEntry = {
                  ...visitorEntry,
                  purpose:
                    visitorEntry.purpose === "Others"
                      ? visitorEntry.customPurpose
                      : visitorEntry.purpose,
                };

                if (visitorEditIndex !== null) {
                  updated[visitorEditIndex] = finalEntry;
                } else {
                  updated.push(finalEntry);
                }
                setVisitorDetails(updated);
                setVisitorDialogOpen(false);
              }}
            >
              {visitorEditIndex !== null ? "Save" : "Add"}
            </button>
          </div>
        </div>
      )}


        <ScrollToggleButton containerRef={containerRef} /> 
    </>
  );
};

export default Service;
