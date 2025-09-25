import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "/src/Styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from "../../Layouts/OtherTextField";
import NumberField from "../../Layouts/NumberField";
import { FaTimes } from "react-icons/fa";
import UploadPhoto from "../../Layouts/UploadPhoto";
import DecimalNumber from "../../Layouts/DecimalNumber";
import RequiredLabel from "../../Layouts/RequiredLabel"
import TextField from "../../Layouts/TextField";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";
import UploadVideo from "../../Layouts/UploadVideo";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ProgramDetails = ({ formData = {}, setFormData }) => {
  const { control, register, watch } = useForm();
  const location = useLocation();

  const { institute } = useContext(LoginUserContext);
  const [year, setYear] = useState();
  const calculateDuration = (start, end) => {
    if (!start || !end) return "";

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (isNaN(startDate) || isNaN(endDate) || endDate < startDate) return "";

    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} day(s)`;
  };

  const TrainingModeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "OffCampus", label: "OffCampus" },
    { value: "Offline", label: "Offline" },
    { value: "OnCampus", label: "OnCampus" },
    { value: "Online", label: "Online" },

  ];

  const TypeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Aracicide", label: "Aracicide" },
    { value: "Biofuel", label: "Biofuel" },
    { value: "Biofertilizer", label: "Biofertilizer" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "Compost", label: "Compost" },
    { value: "Equipments", label: "Equipments" },
    { value: "Extension Work", label: "Extension Work" },
    { value: "Fertilizer", label: "Fertilizer" },
    { value: "Form Trials Conducted", label: "Form Trials Conducted" },
    { value: "Fungicide", label: "Fungicide" },
    { value: "Herbicide", label: "Herbicide" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "Insecticide", label: "Insecticide" },
    { value: "Not Applicable", label: "Not Applicable" },

    { value: "PD", label: "PD" },
    { value: "Paid Course", label: "Paid Course" },
    { value: "Plant", label: "Plant" },
    { value: "Pesticide", label: "Pesticide" },
    { value: "SAC", label: "SAC" },
    { value: "Samethi(South)", label: "Samethi(South)" },
    { value: "Seed germination", label: "Seed Germination" },
    { value: "Seed pathogen", label: "Seed Pathogen" },
    { value: "Skill Development", label: "Skill Development " },
    { value: "Soil", label: "Soil" },
    { value: "Variety", label: "Variety" },
    { value: "Vocational", label: "Vocational" },
    { value: "Water", label: "Water" },
    { value: "Other", label: "Other" },
  ];


  const categoryToTypeMap = {
    meeting: [

      "SAC",
      "PD"
    ],
    TestingTrials: [

      "Aracicide",
      "Biofuel",
      "Biofertilizer",
      "Compost",
      "Equipments",
      "Extension Work",
      "Fertilizer",
      "Form Trials Conducted",
      "Fungicide",
      "Herbicide",
      "Hybrid",
      "Insecticide",

      "Plant",
      "Pesticide",
      "Seed germination",
      "Seed pathogen",
      "Soil",
      "Variety",
      "Water",

    ]

  }

  const SubTypeOptions = [

    { value: "Select", label: "--Select--" },
    { value: "Regular", label: "Regular" },
    { value: "SAGY", label: "SAGY" },
    { value: "UAS", label: "UAS" },
  ];

  const ThematicAreaOptions = [
    { value: "Select", label: "--Select--" },
    { value: "AC and ABC", label: "AC and ABC" },
    { value: "Agriculture Farming Maintainance", label: "Agriculture Farming Maintainance" },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Animal Health", label: "Animal Health" },
    { value: "ARYA", label: "ARYA" },
    { value: "ASCI", label: "ASCI" },
    { value: "Bee Keeping", label: "Bee Keeping" },
    { value: "CCINM", label: "CCINM" },
    { value: "DAESI", label: "DAESI" },
    { value: "Diagnostic field visit", label: "Diagnostic Field Visit" },

    { value: "FOCT", label: "FOCT" },
    { value: "Human health", label: "Human Health" },
    { value: "IFS", label: "IFS" },
    { value: "Induction", label: "Induction" },
    { value: "Krushi Sakhi", label: "Krushi Sakhi" },
    { value: "MDP", label: "MDP" },
    { value: "Method demonstration", label: "Method demonstration" },
    { value: "NICRA", label: "NICRA" },
    { value: "one year diploma", label: "One Year Diploma" },
    { value: "Organic farming (Postal)", label: "Organic Farming (Postal)" },
    { value: "Organic farming", label: "Organic Farming" },
    { value: "Orientation", label: "Orientation" },

    { value: "Other mela's", label: "Other Mela's" },
    { value: "PGDA", label: "PGDA" },
    { value: "PGDAEM", label: "PGDAEM" },
    { value: "Result demonstration", label: "Result demonstration" },
    { value: "RSK visit", label: "RSK Visit" },
    { value: "SDC", label: "SDC" },
    { value: "Skill demonstration", label: "Skill demonstration" },
    { value: "Soil health", label: "Soil Health" },
    { value: "STRY", label: "STRY" },
    { value: "Village Adoptive Program", label: "Village Adoptive Program" },
    { value: "Other", label: "Other" },



  ];

  const categoryToThematicMap = {
    Demonstration: [
      "Select",
      "Method demonstration",
      "Result demonstration",
      "Skill demonstration"
    ],

  }

  const commonThematicValues = ["Select", "Other",];

  const ThemeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Agricultural Extension", label: "Agricultural Extension" },
    { value: "Agroforestry", label: "Agroforestry" },
    { value: "Capacity Building and Group Dynamics", label: "Capacity Building and Group Dynamics" },
    { value: "Crop Diversification", label: "Crop Diversification" },
    { value: "Crop Production", label: "Crop Production" },
    { value: "Entrepreneurship Development", label: "Entrepreneurship Development" },
    { value: "Farm Implements", label: "Farm Implements" },
    { value: "Fisheries", label: "Fisheries" },
    { value: "Flower", label: "Flower" },
    { value: "Fruits", label: "Fruits" },
    { value: "Information and Communication", label: "Information and Communication" },
    { value: "Livestock Production and Management", label: "Livestock Production and Management" },
    { value: "Market Lead Extension", label: "Market Lead Extension" },
    { value: "Medicinal and Aromatic Plants", label: "Medicinal and Aromatic Plants" },
    { value: "Natural Resource Management", label: "Natural Resource Management" },
    { value: "Nutrition Security", label: "Nutrition Security" },
    { value: "Ornamental Plants", label: "Ornamental Plants" },

    { value: "Plant Protection", label: "Plant Protection" },
    { value: "Plantation Crops", label: "Plantation Crops" },
    { value: "Problematic Soil Management", label: "Problematic Soil Management" },
    { value: "Processing and Value Addition", label: "Processing and Value Addition" },
    { value: "Production of Inputs at Site", label: "Production of Inputs at Site" },
    { value: "Soil Health & Fertility Management", label: "Soil Health & Fertility Management" },
    { value: "Species", label: "Species" },
    { value: "Tuber Crops", label: "Tuber Crops" },
    { value: "Vegetable Crops", label: "Vegetable Crops" },
    { value: "Women Empowerment", label: "Women Empowerment" },
    { value: "Other", label: "Other" },

  ];

  const EventOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Breast feeding week", label: "Breast Feeding Week" },
    { value: "Environmental day", label: "Environmental Day" },
    { value: "International women's day", label: "International Women's Day" },
    { value: "Kisan day", label: "Kisan Day" },
    { value: "National nutrition week", label: "National Nutrition Week" },

    { value: "Parthenium awareness week", label: "Parthenium Awareness Week" },
    { value: "Soil Health Day", label: "Soil Health Day" },
    { value: "Swatchhata abhiyana", label: "Swatchhata Abhiyana" },
    { value: "Women in agril day", label: "Women in Agril Day" },
    { value: "World food day", label: "World Food Day" },
    { value: "World water day", label: "World Water Day" },
    { value: "Other", label: "Other" },

  ];

  const collaborativeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Agriculture", label: "Agriculture" },
    { value: "Companies", label: "Companies" },
    { value: "DAH & VS", label: "DAH & VS" },
    { value: "EEI - Hyderabad", label: "EEI - Hyderabad" },
    { value: "ICR", label: "ICR" },
    { value: "Health Department", label: "Health Department" },
    { value: "KMF", label: "KMF" },
    { value: "KSDA", label: "KSDA" },
    { value: "Manage - Hyderabad", label: "Manage - Hyderabad" },
    { value: "NAAR - Hyderabad", label: "NAAR - Hyderabad" },
    { value: "NGO", label: "NGO" },
    { value: "Other", label: "Other" },
  ];

  const CollaborativeProgramsOptions = [
    { value: "Select", label: "--Select--" },
    { value: "ATMA activities ", label: "Atma Activities " },
    { value: "Bhoochetana ", label: "Bhoochetana " },
    { value: "Kharif Campaigns", label: "Kharif Campaigns" },
    { value: "Krishi Abhiyan", label: "Krishi Abhiyan" },
    { value: "Line Department", label: "Line Department" },

    { value: "Scientist", label: "Scientist" },
    { value: "Other", label: "Other" },

  ];

  const targetFarmersOptions = [
    { value: "Select", label: "--Select--" },
    { value: "FLD", label: "FLD" },
    { value: "OFT", label: "OFT" },
    { value: "Other", label: "Other" },
  ];

  const fieldDaysOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Crop", label: "Crop" },
    { value: "Variety", label: "Variety" },
    { value: "Technology", label: "Technology" },
    { value: "Other", label: "Other" },
  ];
  const categoryOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Awareness Programme", label: "Awareness Programme " },
    { value: "Brainstorming session", label: "Brainstorming Session " },
    { value: "Campaign", label: "Campaign " },
    { value: "Camps", label: "Camps " },
    { value: "Certificate Courses", label: "Certificate Courses" },
    { value: "Conclave", label: "Conclave " },
    { value: "Conference", label: "Conference " },
    { value: "Congress", label: "Congress " },
    { value: "Demonstration", label: "Demonstration " },
    { value: "Diploma courses", label: "Diploma Courses" },
    { value: "EDP", label: "EDP" },
    { value: "Educational tour", label: "Educational Tour " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "Extension Work / Activities", label: "Extension Work / Activities" },
    { value: "Exposure visit", label: "Exposure Visit" },
    { value: "FFS", label: "Farmer Field School(FFS)" },
    { value: "Field days", label: "Field Days " },
    { value: "FLD", label: "FLD" },
    { value: "Group discussion", label: "Group Discussion " },
    { value: "Important events/ days/ programs", label: "Important Events/ Days/ Programs " },
    { value: "meeting", label: "Meeting " },
    { value: "Mela's", label: "Mela's " },
    { value: "Nutri Garden", label: "Nutri Garden" },
    { value: "On Farm Testing(OFT)", label: "On Farm Testing(OFT)" },
    { value: "Orientation Programmes", label: "Orientation Programmes" },

    { value: "seminars", label: "Seminars " },
    { value: "Short term course", label: "Short Term Course" },
    { value: "Summer Special courses", label: "Summer Special Courses" },
    { value: "summer school", label: "Summer School " },
    { value: "symposia", label: "Symposia " },
    { value: "TestingTrials", label: "Testing / Trials" },
    { value: "training programmes", label: "Training Programmes " },
    { value: "Visits", label: "Visits " },
    { value: "Walkathon", label: "Walkathon " },
    { value: "winter school", label: "Winter School " },
    { value: "Workshops", label: "Workshops " },
    { value: "Other", label: "Other" },

  ];

  const blockedForAtic = [
    "On Farm Testing(OFT)", "EDP", "Nutri Garden", "TestingTrials", "FLD", "FFS",
    "seminars", "symposia", "TestingTrials", "Demonstration", "Walkathon", "Conclave",
    "Congress", "Campaign", "Exhibition", "Field days", "Mela's", "Group discussion",
    "Short term course", "Camps", "Summer Special courses", "Diploma courses",
  ];

  const blockedForIbtva = [
    "On Farm Testing(OFT)", "EDP", "Nutri Garden", "TestingTrials", "FLD", "FFS",
    "symposia", "Brainstorming session", "Walkathon", "Conclave", "Campaign", "Congress", "Field days", "Certificate Courses", "Diploma courses",
    "Short term course", "Summer Special courses", "Extension Work / Activities",
  ];

  const blockedForDeuEeuNaep = [
    "On Farm Testing(OFT)", "EDP", "Nutri Garden", "TestingTrials", "FLD", "FFS",
  ]



  const RegionOptions = [
    { value: "Select", label: "--Select--" },
    { value: "District", label: "District" },
    { value: "InterNational", label: "InterNational" },
    { value: "National", label: "National" },

    { value: "State", label: "State" },
    { value: "Regional", label: "Regional" },
    { value: "Other", label: "Others" },
  ];

  const FundOptions = [
    { value: "Select", label: "--Select--" },
    { value: "ATARE", label: "ATARE" },
    { value: "Central / State Governament", label: "Central / State Governament" },
    { value: "Companies", label: "Companies" },
    { value: "GOI", label: "GOI" },
    { value: "GOK", label: "GOK" },
    { value: "ICAR", label: "ICAR" },
    { value: "MNC", label: "MNC" },
    { value: "NGO", label: "NGO" },

    { value: "Private Company", label: "Private Company" },
    { value: "UAS", label: "UAS" },
    { value: "University", label: "University" },
    { value: "Other", label: "Other" },



  ];

  const ParticipatedFundOptions = [
    { value: "Select", label: "--Select--" },

    { value: "Fellowship", label: "Fellowship" },

    { value: "Project", label: "Project" },
    { value: "Self", label: "Self" },
    { value: "Sponsored", label: "Sponsored" },
    { value: "Travel Grants", label: "Travel Grants" },
    { value: "Other", label: "Other" },

  ];

  const StatusOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Completed", label: "Completed" },
    { value: "Ongoing", label: "Ongoing" },
    { value: "Planned", label: "Planned" },

  ];


  const projectSubCategoryOptions = [
    { value: "Select", label: "--Select--" },
    { value: "AICRP", label: "AICRP" },
    { value: "AICRP - voluntary center", label: "AICRP - Voluntary Center" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "Extension Work / Activities", label: "Extension Work / Activities" },
    { value: "GOI", label: "GOI" },
    { value: "GOK", label: "GOK" },
    { value: "ICAR", label: "ICAR" },
    { value: "ICAR-Adhoc", label: "ICAR-Adhoc" },
    { value: "ICAR-Emeritus", label: "ICAR-Emeritus" },

    { value: "RKVY", label: "RKVY" },
    { value: "University", label: "University" },
    { value: "Other", label: "Others" },

  ];


  const sourceInfoOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Extension work", label: "Extension Work" },

    { value: "Project", label: "Project" },
    { value: "Review articles", label: "Review Articles" },
    { value: "Student Research work", label: "Student Research work" },
    { value: "Other", label: "Others" },



  ];

  const participateOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Associate Leader", label: "Associate Leader" },
    { value: "Chairman", label: "Chairman" },
    { value: "Co-Chairman", label: "Co-Chairman" },
    { value: "Co-Ordinator", label: "Co-Ordinator" },
    { value: "Leader", label: "Leader" },
    { value: "Nodal Officer", label: "Nodal Officer" },

    { value: "Presenter", label: "Presenter" },
    { value: "Rapporteur", label: "Rapporteur" },
    { value: "Resource Person", label: "Resource Person" },
    { value: "Trainee", label: "Trainee" },
    { value: "Other", label: "Others" },


  ];

  const ProgramTypeOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Organized", label: "Organized" },
    { value: "Participated", label: "Participated" },
    { value: "Projects", label: "Projects" },

  ];

  const DistrictOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Bagalkote", label: "Bagalkote" },
    { value: "Ballari", label: "Ballari" },
    { value: "Belagavi", label: "Belagavi" },
    { value: "Bengaluru Rural", label: "Bengaluru Rural" },
    { value: "Bengaluru Urban", label: "Bengaluru Urban" },
    { value: "Bidar", label: "Bidar" },
    { value: "Chamarajanagar", label: "Chamarajanagar" },
    { value: "Chikkaballapur", label: "Chikkaballapur" },
    { value: "Chikkamagaluru", label: "Chikkamagaluru" },
    { value: "Chitradurga", label: "Chitradurga" },
    { value: "Dakshina Kannada", label: "Dakshina Kannada" },
    { value: "Davanagere", label: "Davanagere" },
    { value: "Dharwad", label: "Dharwad" },
    { value: "Gadag", label: "Gadag" },
    { value: "Hassan", label: "Hassan" },
    { value: "Kalaburagi", label: "Kalaburagi" },
    { value: "Kolar", label: "Kolar" },
    { value: "Kodagu", label: "Kodagu" },
    { value: "Koppal", label: "Koppal" },
    { value: "Mandya", label: "Mandya" },
    { value: "Mysuru", label: "Mysuru" },
    { value: "Ramanagara", label: "Ramanagara" },
    { value: "Raichur", label: "Raichur" },
    { value: "Shivamogga", label: "Shivamogga" },
    { value: "Tumakuru", label: "Tumakuru" },
    { value: "Udupi", label: "Udupi" },
    { value: "Uttara Kannada", label: "Uttara Kannada" },
    { value: "Vijayanagara", label: "Vijayanagara" },
    { value: "Yadgir", label: "Yadgir" },
    { value: "Other", label: "Other" },

  ];

  const filteredCategoryOptions =
    institute === "Agricultural Technology Information Centre (ATIC)"
      ? categoryOptions.filter(opt => !blockedForAtic.includes(opt.value))
      : institute === "Institute of Baking Technology and Value Addition(IBT & VA)"
        ? categoryOptions.filter(opt => !blockedForIbtva.includes(opt.value))
        : institute === "Extension Education Unit (EEU)"
          ? categoryOptions.filter(opt => !blockedForDeuEeuNaep.includes(opt.value))
          : institute === "National Agricultural Extension Project (NAEP)"
            ? categoryOptions.filter(opt => !blockedForDeuEeuNaep.includes(opt.value))
            : institute === "Agricultural Technology Information Centre (ATIC)"
              ? categoryOptions.filter(opt => !blockedForDeuEeuNaep.includes(opt.value))
              : categoryOptions;



  const getFilteredOptions = ({
    selectedCategory,
    categoryMapping,
    commonOptions,
    allOptions,
    institute
  }) => {
    let options = [];
    let removedOptions = [];

    if (categoryMapping[selectedCategory]) {
      // Category-specific mapped options + common
      const specificOptions = allOptions.filter((opt) =>
        categoryMapping[selectedCategory].includes(opt.value)
      );
      const commonOpts = allOptions.filter((opt) =>
        commonOptions.includes(opt.value)
      );
      options = [...specificOptions, ...commonOpts];
    } else {
      // Other categories → all except mapped ones, but include common
      const reservedValues = Object.values(categoryMapping).flat();
      options = allOptions.filter(
        (opt) => !reservedValues.includes(opt.value) || commonOptions.includes(opt.value)
      );
    }

    // Filter Samethi(South) based on institute
    if (institute !== "Staff Training Unit(STU)") {
      // options = options.filter(opt => opt.value !== "Samethi(South)");
      const blockedValues3 = ["KSDA", "EEI - Hyderabad", "Agriculture", "NGO", "Samethi(South)"];
      options = options.filter(opt => !blockedValues3.includes(opt.value));
    }

    const allowedStuDeuInstitutes = ["Staff Training Unit(STU)", "Distance Education Unit(DEU)"];
    if (!allowedStuDeuInstitutes.includes(institute)) {
      const blockedValues = ["PGDAEM", "AC and ABC", "Agriculture Farming Maintainance"];
      options = options.filter(opt => !blockedValues.includes(opt.value));
    }

    if (institute === "Institute of Baking Technology and Value Addition(IBT & VA)") {
      const blockedValues1 = ["Agroforestry", "Farm Implements", "Natural Resource Management", "Livestock Production and Management", "Ornamental Plants", "Plant Protection", "Problematic Soil Management",
        "Production of Inputs at Site", "Tuber Crops", "Soil Health & Fertility Management",
      ];
      options = options.filter(opt => !blockedValues1.includes(opt.value));
    }

    //  const allowedFtiStuInstitutes = ["State Training Unit (STU)", "Development Extension Unit (DEU)"];
    if (institute !== "Farmers Training Institute(FTI)") {
      const blockedValues2 = ["ICR", "NAAR - Hyderabad", "Organic farming",];

      options = options.filter(opt => !blockedValues2.includes(opt.value));


    }




    return options;
  };



  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={`${styles.formGroup1}`}>
          <div className={styles.formItem}>
            <label></label>
            <RequiredLabel label="Program Type:" value={formData.prgrmType} />
            <Controller
              name="prgrmType"
              control={control}
              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={ProgramTypeOptions}
                  value={
                    ProgramTypeOptions.find(
                      (opt) => opt.value === formData.prgrmType
                    ) || null
                  }
                  onChange={(opt) =>
                    setFormData({ ...formData, prgrmType: opt.value })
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
                      borderColor: state.isFocused ? "transparent" : "black",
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
        {(formData.prgrmType === "Organized" ||
          formData.prgrmType === "Participated" ||
          formData.prgrmType === "Projects") && (
            <>
              <div className={`${styles.formGroup1}`}>
                {(formData.prgrmType === "Organized" ||
                  formData.prgrmType === "Participated") && (
                    <>
                      <div className={styles.formItem}>
                        <label>Category:</label>
                        <Controller
                          name="typeOfCourse"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={filteredCategoryOptions}
                              value={
                                filteredCategoryOptions.find(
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
                        watchValue={formData.category}
                        expectedValue="Other"
                        register={register}
                        name="otherTypeOfCourse"
                        label="Other Category"
                        value={formData?.otherTypeOfCourse || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherTypeOfCourse: val })
                        }
                        className={styles.formItem}
                      />
                    </>
                  )}

                {(formData.prgrmType === "Participated" ||
                  formData.prgrmType === "Organized") && (formData.category === "On Farm Testing(OFT)" ||
                    formData.category === "FLD" || formData.category === "Nutri Garden" ||
                    formData.category === "FFS" || formData.category === "EDP") && (
                    <>
                      <div className={styles.formItem}>
                        {/* <label>Title :</label> */}

                        < label > Stage of the Crop: </label>
                        <input
                          type="text"
                          value={formData?.stageOfTheCrop || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, stageOfTheCrop: e.target.value })
                          }
                          placeholder="Enter Stage of the Crop"
                        />
                      </div>
                    </>
                  )}

                {(formData.prgrmType === "Participated" ||
                  formData.prgrmType === "Organized") &&
                  formData.category === "Important events/ days/ programs" && (
                    <>
                      <div className={styles.formItem}>
                        <label>Name of The Event :</label>
                        <Controller
                          name="nameOfTheEvent"
                          control={control}
                          // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={EventOptions}
                              value={
                                EventOptions.find(
                                  (opt) => opt.value === formData.nameOfTheEvent
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  nameOfTheEvent: opt.value,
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
                        watchValue={formData.nameOfTheEvent}
                        expectedValue="Other"
                        register={register}
                        name="otherNameOfTheEvent"
                        label="Other  Event"
                        value={formData?.otherNameOfTheEvent || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherNameOfTheEvent: val })
                        }
                        className={styles.formItem}
                      />
                    </>
                  )}



                {formData.prgrmType === "Projects" && (
                  <>
                    <div className={styles.formItem}>
                      <label>Category:</label>
                      <Controller
                        name="subCategory"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={projectSubCategoryOptions}
                            value={
                              projectSubCategoryOptions.find(
                                (opt) => opt.value === formData.projectSubCategory
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                projectSubCategory: opt.value,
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
                  </>
                )}


                {formData.prgrmType === "Projects" && (
                  <OtherTextField
                    watchValue={formData.projectSubCategory}
                    expectedValue="Other"
                    register={register}
                    name="otherProjectSubCategory"
                    label="Other Category"
                    value={formData?.otherProjectSubCategory || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherProjectSubCategory: val })
                    }
                    className={styles.formItem}
                  />
                )}


                <div className={styles.formItem}>
                  <label>Type:</label>
                  <Controller
                    name="Type"
                    control={control}
                    render={({ field }) => {

                      const filteredOptions = getFilteredOptions({
                        selectedCategory: formData.category,
                        categoryMapping: categoryToTypeMap,
                        commonOptions: commonThematicValues,
                        allOptions: TypeOptions,
                        institute: institute
                      })


                      return (
                        <Select
                          {...field}
                          options={filteredOptions}
                          value={
                            filteredOptions.find(
                              (opt) => opt.value === formData.type
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, type: opt.value })
                          }
                          placeholder="--Select--"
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
                      )
                    }
                    }
                  />
                </div>

                {(formData.category === "meeting" && formData.type === "SAC") && (
                  <>

                    <div className={styles.formItemNumber}>
                      <label>SD:</label>

                      <NumberField
                        value={formData?.batchNo || 0}
                        onChange={(val) => setFormData({ ...formData, batchNo: val })}
                        min={0}
                        step={1}
                      />
                    </div>
                    <div className={styles.formItemNumber}>
                      <label>TP No:</label>

                      <NumberField
                        value={formData?.tpNo || 0}
                        onChange={(val) => setFormData({ ...formData, tpNo: val })}
                        min={0}
                        step={1}
                      />
                    </div>
                  </>
                )}

                {(formData.type === "Collaborative" && formData.category !== "meeting") && (
                  <>
                    <div className={styles.formItem}>
                      <label>Collaborator:</label>
                      <Controller
                        name="collaborative"
                        control={control}
                        // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                        render={({ field }) => {
                          const filteredOptions = getFilteredOptions({
                            selectedCategory: formData.category,
                            categoryMapping: collaborativeOptions,
                            commonOptions: commonThematicValues,
                            allOptions: collaborativeOptions,
                            institute: institute
                          })


                          return (
                            <Select
                              {...field}
                              options={filteredOptions}
                              value={
                                filteredOptions.find(
                                  (opt) =>
                                    opt.value === formData.collaborative
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  collaborative: opt.value,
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
                          )
                        }}
                      />
                    </div>

                    <OtherTextField
                      watchValue={formData.collaborative}
                      expectedValue="Other"
                      register={register}
                      name="otherCollaborative"
                      label="Other Collaborators"
                      value={formData?.otherCollaborative || ""}
                      onChange={(val) =>
                        setFormData({
                          ...formData,
                          otherCollaborative: val,
                        })
                      }
                      className={styles.formItem}
                    />
                  </>
                )}

                {
                  (formData.type === "Collaborative" && formData.category !== "meeting") && (
                    <>
                      <div className={styles.formSubItem}>
                        <label>Collaborative Programs Option:</label>
                        <Controller
                          name="CollaborativePrograms"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={CollaborativeProgramsOptions}
                              value={
                                CollaborativeProgramsOptions.find(
                                  (opt) =>
                                    opt.value === formData.CollaborativeProgram
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  CollaborativeProgram: opt.value,
                                })
                              }
                              placeholder="--Select--"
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
                        watchValue={formData.CollaborativeProgram}
                        expectedValue="Other"
                        register={register}
                        name="otherCollaborativePrograms"
                        label="Other Collaborative Programs"
                        value={formData?.otherCollaborativePrograms || ""}
                        onChange={(val) =>
                          setFormData({
                            ...formData,
                            otherCollaborativePrograms: val,
                          })
                        }
                        className={styles.formItem1}
                      />
                    </>
                  )}


                <OtherTextField
                  watchValue={formData.type}
                  expectedValue="Other"
                  register={register}
                  name="otherType"
                  label="Other Type"
                  value={formData?.otherType || ""}
                  onChange={(val) => setFormData({ ...formData, otherType: val })}
                  className={styles.formItem}
                />

                {(formData.prgrmType === "Participated" ||
                  formData.prgrmType === "Organized") &&
                  (formData.category !== "Important events/ days/ programs" &&
                    formData.category !== "meeting"
                  ) && (
                    <>


                      <div className={styles.formItem}>
                        <label> Theme:</label>
                        <Controller
                          name="thematicArea"
                          control={control}
                          // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                          render={({ field }) => {
                            const filteredOptions = getFilteredOptions({
                              selectedCategory: formData.category,
                              categoryMapping: categoryToThematicMap,
                              commonOptions: commonThematicValues,
                              allOptions: ThematicAreaOptions,
                              institute: institute
                            })


                            return (
                              <Select
                                {...field}
                                options={filteredOptions}
                                value={
                                  filteredOptions.find(
                                    (opt) => opt.value === formData.thematicArea1
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    thematicArea1: opt.value,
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
                            );
                          }}
                        />
                      </div>

                      <OtherTextField
                        watchValue={formData.thematicArea1}
                        expectedValue="Other"
                        register={register}
                        name="otherThematicArea"
                        label="Other Theme"
                        value={formData?.otherThematicArea || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherThematicArea: val })
                        }
                        className={styles.formItem}
                      />



                      {formData.thematicArea1 === "Village Adoptive Program" && (
                        <div className={styles.formSubItem}>
                          <label> VAP Options:</label>
                          <Controller
                            name="VillageAdoptiveProgram"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={SubTypeOptions}
                                value={
                                  SubTypeOptions.find(
                                    (opt) => opt.value === formData.subType
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, subType: opt.value })
                                }
                                placeholder="--Select--"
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
                      )}

                      {formData.thematicArea1 === "Animal Health" && (
                        <>
                          <div className={styles.formItemNumber}>
                            <label>No of Animals Treated:</label>

                            <NumberField
                              value={formData?.noOfAnimal || 0}
                              onChange={(val) =>
                                setFormData({ ...formData, noOfAnimal: val })
                              }
                              min={0}
                              step={1}
                            />
                          </div>
                        </>
                      )}

                      {formData.thematicArea1 === "Human health" && (
                        <>
                          <div className={styles.formItemNumber}>
                            <label>No of Humans Treated:</label>

                            <NumberField
                              value={formData?.noOfHuman || 0}
                              onChange={(val) =>
                                setFormData({ ...formData, noOfHuman: val })
                              }
                              min={0}
                              step={1}
                            />
                          </div>
                        </>
                      )}

                      {formData.thematicArea1 === "Soil health" && (
                        <>
                          <div className={styles.formItemNumber}>
                            <label>Sample Collected:</label>

                            <NumberField
                              value={formData?.sampleCollected || 0}
                              onChange={(val) =>
                                setFormData({ ...formData, sampleCollected: val })
                              }
                              min={0}
                              step={1}
                            />
                          </div>

                          <div className={styles.formItemNumber}>
                            <label>Sample Analyzed:</label>

                            <NumberField
                              value={formData?.sampleAnalyzed || 0}
                              onChange={(val) =>
                                setFormData({ ...formData, sampleAnalyzed: val })
                              }
                              min={0}
                              step={1}
                            />
                          </div>
                        </>
                      )}

                      {formData.thematicArea1 === "Method demonstration" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Target Farmers:</label>
                            <Controller
                              name="targetFarmers"
                              control={control}
                              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={targetFarmersOptions}
                                  value={
                                    targetFarmersOptions.find(
                                      (opt) =>
                                        opt.value === formData.targetFarmers
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      targetFarmers: opt.value,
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
                            watchValue={formData.targetFarmers}
                            expectedValue="Other"
                            register={register}
                            name="otherTargetFarmers"
                            label="Other Target Farmers"
                            value={formData?.otherTargetFarmers || ""}
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                otherTargetFarmers: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </>
                      )}

                      {formData.thematicArea1 === "Field Days Organized" && (
                        <>
                          <div className={styles.formItem}>
                            <label>Select Options:</label>
                            <Controller
                              name="fieldDays"
                              control={control}
                              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={fieldDaysOptions}
                                  value={
                                    fieldDaysOptions.find(
                                      (opt) => opt.value === formData.fieldDays
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      fieldDays: opt.value,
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
                            watchValue={formData.fieldDays}
                            expectedValue="Other"
                            register={register}
                            name="otherFieldDays"
                            label="Other Field Days Organized"
                            value={formData?.otherFieldDays || ""}
                            onChange={(val) =>
                              setFormData({ ...formData, otherFieldDays: val })
                            }
                            className={styles.formItem}
                          />
                        </>
                      )}

                      <div className={styles.formItem}>
                        <label>Thematic Area :</label>
                        <Controller
                          name="theme"
                          control={control}
                          // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                          render={({ field }) => {

                            const filteredOptions = getFilteredOptions({
                              selectedCategory: formData.category,
                              categoryMapping: ThemeOptions,
                              commonOptions: commonThematicValues,
                              allOptions: ThemeOptions,
                              institute: institute
                            })


                            return (
                              <Select
                                {...field}
                                options={filteredOptions}
                                value={
                                  filteredOptions.find(
                                    (opt) => opt.value === formData.theme
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, theme: opt.value })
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
                            )
                          }
                          }
                        />
                      </div>

                      <OtherTextField
                        watchValue={formData.theme}
                        expectedValue="Other"
                        register={register}
                        name="otherTheme"
                        label="Other Thematic Area"
                        value={formData?.otherTheme || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherTheme: val })
                        }
                        className={styles.formItem}
                      />
                    </>
                  )}

                {(formData.category !== "meeting" &&
                  <>
                    {(institute !== "Distance Education Unit(DEU)" &&
                      formData.prgrmType === "Organized") && (
                        <>
                          <div className={styles.formItem}>
                            <label>Sponsored Organization:</label>
                            <Controller
                              name="sourceofFund"
                              control={control}
                              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={FundOptions}
                                  value={
                                    FundOptions.find(
                                      (opt) => opt.value === formData.sourceofFund
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({
                                      ...formData,
                                      sourceofFund: opt.value,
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
                            watchValue={formData.sourceofFund}
                            expectedValue="Other"
                            register={register}
                            name="otherSourceOfFund"
                            label="Name of Sponsored Organization"
                            value={formData?.otherSourceOfFund || ""}
                            onChange={(val) =>
                              setFormData({ ...formData, otherSourceOfFund: val })
                            }
                            className={styles.formItem}
                          />
                        </>
                      )}

                    <div className={styles.formItem}>
                      {/* <label>Title :</label> */}

                      <RequiredLabel label="Title" value={formData.title} />
                      <input
                        type="text"
                        value={formData?.title || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        placeholder="Enter Title"
                      />
                    </div>

                    {((formData.category !== "On Farm Testing(OFT)" &&
                      formData.category !== "FLD" && formData.category !== "Nutri Garden" &&
                      formData.category !== "FFS" && formData.category !== "EDP" && formData.category !== "TestingTrials") &&
                      <>
                        <div className={styles.formItem}>
                          <label>Mode:</label>
                          <Controller
                            name="modeOfTraining"
                            control={control}
                            // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={TrainingModeOptions}
                                value={
                                  TrainingModeOptions.find(
                                    (opt) => opt.value === formData.modeOfTraining
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, modeOfTraining: opt.value })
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
                      </>
                    )}




                    <div className={styles.formItem}>

                      <RequiredLabel label="Start Date" value={formData.startDate} />
                      <input
                        type="date"
                        value={formData?.startDate || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, startDate: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formItem}>

                      <RequiredLabel label="End Date" value={formData.endDate} />
                      <input
                        type="date"
                        value={formData?.endDate || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, endDate: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Duration:</label>
                      <input
                        type="text"
                        readOnly
                        value={calculateDuration(
                          formData?.startDate,
                          formData?.endDate
                        )}
                        onChange={(e) =>
                          setFormData({ ...formData, duration: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Region:</label>
                      <Controller
                        name="region"
                        control={control}
                        // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={RegionOptions}
                            value={
                              RegionOptions.find(
                                (opt) => opt.value === formData.region
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, region: opt.value })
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
                      expectedValue="Other"
                      register={register}
                      name="otherRegion"
                      label="Other Region"
                      value={formData?.otherRegion || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, otherRegion: val })
                      }
                      className={styles.formItem}
                    />
                    {((formData.category !== "On Farm Testing(OFT)" &&
                      formData.category !== "FLD" && formData.category !== "Nutri Garden" &&
                      formData.category !== "FFS" && formData.category !== "EDP" && formData.category !== "TestingTrials") &&
                      <div className={styles.formItemNumber}>
                        <label>TP No:</label>

                        <NumberField
                          value={formData?.tpNo || 0}
                          onChange={(val) => setFormData({ ...formData, tpNo: val })}
                          min={0}
                          step={1}
                        />
                      </div>
                    )}


                    {(formData.region === "District" && (
                      <>
                        <div className={styles.formItem}>
                          <label>District:</label>
                          <Controller
                            name="district"
                            control={control}
                            // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={DistrictOptions}
                                value={
                                  DistrictOptions.find(
                                    (opt) => opt.value === formData.district
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, district: opt.value })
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
                          watchValue={formData.district}
                          expectedValue="Other"
                          register={register}
                          name="otherDistrict"
                          label="Other Location"
                          value={formData?.otherDistrict || ""}
                          onChange={(val) =>
                            setFormData({ ...formData, otherDistrict: val })
                          }
                          className={styles.formItem}
                        />

                      </>
                    ))}
                    
                    {formData.region !== "District" && (
                      <div className={styles.formItem}>
                        <label>Location:</label>
                        <input
                          type="text"
                          placeholder="Enter Location"
                          value={formData?.location || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, location: e.target.value })
                          }
                        />
                      </div>
                    )}



                    {(formData.prgrmType === "Projects" ||
                      formData.prgrmType === "Organized") && (formData.category !== "On Farm Testing(OFT)" &&
                        formData.category !== "FLD" && formData.category !== "Nutri Garden" &&
                        formData.category !== "FFS" && formData.category !== "EDP" && formData.category !== "TestingTrials") && (
                        <div className={styles.formItemNumber}>
                          <label>Total Outlay(Rs):</label>

                          <NumberField
                            value={formData?.totalOutlay || 0}
                            onChange={(val) =>
                              setFormData({ ...formData, totalOutlay: val })
                            }
                            min={0}
                            step={1}
                          />
                        </div>
                      )}

                    {formData.prgrmType === "Participated" && (
                      <>
                        <div className={styles.formItem}>
                          <label>Source of Funds:</label>
                          <Controller
                            name="participatedSourceofFund"
                            control={control}
                            // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={ParticipatedFundOptions}
                                value={
                                  ParticipatedFundOptions.find(
                                    (opt) =>
                                      opt.value === formData.participatedSourceofFund
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    participatedSourceofFund: opt.value,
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
                          watchValue={formData.participatedSourceofFund}
                          expectedValue="Other"
                          register={register}
                          name="otherPartSourceOfFund"
                          label="Other Source of Fund"
                          value={formData?.otherSourceOfFund || ""}
                          onChange={(val) =>
                            setFormData({ ...formData, otherPartSourceOfFund: val })
                          }
                          className={styles.formItem}
                        />

                        <div className={styles.formItemNumber}>
                          <label>Funds / Grants(Rs):</label>

                          <NumberField
                            value={formData?.fundsOrGrants || 0}
                            onChange={(val) =>
                              setFormData({ ...formData, fundsOrGrants: val })
                            }
                            min={0}
                            step={1}
                          />
                        </div>
                      </>
                    )}

                    <div className={styles.formItem}>
                      <label>Status:</label>
                      <Controller
                        name="status"
                        control={control}
                        // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={StatusOptions}
                            value={
                              StatusOptions.find(
                                (opt) => opt.value === formData.status
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, status: opt.value })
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

                    {(formData.prgrmType === "Projects") && (
                      <>
                        <div className={styles.formItem}>
                          <label htmlFor="Pi/CoPi"> PI / Co-PI</label>
                          <Controller
                            name="pi/copi"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={[
                                  { value: "PI", label: "PI" },
                                  { value: "Co-PI", label: "Co-PI" },
                                ]}
                                value={
                                  [
                                    { value: "PI", label: "PI" },
                                    { value: "Co-PI", label: "Co-PI" },
                                  ].find((opt) => opt.value === formData.piData) ||
                                  null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, piData: opt.value })
                                }
                                classNamePrefix="controllerSelect2"
                                className={styles.controllerSelect2}
                                isSearchable={true}
                                styles={{
                                  menu: (provided) => ({
                                    ...provided,
                                    width: 200,
                                  }),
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

                        {formData.piData === "PI" && (
                          <div className={styles.formItem}>
                            <label>PI Address:</label>
                            <input
                              type="text"
                              value={formData?.piAddress || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  piAddress: e.target.value,
                                })
                              }
                              placeholder="Enter PI Address"
                            />
                          </div>
                        )}
                      </>
                    )}



                    <div className={styles.formItemNumber}>
                      <label>Batch No:</label>

                      <NumberField
                        value={formData?.batchNo || 0}
                        onChange={(val) => setFormData({ ...formData, batchNo: val })}
                        min={0}
                        step={1}
                      />
                    </div>

                    {
                      (formData.category === "Demonstration" || formData.category === "On Farm Testing(OFT)" ||
                        formData.category === "FLD" || formData.category === "Nutri Garden" ||
                        formData.category === "FFS" || formData.category === "EDP"
                      ) && (

                        < div className={styles.formItemNumber} >
                          <label>Area(HA):</label>
                          <DecimalNumber
                            value={formData?.area || 0}
                            onChange={(val) => setFormData({ ...formData, area: val })}
                            min={0}
                            step={0.1}
                          />
                        </div>
                      )}
                  </>

                )}

                {(formData.category === "meeting" &&
                  <>
                    <div className={styles.formItem}>

                      <RequiredLabel label="Start Date" value={formData.startDate} />
                      <input
                        type="date"
                        value={formData?.startDate || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, startDate: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Region:</label>
                      <Controller
                        name="region"
                        control={control}
                        // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={RegionOptions}
                            value={
                              RegionOptions.find(
                                (opt) => opt.value === formData.region
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, region: opt.value })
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


                    <OtherTextField
                      watchValue={formData.region}
                      expectedValue="Other"
                      register={register}
                      name="otherRegion"
                      label="Other Region"
                      value={formData?.otherRegion || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, otherRegion: val })
                      }
                      className={styles.formItem}
                    />


                    {(formData.region === "District" && (
                      <>
                        <div className={styles.formItem}>
                          <label>District:</label>
                          <Controller
                            name="district"
                            control={control}
                            // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={DistrictOptions}
                                value={
                                  DistrictOptions.find(
                                    (opt) => opt.value === formData.district
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({ ...formData, district: opt.value })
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
                          watchValue={formData.district}
                          expectedValue="Other"
                          register={register}
                          name="otherDistrict"
                          label="Other Location"
                          value={formData?.otherDistrict || ""}
                          onChange={(val) =>
                            setFormData({ ...formData, otherDistrict: val })
                          }
                          className={styles.formItem}
                        />

                      </>
                    ))}

                    {(formData.region !== "District" && 
                      <div className={styles.formItem}>
                        <label>Location:</label>
                        <input
                          type="text"
                          placeholder="Enter Location"
                          value={formData?.location || ""}
                          onChange={(e) =>
                            setFormData({ ...formData, location: e.target.value })
                          }
                        />
                      </div>
                    )}

                  </>

                )}

              </div>  </>
          )}
      </div >

      {
        (formData.prgrmType === "Participated" &&
          formData.category !== "meeting") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="uniSanctionLetter" className={styles.subHead}> Organizer</label>
              </div>

              <div className={`${styles.formGroup2}`}>

                <UploadPhoto
                  fieldKey="broucherPhoto"
                  label="Upload Broucher:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
                <div className={styles.formItem}>
                  <label>Institution Name:</label>
                  <input
                    type="text"
                    value={formData?.institutionName || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        institutionName: e.target.value,
                      })
                    }
                    placeholder="Enter Institution Name"
                  />
                </div>

                <div className={styles.formItem}>
                  <label>Address:</label>
                  <input
                    type="text"
                    value={formData?.institutionAddress || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        institutionAddress: e.target.value,
                      })
                    }
                    placeholder="Enter Institution Address"
                  />
                </div>
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="participate" className={styles.subHead}> Participation</label>
              </div>

              <div className={`${styles.formGroup2}`}>
                <div className={styles.formItem}>
                  <label>Participated As:</label>
                  <Controller
                    name="participate"
                    control={control}
                    // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={participateOptions}
                        value={
                          participateOptions.find(
                            (opt) => opt.value === formData.participate
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({ ...formData, participate: opt.value })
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
                  watchValue={formData.participate}
                  expectedValue="Other"
                  register={register}
                  name="otherParticipatedAs"
                  label="Other Source of Information"
                  value={formData?.otherParticipatedAs || ""}
                  onChange={(val) =>
                    setFormData({ ...formData, otherParticipatedAs: val })
                  }
                  className={styles.formItem}
                />

                <UploadPhoto
                  fieldKey="uniPermissionPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="infoSource" className={styles.subHead}> Source of Information</label>
              </div>
              <div className={`${styles.formGroup2}`}>
                <div className={styles.formItem}>
                  <label>Source:</label>
                  <Controller
                    name="source"
                    control={control}
                    // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={sourceInfoOptions}
                        value={
                          sourceInfoOptions.find(
                            (opt) => opt.value === formData.source
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({ ...formData, source: opt.value })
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
                  watchValue={formData.source}
                  expectedValue="Other"
                  register={register}
                  name="otherSourceOfInformation"
                  label="Other Source of Information"
                  value={formData?.otherSourceOfInformation || ""}
                  onChange={(val) =>
                    setFormData({ ...formData, otherSourceOfInformation: val })
                  }
                  className={styles.formItem}
                />

                <div className={styles.formItem}>
                  <label>Title of thesis/ project/ paper/ others:</label>
                  <input
                    type="text"
                    value={formData?.sourceOfTitle || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, sourceOfTitle: e.target.value })
                    }
                    placeholder="Enter Title of thesis/ project/ paper/ others"
                  />
                </div>
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="paper" className={styles.subHead}> Paper / Poster / Abstract</label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.abstractDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, abstractDate: e.target.value })
                    }
                  />
                </div>

                <UploadPhoto
                  fieldKey="abstractPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="uniPermissionLtr" className={styles.subHead}> University Permission Letter</label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.uniPermissionDate || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        uniPermissionDate: e.target.value,
                      })
                    }
                  />
                </div>

                <UploadPhoto
                  fieldKey="uniPermissionPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>
          </>
        )
      }

      {
        ((formData.prgrmType === "Projects" ||
          formData.prgrmType === "Organized")
          && formData.category !== "meeting") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="proposal" className={styles.subHead}> Proposal</label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.projectProposalDate || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        projectProposalDate: e.target.value,
                      })
                    }
                  />
                </div>


                <UploadPhoto
                  fieldKey="projectProposalPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>
          </>
        )
      }

      {
        (formData.prgrmType === "Organized"
          && formData.category !== "meeting") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="uniSanctionLetter" className={styles.subHead}>
                  {" "}
                  University Sanction Letter
                </label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.uniSanctionDate || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        uniSanctionDate: e.target.value,
                      })
                    }
                  />
                </div>

                <UploadPhoto
                  fieldKey="uniSanctionPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>
          </>
        )
      }

      {
        formData.prgrmType === "Projects" && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor="projectSanction" className={styles.subHead}>Project Sanction Letter</label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.projectSanctionDate || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        projectSanctionDate: e.target.value,
                      })
                    }
                  />
                </div>


                <UploadPhoto
                  fieldKey="projectSanctionPhoto"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>
          </>
        )
      }

      {
        (formData.prgrmType === "Projects") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="universityImpl" className={styles.subHead}>
                  {" "}
                  University Implementation Letter
                </label>
              </div>

              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.uniImplDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, uniImplDate: e.target.value })
                    }
                  />
                </div>

                <UploadPhoto
                  fieldKey="uniImplLetter"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={` ${styles.formGroup3}`}>
                <label htmlFor="yearlyRelease" className={styles.subHead}> Yearly Release</label>
              </div>
              <div className={`${styles.formGroup1}`}>
                <div className={styles.formItem}>
                  <label>Fund Release Year:</label>
                  <DatePicker
                    selected={year}
                    onChange={(date) => setYear(date)}
                    showYearPicker
                    dateFormat="yyyy"
                    maxDate={new Date()}
                    placeholderText="Choose Year"
                  />

                </div>
                <div className={styles.formItemNumber}>
                  <label>Amount(Rs):</label>

                  <NumberField
                    value={formData?.FundAmount || 0}
                    onChange={(val) =>
                      setFormData({ ...formData, FundAmount: val })
                    }
                    min={0}
                    step={1}
                  />
                </div>

                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.fundReleaseDate || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fundReleaseDate: e.target.value,
                      })
                    }
                  />
                </div>

                <UploadPhoto
                  fieldKey="fundReleaseSanctionLetter"
                  label="Upload File:"
                  note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                  accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                  maxSizeMB={5}
                  formData={formData}
                  setFormData={setFormData}
                  className={` ${styles.formItem}`}
                />
              </div>
            </div>
          </>
        )
      }

      {
        (((formData.prgrmType === "Organized" ||
          formData.prgrmType === "Participated") && formData.category !== "meeting") ||
          formData.prgrmType === "Projects") && (

          <div className={`${styles.borderFields} ${styles.tabContent}`}>
            <div className={` ${styles.formGroup3}`}>
              <label htmlFor="fundSanction" className={styles.subHead}> Funds Sanction Letter</label>
            </div>

            <div className={`${styles.formGroup1}`}>
              <div className={styles.formItem}>
                <label>Date:</label>
                <input
                  type="date"
                  value={formData?.fundSanctionDate || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      fundSanctionDate: e.target.value,
                    })
                  }
                />
              </div>

              <UploadPhoto
                fieldKey="fundSanctionPhoto"
                label="Upload File:"
                note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 5MB)"
                accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                maxSizeMB={5}
                formData={formData}
                setFormData={setFormData}
                className={` ${styles.formItem}`}
              />

              {institute === "Farmers Training Institute(FTI)" &&
                (
                  <UploadVideo
                    fieldKey="reportingVideo"
                    label="Upload Video:"
                    note="(.MP3, .MP4 - max 50MB)"
                    formData={formData}
                    setFormData={setFormData}
                  />
                )}
            </div>
          </div>
        )
      }
    </>
  );
};

export default ProgramDetails;
