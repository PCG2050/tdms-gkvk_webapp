import React, { useState } from 'react'

import styles from '/src/Styles/Training.module.css'
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import ParticipantCounter from '../../Layouts/ParticipantCounter';
import NumberField from './NumberField';

const ProgramDetails = ({ formData = {}, setFormData }) => {

  const { control, register, watch } = useForm();
  // const [counter, setCounter] = useState({
  //   numOgTrainings: 0,
  //   tpNum: 0,
  //   batchNum: 0
  // });

  const checkResourcePerson = watch("resourcePerson", true);
  const trainingMode = watch("modeOfTraining");
  const type = watch("Type");
  const thematicArea = watch("thematicArea");
  const typeOfCourse = watch("typeOfCourse");
  const CollaborativePrograms = watch("CollaborativePrograms");

  const TrainingModeOptions = [
    { value: "OnCampus", label: "OnCampus" },
    { value: "OffCampus", label: "OffCampus" },
    { value: "Farmer Field School", label: "Farmer Field School" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },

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
    { value: "Vegetable Crops & Women Empowerment", label: "SAGY" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const courseOptions = [
    { value: "CCINM ", label: "CCINM " },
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



  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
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
            <label>Title of the Training:</label>
            <input
              type="text"
              value={formData?.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter Title of the Training"

            />

          </div>

          <div className={styles.formItem}>
            <label>Mode of Training:</label>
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

            <OtherTextField
              watchValue={trainingMode}
              expectedValue="Other"
              name="otherMode"
              label="Other Training Mode"
              value={formData?.otherMode || ""}
              onChange={(val) => setFormData({ ...formData, otherMode: val })} />

          </div>

          <div className={styles.formItem}>
            <label>Type:</label>
            <Controller
              name="Type"
              control={control}
              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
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
              onChange={(val) => setFormData({ ...formData, otherType: val })} />


          </div>

          <div className={styles.formItem}>
            <label>Mode of Training:</label>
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

            <OtherTextField
              watchValue={thematicArea}
              expectedValue="Other"
              register={register}
              name="otherThematicArea"
              label="Other Thematic Area"
              value={formData?.otherThematicArea || ""}
              onChange={(val) => setFormData({ ...formData, otherThematicArea: val })} />

          </div>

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
          <div className={styles.formItemNumber}>

            <label>No of Trainings:</label>

            <NumberField
              value={formData?.noOfTraining || 0}
              onChange={(val) => setFormData({ ...formData, noOfTraining: val })}
              min={0}
              step={1}
            />

          </div>

          <div className={styles.formItem}>
            <label>Activity:</label>
            <input
              type="text"
              placeholder="Enter Activity"
              value={formData?.activity || ""}
              onChange={(e) =>
                setFormData({ ...formData, activity: e.target.value })
              }

            />

          </div>

          <div className={styles.formItem}>
            <label>Type of Course:</label>
            <Controller
              name="typeOfCourse"
              control={control}
              // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={courseOptions}
                  value={
                    courseOptions.find(
                      (opt) => opt.value === formData.course
                    ) || null
                  }
                  onChange={(opt) =>
                    setFormData({ ...formData, course: opt.value })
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

            {typeOfCourse?.value === "Collaborative Programs" && (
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
                  watchValue={CollaborativePrograms}
                  expectedValue="Other"
                  register={register}
                  name="otherCollaborativePrograms"
                  label="Other Collaborative Programs"
                  value={formData?.otherCollaborativePrograms || ""}
                  onChange={(val) => setFormData({ ...formData, otherCollaborativePrograms: val })} />
              </>
            )}

            <OtherTextField
              watchValue={typeOfCourse}
              expectedValue="Other"
              register={register}
              name="otherTypeOfCourse"
              label="Other Course"
              value={formData?.otherTypeOfCourse || ""}
              onChange={(val) => setFormData({ ...formData, otherTypeOfCourse: val })} />

          </div>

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
        </div>
        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} style={{ justifyContent: 'center' }}>
            <label htmlFor='resourcePerson' > Resource Person <input type='checkbox' id='resourcePerson'
              {...register("resourcePerson")}
              defaultChecked={true}
              style={{ width: '20px', height: '20px' }}
              className={styles.colorCheck} />
            </label>
          </div>


          {!checkResourcePerson &&
            <>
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
              </div>

            </>
          }
        </div>

      </div>




    </>
  )
}

export default ProgramDetails