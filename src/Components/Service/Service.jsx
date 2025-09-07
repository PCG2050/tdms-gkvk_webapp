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
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const Service = ({ formData: initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState(initialData);
  const { control } = useForm();
  const navigate = useNavigate();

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

  const ServiceCategoryOptions = [
    { value: "Analysis", label: "Analysis" },
    { value: "FarmProduce", label: "Farm Produce" },
    { value: "TechnologyProductProduce", label: "Technology Product/Produce" },
    { value: "Accomodation", label: "Accomodation(Hostel)" },
    { value: "Others", label: "Others" },
  ];

  const ThemeCategoryOptions = [
    { value: "Soil", label: "Soil" },
    { value: "Water", label: "Water" },
    { value: "Compost", label: "Compost" },
    { value: "PlantAndNutrient", label: "Plant And Nutrient" },
    { value: "PlantingMaterial", label: "Planting Material" },
    { value: "Seeds", label: "Seeds" },
    { value: "SeedKit", label: "SeedKit" },
    { value: "Seedlings", label: "Seedlings" },
    { value: "Samplings", label: "Samplings" },
    { value: "BioAgents", label: "BioAgents" },
    { value: "BioFertilizer", label: "Bio Fertilizer" },
    { value: "MicroNutrient", label: "Micro Nutrient" },
    { value: "LiveStock", label: "Patents" },
    { value: "Equipments", label: "Equipments" },
    { value: "VermiCompost", label: "VermiCompost" },
    { value: "EarthWarm", label: "EarthWarm" },
    { value: "Azolla", label: "Azolla" },
    { value: "BakeryProducts", label: "Bakery Products" },
    { value: "ValueAddedProducts", label: "Value Added Products" },
    { value: "Others", label: "Others" },
  ];

  const FundOrGrantOptions = [
    { value: "Project", label: "Project" },
    { value: "RevolvingFund", label: "Revolving Fund" },
    { value: "GoK", label: "GoK" },
    { value: "GoL", label: "GoL" },
    { value: "NHM", label: "NHM" },
    { value: "ICARSponsored", label: "ICARSponsored" },
    { value: "Others", label: "Others" },
  ];

  const QuantityOptions = [
    { value: "Number", label: "Number" },
    { value: "Kilogram", label: "Kilogram" },
    { value: "Liter", label: "Liter" },
  ];

  const VisitorOptions = [
    { value: "Scientist", label: "Scientist" },
    { value: "Officer", label: "Officer" },
    { value: "Administrator", label: "Dist.Administrator" },
    { value: "PeopleRepresentative", label: "People Representative" },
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
    setHostelEntry({
      date: "",
      male_scst: 0,
      male_gen: 0,
      female_scst: 0,
      female_gen: 0,
      village: "",
      daysStayed: "",
      purpose: "",
      amountGenerated: 0,
      submittedAt: new Date().toLocaleDateString(),
    });
  };

  // Delete entry
  const handleDelete = (index) => {
    const updated = formData.extensions.filter((_, i) => i !== index);
    setFormData({ ...formData, extensions: updated });
  };

  const [hostelEntry, setHostelEntry] = useState({
    date: "",
    male_scst: 0,
    male_gen: 0,
    female_scst: 0,
    female_gen: 0,
    daysStayed: "",
    purpose: "",
    amountGenerated: 0,
    submittedAt: new Date().toLocaleDateString(),
  });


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
      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div className={styles.whiteBackground}>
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

                {/* ✅ Conditional Rendering */}
                {formData.category === "Accomodation" ? (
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
                              className={`${styles.addbtn} ${activeSection === "table6"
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
                                <th colSpan="2">Male</th>
                                <th colSpan="2">Female</th>
                                <th rowSpan="2">Total</th>
                                <th rowSpan="2">No. of Days Stayed</th>
                                <th rowSpan="2">Purpose</th>
                                <th rowSpan="2">Amount Generated (Rs.)</th>
                                <th rowSpan="2">Submitted Date</th>
                                <th rowSpan="2">Actions</th>
                              </tr>
                              <tr>
                                <th>SC/ST</th>
                                <th>Gen</th>
                                <th>SC/ST</th>
                                <th>Gen</th>
                              </tr>
                            </thead>
                            <tbody>
                              {savedData.table6.length > 0 ? (
                                savedData.table6.map((item, index) => (
                                  <tr key={index}>
                                    <td>{item.date || "-"}</td>
                                    <td>{item.male_scst || 0}</td>
                                    <td>{item.male_gen || 0}</td>
                                    <td>{item.female_scst || 0}</td>
                                    <td>{item.female_gen || 0}</td>
                                    <td>
                                      {(item.male_scst || 0) +
                                        (item.male_gen || 0) +
                                        (item.female_scst || 0) +
                                        (item.female_gen || 0)}
                                    </td>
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
                                    colSpan={11}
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

                          <div className={styles.formGroup11}>
                            <div className={styles.formItemNumber}>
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
                                <div className={styles.formItem}>
                                  <label>SC/ST</label>
                                  <NumberField
                                    value={hostelEntry.male_scst || 0}
                                    onChange={(val) =>
                                      setHostelEntry({
                                        ...hostelEntry,
                                        male_scst: val,
                                      })
                                    }
                                    className={styles.numberInput}
                                  />
                                </div>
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

                              <strong style={{ color: "rgb(30, 15, 165)" }}>
                                Female
                              </strong>
                              <div style={{ display: "flex", gap: "15px" }}>
                                <div className={styles.formItem}>
                                  <label>SC/ST</label>
                                  <NumberField
                                    value={hostelEntry.female_scst || 0}
                                    onChange={(val) =>
                                      setHostelEntry({
                                        ...hostelEntry,
                                        female_scst: val,
                                      })
                                    }
                                  />
                                </div>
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

                          <div className={styles.formGroup1}>
                            <div className={styles.formItemNumber}>
                              <div className={styles.formItem}>
                                <label>No. of days stayed in Hostel</label>

                                <NumberField
                                  value={hostelEntry.daysStayed || ""}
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
                                setHostelEntry({
                                  date: "",
                                  male_scst: 0,
                                  male_gen: 0,
                                  female_scst: 0,
                                  female_gen: 0,
                                  daysStayed: "",
                                  purpose: "",
                                  amountGenerated: 0,
                                  submittedAt: new Date().toLocaleDateString(),
                                });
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
                ) : (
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
                                setFormData({ ...formData, theme: opt.value })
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
                          setFormData({ ...formData, otherThemeCategory: val })
                        }
                        className={styles.formItem1}
                      />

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
                        <label>Quantity:</label>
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
                        <label>Funds Generated:</label>
                        <input
                          type="number"
                          value={formData.fundsGenerated || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fundsGenerated: e.target.value,
                            })
                          }
                          placeholder=" Enter Funds"
                        />
                      </div>
                    </div>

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
                            <label>Visitors to KVK:</label>
                            <Controller
                              name="VisitorKVK"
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
                          <div className={styles.formItem}>
                            <label>Name of Visitor:</label>
                            <input
                              type="text"
                              value={formData.visitorName || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  visitorName: e.target.value,
                                })
                              }
                              placeholder=" Enter name of visitor"
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Date:</label>
                            <input
                              type="date"
                              value={formData.visitorDate || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  visitorDate: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Purpose:</label>
                            <input
                              type="text"
                              value={formData.visitorPurpose || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  visitorPurpose: e.target.value,
                                })
                              }
                              placeholder=" Enter purpose"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Farmer visit Section */}
                    <div className={styles.borderFields}>
                      <div className={styles.tabContent}>
                        <label
                          style={{
                            color: "rgb(30, 15, 165)",
                            fontSize: "24px",
                            fontWeight: "bold",
                          }}
                        >
                          Farmer visit to KVK for Guidance
                        </label>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItemNumber}>
                            <div className={styles.formItem}>
                              <label>Male SC/ST</label>
                              <NumberField
                                value={formData.malescst || 0}
                                onChange={(val) =>
                                  setFormData({ ...formData, malescst: val })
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
                                value={formData.malegen || 0}
                                onChange={(val) =>
                                  setFormData({ ...formData, malegen: val })
                                }
                                min={0}
                                step={1}
                              />
                            </div>
                          </div>
                          <div className={styles.formItemNumber}>
                            <div className={styles.formItem}>
                              <label>Female SC/ST</label>
                              <NumberField
                                value={formData.femalescst || 0}
                                onChange={(val) =>
                                  setFormData({ ...formData, femalescst: val })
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
                                value={formData.femalegen || 0}
                                onChange={(val) =>
                                  setFormData({ ...formData, femalegen: val })
                                }
                                min={0}
                                step={1}
                              />
                            </div>
                          </div>
                          <div className={styles.totalField}>
                            <label
                              style={{
                                fontWeight: "bold",
                                marginBottom: "5px",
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
                                (formData.malescst || 0) +
                                (formData.malegen || 0) +
                                (formData.femalescst || 0) +
                                (formData.femalegen || 0)
                              }
                              style={{
                                border: "1px solid #ce5d13",
                                padding: "10px",
                                borderRadius: "10px",
                              }}
                              readOnly
                            />
                          </div>
                        </div>
                      </div>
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

      {showScrollButtons && (
        <div className={styles.scrollButtons}>
          <button onClick={scrollToTop}>
            <FaArrowUp />
          </button>
          <button onClick={scrollToBottom}>
            <FaArrowDown />
          </button>
        </div>
      )}
    </>
  );
};

export default Service;
