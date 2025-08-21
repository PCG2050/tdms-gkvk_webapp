import React from 'react'
import styles from '/src/styles/Training.module.css'

const TrainingContentResources = () => {
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItem}>
            <label>Topics Covered in a class:</label>
            <input
              type="textArea"
              placeholder="Enter Name of Sponsored org"
            />

          </div>
        </div>
      </div>

    </>
  )
}

export default TrainingContentResources