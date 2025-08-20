import React, { useState } from 'react'

import styles from '/src/Styles/Training.module.css'
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '/src/Components/TrainigProgrammesOrganized/OtherTextField'

const ProgramDetails = () => {

  const { control, register, watch } = useForm();

  const checkResourcePerson = watch("resourcePerson", true);
  const trainingMode = watch("modeOfTraining");
  const type = watch("Type");
  const thematicArea = watch("thematicArea");
  const typeOfCourse = watch("typeOfCourse");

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

  ]

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItem}>
            <label>Name of Sponsored org:</label>
            <input
              type="text"
              placeholder="Enter Name of Sponsored org"
            />

          </div>

          <div className={styles.formItem}>
            <label>Title of the Training:</label>
            <input
              type="text"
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
              register={register}
              name="otherMode"
              label="Other Training Mode" />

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

            {type?.value === "Village Adoptive Program" && (
              <div className={styles.formItem}>
                <label>Select Village:</label>
                <Controller
                  name="VillageAdoptiveProgram"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={SubTypeOptions}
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
              watchValue={type}
              expectedValue="Other"
              register={register}
              name="otherType"
              label="Other Type" />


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
              label="Other Thematic Area" />

          </div>

          <div className={styles.formItem}>
            <label>Start Date:</label>
            <input
              type="date"
            />
          </div>

          <div className={styles.formItem}>
            <label>End Date:</label>
            <input
              type="date"
            />
          </div>
          <div className={styles.formItem}>
            <label>Number of Tranings:</label>
            <input
              type="number"
              placeholder="Enter No of Trainings"
            />
          </div>

          <div className={styles.formItem}>
            <label>Activity:</label>
            <input
              type="text"
              placeholder="Enter Activity"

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
              watchValue={typeOfCourse}
              expectedValue="Other"
              register={register}
              name="otherTypeOfCourse"
              label="Other Course" />

          </div>

          <div className={styles.formItem}>
            <label>Location:</label>
            <input
              type="text"
              placeholder="Enter Location"

            />

          </div>

          <div className={styles.formItem}>
            <label>TP No:</label>
            <input
              type="number"
              placeholder="Enter Tp No"

            />

          </div>

          <div className={styles.formItem}>
            <label>Batch No:</label>
            <input
              type="number"
              placeholder="Enter Batch No"

            />

          </div>
        </div>
        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} style={{justifyContent: 'center'}}>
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

                />

              </div>

              <div className={styles.formItem}>
                <label>Designation:</label>
                <input
                  type="text"
                  placeholder="Enter Designation"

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