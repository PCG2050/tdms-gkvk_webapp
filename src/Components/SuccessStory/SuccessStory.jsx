import React from "react";
import styles from "/src/Styles/SuccessStory.module.css";
import Header from "/src/Layouts/Header";
import profilePhoto from "/src/assets/profilePhoto.png";
import styles1 from "/src/Styles/Stepper.module.css";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import ScrollToggleButton from "../../Layouts/ScrollToggleButton";
import { useRef } from "react";


const SuccessStory = ({ formData = {}, setFormData }) => {
     const containerRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
    const { control } = useForm();
  const { label } = location.state || { label: "" };
  const people = [
    {
      id: 1,
      photo: profilePhoto,
      name: "John Doe",
      unit: "Agriculture Dept.",
      designation: "Senior Officer",
      description:
        "Specialist in sustainable farming techniques with over 10 years of experience in implementing eco-friendly methods. He has led several projects that improved crop yields while minimizing environmental impact, and regularly conducts training programs for farmers on soil health and irrigation management.",
    },
    {
      id: 2,
      photo: profilePhoto,
      name: "Jane Smith",
      unit: "Horticulture Dept.",
      designation: "Research Analyst",
      description:
        "Focuses on crop innovation, plant breeding, and growth analysis. She has published research papers on organic fertilizers and their role in increasing productivity. Jane also collaborates with local communities to introduce high-yield fruit and vegetable varieties that adapt well to climate changes.",
    },
    {
      id: 3,
      photo: profilePhoto,
      name: "Michael Johnson",
      unit: "Forestry Dept.",
      designation: "Field Officer",
      description:
        "Works on forest conservation and management with hands-on field experience. His key areas include biodiversity preservation, afforestation drives, and combating illegal deforestation. Michael also organizes awareness campaigns in rural areas to promote the importance of forests in maintaining ecological balance.",
    },
    {
      id: 4,
      photo: profilePhoto,
      name: "Emily Davis",
      unit: "Animal Husbandry",
      designation: "Veterinary Specialist",
      description:
        "Ensures livestock health and productivity through preventive healthcare, vaccination programs, and modern breeding techniques. Emily has been instrumental in reducing cattle mortality rates in several villages and provides regular workshops on animal nutrition and disease management.",
    },
  ];

  const categoryOptions = [
    { value: "Select", label: "--Select--" },
    { value: "Conference", label: "Conference " },
    { value: "seminars", label: "Seminars " },
    { value: "symposia", label: "Symposia " },
    { value: "workshops", label: "Workshops " },
    { value: "TestingTrials", label: "Testing / Trials" },
    { value: "Demonstration", label: "Demonstration " },
    { value: "training programmes", label: "Training Programmes " },
    { value: "winter school", label: "Winter School " },
    { value: "summer school", label: "Summer School " },
    { value: "Awareness Programme", label: "Awareness Programme " },
    { value: "Walkathon", label: "Walkathon " },
    { value: "Brainstorming session", label: "Brainstorming Session " },
    { value: "Conclave", label: "Conclave " },
    { value: "Congress", label: "Congress " },
    { value: "Campaign", label: "Campaign " },
    { value: "meeting", label: "Meeting " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "Mela's", label: "Mela's " },
    { value: "Field days", label: "Field Days " },

    { value: "Group discussion", label: "Group Discussion " },
    { value: "Visits", label: "Visits " },
    { value: "Educational tour", label: "Educational Tour " },
    {
      value: "Important events/ days/ programs",
      label: "Important Events/ Days/ Programs ",
    },
    { value: "Camps", label: "Camps " },
    { value: "Diploma courses", label: "Diploma Courses" },
    { value: "Certificate Courses", label: "Certificate Courses" },
    { value: "Summer Special courses", label: "Summer Special Courses" },
    { value: "Orientation Programmes", label: "Orientation Programmes" },
    // { value: "Collaborative Programs", label: "Collaborative Programs" },
    { value: "Short term course", label: "Short Term Course" },
    {
      value: "Extension Work / Activities",
      label: "Extension Work / Activities",
    },
    { value: "Other", label: "Other" },
  ];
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

      <div style={{display:"flex", gap:"10px", marginLeft:"16%"}}>
        <div className={styles.formItem}>
          <label>Category:</label>
          <Controller
            name="typeOfCourse"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={categoryOptions}
                value={
                  categoryOptions.find(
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

        <div className={styles.formItem}>
          <label>Date</label>
          <input
            type="date"
            value={formData?.Date || ""}
            onChange={(e) => setFormData({ ...formData, Date: e.target.value })}
          />
        </div>

          <button className={styles.addbtn} >
                    Apply
                  </button>
      </div>

      <div className={styles.subMain}>
        <div ref={containerRef} className={styles.whiteBackground}>
          <div className={styles.borderFields}>
            <div className={styles.tabContent}>
              <div className={styles.gridContainer}>
                {people.map((person) => (
                  <div key={person.id} className={styles.card}>
                    <img
                      src={person.photo}
                      alt={person.name}
                      className={styles.photo}
                    />
                    <h2 className={styles.name}>{person.name}</h2>
                    <p className={styles.unit}>{person.unit}</p>
                    <p className={styles.designation}>{person.designation}</p>
                    <p className={styles.description}>{person.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
       <ScrollToggleButton containerRef={containerRef} /> 
       
    </>
  );
};

export default SuccessStory;
