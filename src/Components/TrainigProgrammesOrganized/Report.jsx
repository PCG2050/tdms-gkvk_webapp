import React from 'react'
import styles from "/src/styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";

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
  ]
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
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

        </div>
      </div>

    </>
  )
}

export default Report