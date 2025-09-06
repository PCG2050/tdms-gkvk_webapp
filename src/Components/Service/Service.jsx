import React from "react";
import Header from "/src/Layouts/Header";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import OtherTextField from "../../Layouts/OtherTextField";
import { useNavigate } from "react-router-dom";
import { useForm, Controller, useWatch } from "react-hook-form";
import Select from "react-select";
import NumberField from "/src/Layouts/NumberField";
import { useState, useEffect } from "react";

const Service = ({ formData: initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState(initialData);
  const { control } = useForm();


   useEffect(() => {
      if (initialData && Object.keys(initialData).length > 0) {
        setFormData(initialData);
      } else {
        setFormData({}); // clear for new form
      }
    }, [initialData]);
  
    const navigate = useNavigate();
    const handleSubmit = (e) => {
      e.preventDefault();
      if (typeof onSubmit === "function") {
        onSubmit({
          ...formData,
          status: "Pending",
          date: new Date().toLocaleString(),
        });
        alert("Submitted successfully");
        setFormData({}); // clear fields
        navigate("/mainLayout", { state: { active: "infoSocialMedia" } });
      }
    };

  const ServiceCategoryOptions = [
    { value: "Analysis", label: "Patents" },
    { value: "FarmProduce", label: "Designs" },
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
    { value: "Compost", label: "Compost" },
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

  const QualityOptions = [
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
  return (
    <>
      <Header />
      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div className={styles.whiteBackground}>
            <div className={styles.borderFields}>
              <div className={styles.tabContent}>
                <div className={styles.formGroup1}>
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
                    expectedValue="Others"
                    name="otherServiceCategory"
                    label="Other Category"
                    value={formData?.otherServiceCategory || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherServiceCategory: val })
                    }
                    className={styles.formItem1}
                  />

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
                    watchValue={formData.theme}
                    expectedValue="Others"
                    name="otherSThemeCategory"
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
                            setFormData({ ...formData, fundGrant: opt.value })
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
                    watchValue={formData.fundGrant}
                    expectedValue="Others"
                    name="otherSFundGrantCategory"
                    label="Other Source"
                    value={formData?.otherSFundGrantCategory || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherSFundGrantCategory: val })
                    }
                    className={styles.formItem1}
                  />

                  <div className={styles.formItem}>
                    <label>Component:</label>
                    <input type="text" placeholder=" Enter Component" />
                  </div>



                  
                  <div className={styles.formItem}>
                    <label>Quality:</label>
                    <Controller
                      name="quality"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={QualityOptions}
                          value={
                            QualityOptions.find(
                              (opt) => opt.value === formData.quality
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, quality: opt.value })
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
                  <div className={styles.formItem}>
                    <label>Funds Generated:</label>
                    <input type="text" placeholder=" Enter Funds" />
                  </div>
                
                </div>

                

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        color:"rgb(30, 15, 165)"
                      }}
                    >
                      Visitos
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
                      <div className={styles.formItem}>
                        <label>Name of Visitor:</label>
                        <input
                          type="text"
                          placeholder=" Enter name of visitor"
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input type="date" />
                      </div>
                      <div className={styles.formItem}>
                        <label>Purpose:</label>
                        <input type="text" placeholder=" Enter purpose" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        color:"rgb(30, 15, 165)",
                        fontSize: "24px",
                        fontWeight: "bold",
                      }}
                    >
                      Farmer visit to KVK for Guideance
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItemNumber}>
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

                      <div className={styles.formItemNumber}>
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

                      <div className={styles.formItemNumber}>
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

                      <div className={styles.formItemNumber}>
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

                      <div className={styles.totalField}>
                        <label style={{ fontWeight: "bold",
    marginBottom: "5px",
    textAlign: "start",
    fontSize: "clamp(0.5rem, 10vw, 1rem)", color:"rgb(30, 15, 165)"}}>Total</label>
                        <input type="text"
                          value={
                            (formData.malescst || 0) +
                            (formData.malegen || 0) +
                            (formData.femalescst || 0) +
                            (formData.femalegen || 0)
                          }
                          style={{ border: "1px solid #ce5d13", padding:"10px", borderRadius:"10px"}}
                          readOnly
                          min={0}
                          step={1}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                                <div className={styles.backContinueBtn}>
                                  <button
                                    type="button"
                                    className={styles.backButton}
                                    onClick={handleSubmit}
                                  >
                                    Submit
                                  </button>
                                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default Service;
