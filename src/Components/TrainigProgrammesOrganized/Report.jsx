import React, { useState } from 'react'
import styles from "/src/styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import UploadPhoto from "../../Layouts/UploadPhoto";
import UploadVideo from '../../Layouts/UploadVideo';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useLocation } from 'react-router-dom';
import TextField from '../../Layouts/TextField';
import DecimalNumber from '../../Layouts/DecimalNumber';
import NumberField from '../../Layouts/NumberField';
import Result from './Result';
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";

const Report = ({ formData = {}, setFormData }) => {

  const { control } = useForm();
  const [year, setYear] = useState();
  

  const location = useLocation();
  console.log("Location state:", location.state);
  const { institute } = useContext(LoginUserContext);


  return (
    <>

      {institute?.includes("Krishi Vigyan Kendras") && (formData.category === "On Farm Testing(OFT)" ||
        formData.category === "FLD" || formData.category === "FFS" || formData.category === "Nutri Garden" || formData.category === "EDP") ||
        (formData?.type === "Farm Trials Conducted(FTC)") ? (

        <>
          <Result formData={formData} setFormData={setFormData} />
        </>
      ) : (
        <>
          <div className={`${styles.borderFields} ${styles.tabContent}`} >
            <div className={` ${styles.formGroup3}`} >
              <label htmlFor='progressReport' className={styles.subHead}> Progress Report
              </label>
            </div>
            <div className={` ${styles.formGroup1}`} >

              <div className={styles.formItem}>
                <label>Reporting Year:</label>
                <DatePicker
                  selected={year}
                  onChange={(date) => setYear(date)}
                  showYearPicker
                  dateFormat="yyyy"
                  maxDate={new Date()}
                  placeholderText="Choose Year"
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


          {
            (formData.prgrmType === "Organized") && (
              <>

                <div className={`${styles.borderFields} ${styles.tabContent}`} >
                  <div className={` ${styles.formGroup3}`} >
                    <label htmlFor='geoTagged' className={styles.subHead} > Photos
                    </label>
                  </div>


                  <div className={`${styles.formGroup2}`} >

                    <UploadPhoto
                      fieldKey="geoTaggedPhoto"
                      label="Geotagged Photo / Upload Photo:"
                      note="(.PDF, .DOC, .DOCX, .JPG, .JPEG, .PNG - max 2MB)"
                      accept=".pdf,.doc,.docx, .jpg, .jpeg, .png"
                      maxSizeMB={2}
                      formData={formData}
                      setFormData={setFormData}
                      className={` ${styles.formItem}`}
                    />

                    <UploadVideo
                      fieldKey="reportingVideo"
                      label="Upload Video:"
                      note="(.MP3, .MP4 - max 50MB)"
                      formData={formData}
                      setFormData={setFormData}
                    />


                    <div className={` ${styles.formItem}`} style={{ marginTop: "-0.3em" }}>
                      <div className={` ${styles.formGroup3}`} >
                        <label htmlFor='significantOutcome' > Significant Outcome:
                        </label>
                      </div>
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

                  </div>

                </div>
              </>
            )}

          {(formData.prgrmType === "Testing Trial") && (
            <>
              <div className={`${styles.borderFields} ${styles.tabContent}`} >
                <div className={` ${styles.formGroup3}`} >
                  <label htmlFor='testingReport' className={styles.subHead}> Completion Report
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
                  <label htmlFor='progressReport' className={styles.subHead}> Project Completion Report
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
                  <label htmlFor='specialReport' className={styles.subHead}> Special Reports Prepared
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

        </>
      )}


    </>
  )
}

export default Report