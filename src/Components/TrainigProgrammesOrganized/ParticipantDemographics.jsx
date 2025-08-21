import React, { useState } from 'react'
import styles from '/src/Styles/Training.module.css'
import ParticipantCounter from '../../Layouts/ParticipantCounter';
import NumberField from './NumberField';

const ParticipantDemographics = () => {

  const [checkGender, setCheckGender] = useState();
  const [counter, setCounter] = useState({
    numOfParticipant: 0,
    numOfDealers: 0
  });

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItemNumber}>
            <label>No of Participants:</label>

            <input
              type="number"
              placeholder="Enter No of Participants"

            />

          </div>

          <div className={styles.formItemNumber}>
           <label>No of Dealers:</label>
            <input
              type="number"
              placeholder="Enter No of Dealers"

            />


          </div>



          <div className={styles.formItemNumber}>
            <label>No of Participants in Male:</label>
            <label>SC/ST:</label>
            <NumberField/>
            <label>Gen:</label>
            <NumberField/>

          </div>
          <div className={styles.formItemNumber}>
            <label>No of Participants in Female:</label>
            <label>SC/ST:</label>
           <NumberField/>
            <label>Gen:</label>
            <NumberField/>

          </div>

          
        </div>
      </div>

    </>
  )
}

export default ParticipantDemographics