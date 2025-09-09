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
import { FaArrowUp, FaArrowDown,FaArrowLeft } from "react-icons/fa";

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
    {
      value: "TrainingHallRented",
      label: "Training Hall/Conference Hall Rented",
    },
    { value: "Others", label: "Others" },
  ];

  const ThemeCategoryOptions = [
    { value: "Soil", label: "Soil" },
    { value: "Water", label: "Water" },
    { value: "Compost", label: "Compost" },
    { value: "Plant", label: "Plant" },
    { value: "PlantAndNutrient", label: "Plant And Nutrient" },
    { value: "PlantingMaterial", label: "Planting Material" },
    { value: "Seeds", label: "Seeds" },
    { value: "SeedKit", label: "SeedKit" },
    { value: "Seedlings", label: "Seedlings" },
    { value: "Samplings", label: "Samplings" },
    { value: "BioFertilizer", label: "Bio Fertilizer" },
    { value: "MicroNutrient", label: "Micro Nutrient" },

    { value: "FodderSlips", label: "Fodder Slips/Cutting(Nos./Kg)" },
    { value: "FodderSeeds", label: "Fodder Seeds(Kgs)" },
    { value: "Earthworm", label: "Earthworm(Kgs)" },
    { value: "Azolla", label: "Azolla(Kg)" },
    { value: "VermiCompost", label: "Vermi Compost(Kg)" },

    { value: "BioAgents", label: "BioAgents" },
    { value: "MicroNutrientMixtureKg", label: "MicroNutrient Mixture(Kg)" },
    { value: "LiveStock", label: "Live Stock(Nos.)" },
    { value: "Equipment", label: "Equipment(Nos.)" },
    { value: "ValueAddedProducts", label: "Value Added Products" },
    { value: "OtherAgarabhathi", label: "Any Other:Agarabathi" },
    { value: "BakeryProducts", label: "Bakery Products" },
    {
      value: "Millets",
      label: "Millets processed at KVK milltes processing unit",
    },
    { value: "FarmProduce", label: "Farm produce(kg/No.)" },
    { value: "Anyother", label: "Any Others" },
    { value: "Others", label: "Others" },
  ];
  const BioAgentsOptions = [
    { value: "Pseudomanas", label: "Pseudomanas (Kgs.)" },
    { value: "Trichoderma", label: "Trichoderma (Kgs.)" },
    { value: "AMCliquid", label: "AMC liquid (ltrs.)" },
    { value: "AMCpowder", label: "AMC powder (Kgs.)" },
    { value: "WasteDiscomposer", label: "Waste Discomposer (Nos.)" },
    { value: "Paecilomyces", label: "Paecilomyces (ltrs)" },
    { value: "Azospirillum", label: "Azospirillum (Kgs.)" },
    { value: "Metarhizium", label: "Metarhizium (ltrs)" },
    { value: "Rhizobium", label: "Rhizobium (Kgs.)" },
    { value: "Verticillium", label: "Verticillium (ltrs.)" },
    { value: "NeemSoap", label: "Neem Soap (kgs)" },
    { value: "MCLiquid", label: "MC Liquid (Spray) (ltr)" },
    { value: "MCSolid", label: "MC Solid (kgs)" },
    { value: "Sagarikabucket", label: "Sagarika bucket (10 kgs) (Nos.)" },
    { value: "PSB", label: "PSB (Kgs.)" },
    { value: "WasteDecomposer", label: "Waste decomposer" },
    { value: "MTSolid", label: "MT Solid" },
    { value: "Compostculture", label: "Compost culture (Kgs.)" },
    { value: "PMSolid", label: "PM Solid" },
    { value: "BVsoild", label: "BV soild" },
    {
      value: "Potassiumsoliblizing ",
      label: "KSB (kg) Potassium soliblizing ",
    },
    { value: "Bacteria", label: "Bacteria" },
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

  const MicroNutrientsOptions = [
    { value: "VegetableSpecial", label: "Vegetable Special" },
    { value: "BananaSpecial", label: "Banana Special" },
    { value: "GingerSpecial", label: "Ginger Special" },
    { value: "MangoSpecial", label: "Mango Special" },
    { value: "TurmericBooster", label: "Turmeric Booster" },
    { value: "microbialConsortia", label: "microbial consortia" },
    { value: "RoseMixture", label: "Rose mixture" },
    { value: "Gingerrich", label: "Ginger rich" },
    { value: "Sagarika", label: "Sagarika (1/2 ltr)" },
    { value: "PepperSpecial", label: "Pepper Special" },
    { value: "ArecaSpecial", label: "Areca Special" },
    { value: "Lemonspecial", label: "Lemon special" },
    { value: "Neemspecial", label: "Neem special" },
  ];

  const LiveStockOptions = [
    { value: "Milk", label: "Milk (ltrs)" },
    { value: "quaijgabirds", label: "quaijga birds" },
    { value: "Chicks", label: "Chicks" },
    { value: "Pigpiglets", label: "Pig/piglets" },
    { value: "Tilapiafish", label: "Tilapia fish" },
    { value: "Sheep", label: "Sheep" },
    { value: "Goat", label: "Goat" },
    { value: "Egg", label: "Egg" },
    { value: "Ginifoul", label: "Ginifoul" },
    { value: "Rabbit", label: "Rabbit" },
    { value: "Cow", label: "Cow" },
  ];

  const EquipmentsOptions = [
    { value: "Mangoharvester", label: "Mango harvester" },
    { value: "Cycleweeder", label: "Cycle weeder" },
    { value: "Tendercoconutopener", label: "Tender coconut opener" },
  ];

  const ValueAddedProductsOptions = [
    { value: "Honey", label: "Honey (kg)" },
    { value: "Ragimalt", label: "Ragi malt" },
    { value: "Carrot", label: "Carrot" },
    { value: "Gramaveeta", label: "Gramaveeta (Nos.)" },
    { value: "Bananafruit", label: "Banana fruit (kg)" },
    { value: "RasaBalekandu", label: "Rasa Bale kandu(Nos.)" },
    { value: "Coffeepowder", label: "Coffee powder(kg)" },
    { value: "Samemilling", label: "Same milling" },
    { value: "KorandaPickle", label: "Koranda Pickle" },
    { value: "VegetableKIT", label: "Vegetable KIT" },
    { value: "Ragibasedproducts", label: "Ragi based products (Kgs)" },
    {
      value: "Nutririchflaxseedladoos",
      label: "Nutri rich flax seed ladoos (Kgs)",
    },
    { value: "Milletbasedproducts", label: "Millet based products (Kgs)" },
    { value: "Tastypalakbites", label: "Tasty palak bites" },
  ];

  const otherAgarabhathiOptions = [
    { value: "Mulberryleaves", label: "Mulberry leaves (Kgs)" },
    { value: "Nallikayicandy", label: "Nallikayi candy (g)" },
    { value: "Honeybox", label: "Honey box (No)" },
    { value: "coconutsafetybelt", label: "coconut safety belt (No)" },
    { value: "coconutclimbermachine", label: "coconut climber machine" },
    { value: "Cocoons", label: "Cocoons(Kgs)" },
  ];

  const BakeryProductsOptions = [
    { value: "Bread", label: "Bread (Nos)" },
    { value: "Bun", label: "Bun (Nos)" },
    { value: "Biscuits/Rich Biscuits", label: "Biscuits/Rich Biscuits (Kgs)" },
    { value: "CakesRichcupcakes", label: "Cakes/Rich cupcakes (Nos)" },
    { value: "CakesRichcakes", label: "Cakes/Rich cakes (Kgs)" },
    { value: "Specialproducts", label: "Special products (Nos)" },
  ];

  const MilletsProductsOptions = [
    { value: "Korale", label: "Korale(kg.)" },
    { value: "Haraka", label: "Haraka (kg.)" },
    { value: "Saame", label: "Saame (kg.)" },
    { value: "Navane", label: "Navane (kg.)" },
    { value: "Ragi", label: "Ragi (Kg.)" },
    { value: "Odhalu", label: "Odhalu (Kg.)" },
    { value: "Baragu", label: "Baragu (Kg.)" },
  ];

  const FarmProduceOptions = [
    { value: "Paddy", label: "Paddy" },
    { value: "Potatosaplings", label: "Potato saplings (Nos.)" },
    { value: "Rawbanana", label: "Raw banana" },
    { value: "Custardapple", label: "Custard apple" },
    { value: "borax", label: "borax" },
    { value: "Tendorcoconut", label: "Tendor coconut" },
    { value: "Sapota", label: "Sapota" },
    { value: "Coconut", label: "Coconut" },
    { value: "Jackfruit", label: "Jack fruit (kgs)" },
    { value: "Greenleave", label: "Green leave vegatables (Bundles)" },
    { value: "Guavafruits", label: "Guava fruits" },
    { value: "Mangofruits", label: "Mango fruits" },
    { value: "Mashroom", label: "Mashroom (Kgs)" },
    { value: "leafvegetable", label: "leaf vegetable" },
    { value: "Amla", label: "Amla" },
    { value: "Hogpalms", label: "Hog palms (Amate)(Kgs)" },
    { value: "Starfruit", label: "Star fruit (Kgs)" },
    { value: "Jamoonfruit", label: "Jamoon fruit (Kgs)" },
    { value: "Drumstick", label: "Drumstick (Kgs)" },
    { value: "Papayafruit", label: "Papaya fruit (kg)" },
    { value: "BaleKnadu", label: "Bale Knadu (Nos.)" },
    { value: "Beetroot", label: "Beetroot" },
    { value: "Radish", label: "Radish" },
    { value: "Turmeric", label: "Turmeric (Kgs.)" },
    { value: "Nimbicuttigs", label: "Nimbi cuttigs (Nos.)" },
    { value: "SilkCocoon", label: "Silk Cocoon" },
    { value: "Ragibulk", label: "Ragi bulk (kg)" },
    { value: "Reshmegudu", label: "Reshme gudu (kg)" },
    { value: "Maize", label: "Maize (kg)" },
    { value: "Cashewnut", label: "Cashew nut (Kg)" },
    { value: "Erejala", label: "Erejala (ltr)" },
    { value: "Cardamom", label: "Cardamom suckers-Nellani green gold (Nos)" },
    { value: "DragonFruit", label: "Dragon Fruit" },
    { value: "Lavancha", label: "Lavancha" },
  ];

  const AnyOtherOptions = [
    { value: "Flowers", label: "Flowers(Kgs)" },
    { value: "Pongamiacake", label: "Pongamia cake" },
    { value: "Tomato", label: "Tomato" },
    { value: "Brinjal", label: "Brinjal" },
    { value: "coconutnuts", label: "coconut nuts" },
    { value: "Turmericrhizomes", label: "Turmeric rhizomes" },
    { value: "cauliflower", label: "cauliflower" },
    { value: "Brocoli", label: "Brocoli" },
    { value: "SiridhanyaHealthMix", label: "Siridhanya Health Mix (Kg)" },
    {
      value: "Krishibelegalasudharithabesaya ",
      label: "Krishi belegala sudharitha besaya ",
    },
    { value: "paddhthigalu", label: "paddhthigalu" },
    { value: "Jackfuritbyrachandra", label: "Jack furit byrachandra" },
    { value: "JackfuritVietnam", label: "Jack furit Vietnam" },
    { value: "Rajmudihappala", label: "Rajmudi happala" },
    { value: "Rajmudirice", label: "Rajmudi rice" },
    { value: "Sweetcorn", label: "Sweet corn (Nos.)" },
    { value: "GreenChilli", label: "Green Chilli (Kgs)" },
    { value: "Ragistraw", label: "Ragi straw (kgs)" },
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

  // Farmer Details Table
  const [farmerDetails, setFarmerDetails] = useState([]);
  const [farmerEntry, setFarmerEntry] = useState({
    name: "",
    mobile: "",
    location: "",
    submittedDate: new Date().toLocaleDateString(),
  });
  const [farmerDialogOpen, setFarmerDialogOpen] = useState(false);
  const [farmerEditIndex, setFarmerEditIndex] = useState(null);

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
          <button onClick={() => navigate("/mainLayout")} className={styles.landingBack}>
              <FaArrowLeft /> Back
            </button>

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
                )}

                {formData.category !== "TrainingHallRented" &&
                  formData.category !== "Accomodation" && (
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
                            setFormData({
                              ...formData,
                              otherThemeCategory: val,
                            })
                          }
                          className={styles.formItem1}
                        />

                        {formData.theme && (
                          <div className={styles.formItem}>
                            <label>Name:</label>
                            <input
                              type="text"
                              value={formData.Themename || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  Themename: e.target.value,
                                })
                              }
                              placeholder="Enter Name"
                              className={styles.textInput}
                            />
                          </div>
                        )}

                        {formData.theme == "BioAgents" && (
                          <div className={styles.formItem}>
                            <label>BioAgents:</label>
                            <Controller
                              name="bioAgents"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={BioAgentsOptions}
                                  value={
                                    BioAgentsOptions.find(
                                      (opt) => opt.value === formData.bioAgents
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      bioAgents: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "MicroNutrientMixtureKg" && (
                          <div className={styles.formItem}>
                            <label>MicroNutrient Mixture(Kgs):</label>
                            <Controller
                              name="micronutrientKg"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={MicroNutrientsOptions}
                                  value={
                                    MicroNutrientsOptions.find(
                                      (opt) =>
                                        opt.value === formData.micronutrientKg
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      micronutrientKg: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "LiveStock" && (
                          <div className={styles.formItem}>
                            <label>Live Stock(Nos.):</label>
                            <Controller
                              name="livestock"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={LiveStockOptions}
                                  value={
                                    LiveStockOptions.find(
                                      (opt) => opt.value === formData.livestock
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      livestock: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "Equipment" && (
                          <div className={styles.formItem}>
                            <label>Equipments (Nos.):</label>
                            <Controller
                              name="Equipment"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={EquipmentsOptions}
                                  value={
                                    EquipmentsOptions.find(
                                      (opt) => opt.value === formData.Equipment
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      Equipment: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "ValueAddedProducts" && (
                          <div className={styles.formItem}>
                            <label>Value added Products:</label>
                            <Controller
                              name="ValueAddedProducts"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={ValueAddedProductsOptions}
                                  value={
                                    ValueAddedProductsOptions.find(
                                      (opt) =>
                                        opt.value ===
                                        formData.ValueAddedProducts
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      ValueAddedProducts: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "OtherAgarabhathi" && (
                          <div className={styles.formItem}>
                            <label>Any Others: Agarabathi:</label>
                            <Controller
                              name="otherAgarabhathiProduts"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={otherAgarabhathiOptions}
                                  value={
                                    otherAgarabhathiOptions.find(
                                      (opt) =>
                                        opt.value ===
                                        formData.otherAgarabhathiProduts
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      otherAgarabhathiProduts: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "BakeryProducts" && (
                          <div className={styles.formItem}>
                            <label>Bakery products:</label>
                            <Controller
                              name="BakeryProductss"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={BakeryProductsOptions}
                                  value={
                                    BakeryProductsOptions.find(
                                      (opt) =>
                                        opt.value === formData.BakeryProductss
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      BakeryProductss: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "Millets" && (
                          <div className={styles.formItem}>
                            <label>Millets:</label>
                            <Controller
                              name="MilletsProducts"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={MilletsProductsOptions}
                                  value={
                                    MilletsProductsOptions.find(
                                      (opt) =>
                                        opt.value === formData.MilletsProducts
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      MilletsProducts: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "FarmProduce" && (
                          <div className={styles.formItem}>
                            <label>Farm produce:</label>
                            <Controller
                              name="FarmProduceProducts"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={FarmProduceOptions}
                                  value={
                                    FarmProduceOptions.find(
                                      (opt) =>
                                        opt.value ===
                                        formData.FarmProduceProducts
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      FarmProduceProducts: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
                        )}

                        {formData.theme == "Anyother" && (
                          <div className={styles.formItem}>
                            <label>Any Others:</label>
                            <Controller
                              name="AnyOtherProducts"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={AnyOtherOptions}
                                  value={
                                    AnyOtherOptions.find(
                                      (opt) =>
                                        opt.value === formData.AnyOtherProducts
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      AnyOtherProducts: opt.value,
                                    })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                />
                              )}
                            />
                          </div>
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
                          <label>Founds Generated</label>
                          <NumberField
                            value={hostelEntry.fundsgenerated || 0}
                            onChange={(val) =>
                              setHostelEntry({
                                ...hostelEntry,
                                fundsgenerated: val,
                              })
                            }
                            className={styles.numberInput}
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
                                        (opt) =>
                                          opt.value === formData.visitorKVK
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
                              <label>Location:</label>
                              <input
                                type="text"
                                value={formData.visitorlocation || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    visitorlocation: e.target.value,
                                  })
                                }
                                placeholder=" Enter Location of visitor"
                              />
                            </div>

                            <div className={styles.formItem}>
                              <label>Phone No.:</label>
                              <input
                                type="number"
                                value={formData.visitorPhoneNo || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    visitorPhoneNo: e.target.value,
                                  })
                                }
                                placeholder=" Enter Phone no. of visitor"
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
                                    setFormData({
                                      ...formData,
                                      femalescst: val,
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

                          <div className={styles.tabContent}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              textalign:"center",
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
                                Farmer Details
                              </label>

                              <button
                                type="button"
                                className={styles.addbtn}
                                onClick={() => {
                                  setFarmerEntry({
                                    name: "",
                                    mobile: "",
                                    location: "",
                                    submittedDate:
                                      new Date().toLocaleDateString(),
                                  });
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
                                    <th>Sl. No</th>
                                    <th>Name</th>
                                    <th>Mobile No.</th>
                                    <th>Location</th>
                                    <th>Submitted Date</th>
                                    <th>Action</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {farmerDetails.length > 0 ? (
                                    farmerDetails.map((item, index) => (
                                      <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.mobile}</td>
                                        <td>{item.location}</td>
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
                                      <td
                                        colSpan="6"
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
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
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
              placeholder="Enter location"
            />
          </div>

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
