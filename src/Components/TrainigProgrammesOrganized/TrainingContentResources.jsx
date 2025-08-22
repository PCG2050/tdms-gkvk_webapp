import React from 'react'
import styles from '/src/styles/Training.module.css'

const TrainingContentResources = ({ formData = {}, setFormData }) => {
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItem}>
            <label>Topics Covered in a class:</label>
            <input
              type="textArea"
              value={formData?.coveredTopics || ""}
              onChange={(e) =>
                setFormData({ ...formData, coveredTopics: e.target.value })
              }
              placeholder="Enter Name of Covered topics"
            />

          </div>
        </div>
      </div>

    </>
  )
}

export default TrainingContentResources