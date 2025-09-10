import React, { useState } from 'react'
import styles from "/src/styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import UploadPhoto from "../../Layouts/UploadPhoto";

const Report = ({ formData = {}, setFormData }) => {

  const { control } = useForm();

  const ReportingYeareOptions = [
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

  const handleFileChange = (e, key) => {
    const file = e.target.files[0];
    if (file) {

      if (file.size > 5 * 1024 * 1024) {
        alert("File size should be less than 5MB.");
        e.target.value = ""; // reset input
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [key]: file,
      }));
    }
  };
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.borderFields} ${styles.tabContent}`} >
          <div className={` ${styles.formGroup3}`} >
            <label htmlFor='progressReport' className= {styles.subHead}> Progress Report
            </label>
          </div>
          <div className={` ${styles.formGroup1}`} >

            <div className={styles.formItem}>
              <label>Reporting Year:</label>
              <Controller
                name="reportingYear"
                control={control}
                // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={ReportingYeareOptions}
                    value={
                      ReportingYeareOptions.find(
                        (opt) => opt.value === formData.reportingYear
                      ) || null
                    }
                    onChange={(opt) =>
                      setFormData({ ...formData, reportingYear: opt.value })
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
                      input: (base) => ({
                        ...base,
                        border: "none",
                        boxShadow: "none",
                      }),
                      indicatorSeparator: () => ({
                        display: "none",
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
              <label>Date:</label>
              <input
                type="date"
                value={formData?.reportDate || ""}
                onChange={(e) =>
                  setFormData({ ...formData, reportDate: e.target.value })
                }

              />

            </div>

            <UploadPhoto
              fieldKey="progressReport"
              label="Upload Photo:"
              formData={formData}
              setFormData={setFormData}
            />
          </div>
          
        </div>

        {(formData.prgrmType === "Organized") && (
          <>

            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='geoTagged' className= {styles.subHead} > Geotagged Photos
                </label>
              </div>


              <div className={`${styles.formGroup1}`} >

                <UploadPhoto
                  fieldKey="geoTaggedPhoto"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />
              </div>
            </div>
          </>
        )}

        {(formData.prgrmType === "Testing Trial") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='testingReport' className= {styles.subHead}> Completion Report
                </label>
              </div>
              <div className={` ${styles.formGroup1}`} >

                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.testingCompletionDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, testingCompletionDate: e.target.value })
                    }

                  />

                </div>

                <UploadPhoto
                  fieldKey="testingCompletionLetter"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />

              </div>
            </div>
          </>
        )}



        {(formData.prgrmType === "Projects") && (
          <>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='progressReport' className= {styles.subHead}> Project Completion Report
                </label>
              </div>
              <div className={` ${styles.formGroup1}`} >

                <div className={styles.formItem}>
                  <label>Date:</label>
                  <input
                    type="date"
                    value={formData?.projectCompletionDate || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, projectCompletionDate: e.target.value })
                    }

                  />

                </div>

                <UploadPhoto
                  fieldKey="projectCompletionLetter"
                  label="Upload Photo:"
                  formData={formData}
                  setFormData={setFormData}
                />

              </div>
            </div>
          </>
        )}

        {(formData.prgrmType === "Projects" || formData.prgrmType === "Testing Trial") && (
          <>


            <div className={`${styles.borderFields} ${styles.tabContent}`} >
              <div className={` ${styles.formGroup3}`} >
                <label htmlFor='specialReport' className= {styles.subHead}> Special Reports Prepared
                </label>
              </div>
              <div className={` ${styles.formGroup1}`} >

                <div className={styles.formItem}>
                  <label>Type of report prepared:</label>
                  <input
                    type="text"
                    placeholder='Enter type of report'
                    value={formData?.typeOfReport || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, typeOfReport: e.target.value })
                    }

                  />

                </div>


                <div className={styles.formItem3}>
                  <label>Purpose:</label>
                  <textarea value={formData.spclReport}
                    style={{ height: "40px", width: "100%" }}
                    onChange={(e) => {
                      const text = e.target.value;
                      const words = text.trim().split(/\s+/);
                      if (words.length <= 200) {
                        setFormData({
                          ...formData,
                          spclReport: text,
                        });
                      }
                    }
                    } placeholder='Enter up to 200 words'></textarea>


                </div>



              </div>
            </div>


          </>
        )}

        {(formData.prgrmType === "Projects" || formData.prgrmType === "Testing Trial" || formData.prgrmType === "Organized") && (
          <>
            <div className={` ${styles.formGroup3}`} style={{ marginTop: "1em" }}>
              <label htmlFor='significantOutcome' > Significant Outcome
              </label>
            </div>
            <div className={` ${styles.formGroup2}`} >

              <div className={styles.formItem3}>
                <textarea value={formData.outcome}
                  style={{ height: "150px", width: "100%" }}
                  onChange={(e) => {
                    const text = e.target.value;
                    const words = text.trim().split(/\s+/);
                    if (words.length <= 500) {
                      setFormData({
                        ...formData,
                        outcome: text,
                      });
                    }
                  }
                  } placeholder='Enter up to 500 words'></textarea>

              </div>
            </div>
          </>
        )}
      </div>

    </>
  )
}

export default Report