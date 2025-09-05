import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import styles from '/src/Styles/Training.module.css'
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import NumberField from '../../Layouts/NumberField';
import { FaTimes } from "react-icons/fa";
import UploadPhoto from '../../Layouts/UploadPhoto';

const ProgramDetails = ({ formData = {}, setFormData }) => {


  const { control, register, watch } = useForm();
  const location = useLocation();
  const selectedInstitute =
    localStorage.getItem("selectedInstitute") || location.state?.selectedInstitute;
  // console.log("Selected Institute from navigation:", selectedInstitute);

  // const [fileData, setFileData] = useState({
  //   fundReleaseSanctionLetter: [],
  //   uniImplLetter: [],
  //   fundSanctionPhoto: [],
  //   projectSanctionPhoto: [],
  //   projectProposalPhoto: [],
  // });
  
  const calculateDuration = (start, end) => {
    if (!start || !end) return "";

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (isNaN(startDate) || isNaN(endDate) || endDate < startDate) return "";

    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} day(s)`;
  }

  const TrainingModeOptions = [
    { value: "Online", label: "Online" },
    { value: "Offline", label: "Offline" },
    { value: "OnCampus", label: "OnCampus" },
    { value: "OffCampus", label: "OffCampus" },

  ];

  const TypeOptions = [
    { value: "Farmers", label: "Farmers" },
    { value: "Rural Youths", label: "Rural Youths" },
    { value: "Women", label: "Women" },
    { value: "Extension Personnel", label: "Extension Personnel" },
    { value: "Vocational", label: "Vocational" },
    { value: "Sponsored", label: "Sponsored" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "Paid Course", label: "Paid Course" },
    { value: "Skill Development", label: "Skill Development " },
    { value: "Village Adoptive Program", label: "Village Adoptive Program" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const SubTypeOptions = [

    { value: "UAS", label: "UAS" },
    { value: "SAGY", label: "SAGY" },

  ];

  const ThematicAreaOptions = [
    { value: "Entrepreneurship Development", label: "Entrepreneurship Development" },
    { value: "Farm Implements", label: "Farm Implements" },
    { value: "Fisheries", label: "Fisheries" },
    { value: "Fruits", label: "Fruits" },
    { value: "Flower", label: "Flower" },
    { value: "Farmer Field School", label: "Farmer Field School" },
    { value: "Livestock Production and Management", label: "Livestock Production and Management" },
    { value: "Medicinal and Aromatic Plants", label: "Medicinal and Aromatic Plants" },
    { value: "Natural Resource Management", label: "Natural Resource Management" },
    { value: "Nutrition Security", label: "Nutrition Security" },
    { value: "Ornamental Plants", label: "Ornamental Plants" },
    { value: "Plant Protection", label: "Plant Protection" },
    { value: "Plantation Crops", label: "Plantation Crops" },
    { value: "Problematic Soil Management", label: "Problematic Soil Management" },
    { value: "Processing ar Value Addition", label: "Processing ar Value Addition" },
    { value: "Production of Inputs at Site", label: "Production of Inputs at Site" },
    { value: "Soil Health & Fertility Management", label: "Soil Health & Fertility Management" },
    { value: "Species", label: "Species" },
    { value: "Tuber Crops", label: "Tuber Crops" },
    { value: "Vegetable Crops & Women Empowerment", label: "Vegetable Crops & Women EmpowermentAGY" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const categoryOptions = [
    { value: "Projects", label: "Projects " },
    { value: "Testing Trial", label: "Testing Trial " },
    { value: "CCINM", label: "CCINM " },
    { value: "Conference", label: "Conference " },
    { value: "seminars", label: "seminars " },
    { value: "symposia", label: "symposia " },
    { value: "workshops", label: "workshops " },
    { value: "On Farm Testing", label: "On Farm Testing " },
    { value: "Demonstration", label: "Demonstration " },
    { value: "training programmes", label: "training programmes " },
    { value: "winter school", label: "winter school " },
    { value: "summer school", label: "summer school " },
    { value: "FFS", label: "FFS " },
    { value: "Awareness Programme", label: "Awareness Programme " },
    { value: "Walkathon", label: "Walkathon " },
    { value: "Brainstorming session", label: "Brainstorming session " },
    { value: "Conclave", label: "Conclave " },
    { value: "Congress", label: "Congress " },
    { value: "Campaign", label: "Campaign " },
    { value: "meeting", label: "meeting " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "Mela's", label: "Mela's " },
    { value: "Field days", label: "Field days " },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Group discussion", label: "Group discussion " },
    { value: "Visits", label: "Visits " },
    { value: "Educational tour", label: "Educational tour " },
    { value: "Special days", label: "Special days " },
    { value: "Important events", label: "Important events " },
    { value: "Camps", label: "Camps " },
    { value: "Diploma courses", label: "Diploma courses" },
    { value: "Certificate Courses", label: "Certificate Courses" },
    { value: "Summer Special courses", label: "Summer Special courses" },
    { value: "PGDMA", label: "PGDMA" },
    { value: "Orientation Programmes", label: "Orientation Programmes" },
    { value: "Collaborative Programs", label: "Collaborative Programs" },
    { value: "Short term course", label: "Short term course" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },

  ];

  const CollaborativeProgramsOptions = [
    { value: "Kharif Campaigns", label: "Kharif Campaigns" },
    { value: "Bhoochetana ", label: "Bhoochetana " },
    { value: "ATMA activities ", label: "ATMA activities " },
    { value: "Krishi Abhiyan", label: "Krishi Abhiyan" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const bakeryItems = [
    { value: "Bread", label: "Bread" },
    { value: "Bun", label: "Bun" },
    { value: "Biscuits/Rich Biscuit", label: "Biscuits/Rich Biscuit" },
    { value: "Cakes/Rich cupcake", label: "Cakes/Rich cupcake" },
    { value: "Cakes/Rich cakes", label: "Cakes/Rich cakes" },
    { value: "Special Product", label: "Special Product" },
    { value: "Other", label: "Others" },
  ];

  const valueAddedItems = [
    { value: "Ragi Based Product", label: "Ragi Based Product" },
    { value: "Nutri rich flax seed ladoo", label: "Nutri rich flax seed ladoo" },
    { value: "Millet based product", label: "Millet based product" },
    { value: "Other", label: "Others" },
  ];

  const RegionOptions = [
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "InterNational", label: "InterNational" },
    { value: "Other", label: "Others" },

  ];


  const FundOptions = [
    { value: "Governament", label: "Governament" },
    { value: "Private", label: "Private" },
    { value: "Other", label: "Other" },
  ];

  const StatusOptions = [
    { value: "Ongoing", label: "Ongoing" },
    { value: "Planned", label: "Planned" },
    { value: "Completed", label: "Completed" },
  ];

  const fundReleaseOptions = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "4", label: "4" },
    { value: "5", label: "5" },
    { value: "6", label: "6" },
    { value: "7", label: "7" },
    { value: "8", label: "8" },
    { value: "9", label: "9" },
    { value: "10", label: "10" },
  ];

  const projectSubCategoryOptions = [
    { value: "GOI", label: "GOI" },
    { value: "GOK", label: "GOK" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "RKVY", label: "RKVY" },
    { value: "ICAR", label: "ICAR" },
    { value: "ICAR-Adhoc", label: "ICAR-Adhoc" },
    { value: "ICAR-Emeritus", label: "ICAR-Emeritus" },
    { value: "AICRP", label: "AICRP" },
    { value: "AICRP - voluntary center", label: "AICRP - voluntary center" },
    { value: "University", label: "University" },
    { value: "Other", label: "Others" },
  ];

  const testingSubCategoryOptions = [
    { value: "Variety", label: "Variety" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "Soil", label: "Soil" },
    { value: "Water", label: "Water" },
    { value: "Soil and water", label: "Soil and water" },
    { value: "Biofuel", label: "Biofuel" },
    { value: "Pesticide", label: "Pesticide" },
    { value: "Herbicide", label: "Herbicide" },
    { value: "Fungicide", label: "Fungicide" },
    { value: "Insecticide", label: "Insecticide" },
    { value: "Seed germination", label: "Seed germination" },
    { value: "Seed pathogen", label: "Seed pathogen" },
    { value: "Aracicide", label: "Aracicide" },
    { value: "Biofertilizer", label: "Biofertilizer" },
    { value: "Equipments", label: "Equipments" },
    { value: "Fertilizer", label: "Fertilizer" },
    { value: "Other", label: "Others" },
  ];

  return (
    <>


      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >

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
          </div>
          {formData.category === "Collaborative Programs" && (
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
                          (opt) => opt.value === formData.CollaborativeProgram
                        ) || null
                      }
                      onChange={(opt) =>
                        setFormData({ ...formData, CollaborativeProgram: opt.value })
                      }
                      placeholder="--Select--"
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
              </div>

              <OtherTextField
                watchValue={formData.CollaborativeProgram}
                expectedValue="Other"
                register={register}
                name="otherCollaborativePrograms"
                label="Other Collaborative Programs"
                value={formData?.otherCollaborativePrograms || ""}
                onChange={(val) => setFormData({ ...formData, otherCollaborativePrograms: val })}
                className={styles.formItem1} />
            </>
          )}

          <OtherTextField
            watchValue={formData.category}
            expectedValue="Other"
            register={register}
            name="otherTypeOfCourse"
            label="Other Category"
            value={formData?.otherTypeOfCourse || ""}
            onChange={(val) => setFormData({ ...formData, otherTypeOfCourse: val })}
            className={styles.formItem1} />


          {formData.category === "Projects" && (
            <>
              <div className={styles.formItem}>
                <label>Sub Category:</label>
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
                        setFormData({ ...formData, projectSubCategory: opt.value })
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
              </div>
            </>
          )}
          {formData.category === "Projects" && (

            <OtherTextField
              watchValue={formData.projectSubCategory}
              expectedValue="Other"
              register={register}
              name="otherProjectSubCategory"
              label="Other Sub Category"
              value={formData?.otherProjectSubCategory || ""}
              onChange={(val) => setFormData({ ...formData, otherProjectSubCategory: val })}
              className={styles.formItem1} />

          )}
          {formData.category === "Testing Trial" && (
            <>
              <div className={styles.formItem}>
                <label>Sub Category:</label>
                <Controller
                  name="testingSubCategory"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={testingSubCategoryOptions}
                      value={
                        testingSubCategoryOptions.find(
                          (opt) => opt.value === formData.testingSubCategory
                        ) || null
                      }
                      onChange={(opt) =>
                        setFormData({ ...formData, testingSubCategory: opt.value })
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
              </div>
            </>
          )}
          {formData.category === "Testing Trial" && (
            <OtherTextField
              watchValue={formData.testingSubCategory}
              expectedValue="Other"
              register={register}
              name="otherTestingSubCategory"
              label="Other Sub Category"
              value={formData?.otherTestingSubCategory || ""}
              onChange={(val) => setFormData({ ...formData, otherTestingSubCategory: val })}
              className={styles.formItem1} />
          )}

          <div className={styles.formItem}>
            <label>Name of Sponsored org:</label>
            <input
              type="text"
              value={formData?.sponsoredName || ""}
              onChange={(e) =>
                setFormData({ ...formData, sponsoredName: e.target.value })
              }
              placeholder="Enter Name of Sponsored org"
            />

          </div>

          <div className={styles.formItem}>
            <label>Title :</label>
            <input
              type="text"
              value={formData?.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter Title"

            />

          </div>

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

          </div>

          <div className={styles.formItem}>
            <label>Type:</label>
            <Controller
              name="Type"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={TypeOptions}
                  value={
                    TypeOptions.find(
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


          </div>
          {formData.type === "Village Adoptive Program" && (
            <div className={styles.formSubItem}>
              <label> Village Adoptive Programs Options:</label>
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
            </div>
          )}

          <OtherTextField
            watchValue={formData.type}
            expectedValue="Other"
            register={register}
            name="otherType"
            label="Other Type"
            value={formData?.otherType || ""}
            onChange={(val) => setFormData({ ...formData, otherType: val })}
            className={styles.formItem1} />


          <div className={styles.formItem}>
            <label>Thematic Area / Theme:</label>
            <Controller
              name="thematicArea"
              control={control}
              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={ThematicAreaOptions}
                  value={
                    ThematicAreaOptions.find(
                      (opt) => opt.value === formData.thematicArea1
                    ) || null
                  }
                  onChange={(opt) =>
                    setFormData({ ...formData, thematicArea1: opt.value })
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
          </div>

          <OtherTextField
            watchValue={formData.thematicArea1}
            expectedValue="Other"
            register={register}
            name="otherThematicArea"
            label="Other Thematic Area"
            value={formData?.otherThematicArea || ""}
            onChange={(val) => setFormData({ ...formData, otherThematicArea: val })}
            className={styles.formItem1} />

          <div className={styles.formItem}>
            <label>Start Date:</label>
            <input
              type="date"
              value={formData?.startDate || ""}
              onChange={(e) =>
                setFormData({ ...formData, startDate: e.target.value })
              }
            />
          </div>

          <div className={styles.formItem}>
            <label>End Date:</label>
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
              value={calculateDuration(formData?.startDate, formData?.endDate)}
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

          </div>

          <OtherTextField
            watchValue={formData.region}
            expectedValue="Other"
            register={register}
            name="otherRegion"
            label="Other Region"
            value={formData?.otherRegion || ""}
            onChange={(val) => setFormData({ ...formData, otherRegion: val })}
            className={styles.formItem1} />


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

          <div className={styles.formItem}>
            <label>Source of Funds:</label>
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
                    setFormData({ ...formData, sourceofFund: opt.value })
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
          </div>

          <OtherTextField
            watchValue={formData.sourceofFund}
            expectedValue="Other"
            register={register}
            name="otherSourceOfFund"
            label="Other Source of Fund"
            value={formData?.otherSourceOfFund || ""}
            onChange={(val) => setFormData({ ...formData, otherSourceOfFund: val })}
            className={styles.formItem1} />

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
          </div>

          <div className={styles.formItemNumber}>

            <label>TP No:</label>

            <NumberField
              value={formData?.tpNo || 0}
              onChange={(val) => setFormData({ ...formData, tpNo: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>

            <label>Batch No:</label>

            <NumberField
              value={formData?.batchNo || 0}
              onChange={(val) => setFormData({ ...formData, batchNo: val })}
              min={0}
              step={1}
            />

          </div>

          <div className={styles.formItemNumber}>

            <label>Total Outlay(Rs):</label>

            <NumberField
              value={formData?.totalOutlay || 0}
              onChange={(val) => setFormData({ ...formData, totalOutlay: val })}
              min={0}
              step={1}
            />

          </div>

          <div className={styles.formItemNumber}>

            <label>Area (HA):</label>

            <NumberField
              value={formData?.area || 0}
              onChange={(val) => setFormData({ ...formData, area: val })}
              min={0}
              step={1} />

          </div>

        </div>


        {selectedInstitute === "ibt_va" && (
          <div className={`${styles.borderFields} ${styles.tabContent}`} >
            <div className={` ${styles.formGroup3}`} style={{ justifyContent: 'center' }}>
              <label>Products: </label>
              <label>
                <input type='radio' name='productType' value="bakery"
                  checked={formData?.productType === "bakery"}
                  onChange={(e) =>
                    setFormData({ ...formData, productType: e.target.value })
                  } className={styles.colorRadio} />Bakery Products</label>

              <label>
                <input type='radio' name='productType' value="valueAdded"
                  checked={formData?.productType === "valueAdded"}
                  onChange={(e) =>
                    setFormData({ ...formData, productType: e.target.value })
                  } className={styles.colorRadio} />Value Added Products </label>
            </div>

            {formData?.productType === "bakery" && (
              <>
                <div className={styles.formItem} style={{ marginLeft: '17.5em' }}>
                  <Controller
                    name="bakeryProduct"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={bakeryItems}
                        value={
                          bakeryItems.find(
                            (opt) => opt.value === formData.otherBakery
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({ ...formData, otherBakery: opt.value })
                        }
                        placeholder="-- Select Bakery Product --"
                        classNamePrefix="controllerSelect2"
                        className={styles.controllerSelect2}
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

                </div>

                <OtherTextField
                  watchValue={formData.otherBakery}
                  expectedValue="Other"
                  register={register}
                  name="otherTypeOfBakery"
                  label="Other Bakery Product"
                  value={formData?.otherTypeOfBakery || ""}
                  onChange={(val) => setFormData({ ...formData, otherTypeOfBakery: val })}
                  style={{ paddingLeft: '19.5em' }}
                  className={styles.formItem1} />
              </>
            )}

            {formData?.productType === "valueAdded" && (
              <>
                <div className={styles.formItem} style={{ marginLeft: '17.5em' }}>

                  <Controller
                    name="valueAddedProduct"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={valueAddedItems}
                        value={
                          valueAddedItems.find(
                            (opt) => opt.value === formData.otherValueAdded
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({ ...formData, otherValueAdded: opt.value })
                        }
                        placeholder="-- Select Value Added Product --"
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
                </div>
                <OtherTextField
                  watchValue={formData.otherValueAdded}
                  expectedValue="Other"
                  register={register}
                  name="otherTypeOfValueAdded"
                  label="Other Value Added Product"
                  value={formData?.otherTypeOfValueAdded || ""}
                  onChange={(val) => setFormData({ ...formData, otherTypeOfValueAdded: val })}
                  style={{ paddingLeft: '19.5em' }}
                  className={styles.formItem1} />
              </>
            )}


          </div>
        )}


        {(formData.category === "Projects" || formData.category === "Testing Trial") && (
          <>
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
                    value={formData?.projectProposalDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, projectProposalDate: e.target.value })
                    }

                  />

                </div>

                <UploadPhoto
                  fieldKey="projectProposalPhoto"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />
              </div>
            </div>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='projectSanction' >Project Sanction Letter
                </label>
              </div>

              <div className={`${styles.formGroup1}`} >
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.projectSanctionDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, projectSanctionDate: e.target.value })
                    }

                  />

                </div>


                <UploadPhoto
                  fieldKey="projectSanctionPhoto"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />
              </div>
            </div>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='fundSanction' > Funds Sanction Letter
                </label>
              </div>

              <div className={`${styles.formGroup1}`} >
                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.fundSanctionDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, fundSanctionDate: e.target.value })
                    }

                  />

                </div>

                <UploadPhoto
                  fieldKey="fundSanctionPhoto"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='universityImpl' > University Implementation Letter
                </label>
              </div>

              <div className={`${styles.formGroup1}`} >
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
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />
              </div>
            </div>

            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='yearlyRelease' > Yearly Release
                </label>
              </div>
              <div className={`${styles.formGroup1}`} >
                <div className={styles.formItem}>
                  <label>Fund Release:</label>
                  <Controller
                    name="fundRelease"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={fundReleaseOptions}
                        value={
                          fundReleaseOptions.find(
                            (opt) => opt.value === formData.fundRelease
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({ ...formData, fundRelease: opt.value })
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
                </div>
                <div className={styles.formItemNumber}>

                  <label>Amount(Rs):</label>

                  <NumberField
                    value={formData?.FundAmount || 0}
                    onChange={(val) => setFormData({ ...formData, FundAmount: val })}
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
                      setFormData({ ...formData, fundReleaseDate: e.target.value })
                    }

                  />

                </div>
                <UploadPhoto
                  fieldKey="fundReleaseSanctionLetter"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />

              </div>
            </div>

          </>

        )}

      </div>




    </>

  )
}

export default ProgramDetails