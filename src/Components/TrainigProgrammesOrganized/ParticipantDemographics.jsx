import React, { useState } from 'react'
import styles from '/src/Styles/Training.module.css'
import ParticipantCounter from '../../Layouts/ParticipantCounter';
import NumberField from '../../Layouts/NumberField';

const ParticipantDemographics = ({ formData = {}, setFormData }) => {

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

            <NumberField
              value={formData?.noOfParticipant || 0}
              onChange={(val) => setFormData({ ...formData, noOfParticipant: val })}
              min={0}
              step={1}
            />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Dealers:</label>
            <NumberField
              value={formData?.noOfDealers || 0}
              onChange={(val) => setFormData({ ...formData, noOfDealers: val })}
              min={0}
              step={1} />


          </div>



          <div className={styles.formItemNumber}>
            <label> Male:</label>
            <label>SC/ST:</label>
            <NumberField
              value={formData?.noOfSCSTMale || 0}
              onChange={(val) => setFormData({ ...formData, noOfSCSTMale: val })}
              min={0}
              step={1} />
            <label>Gen:</label>
            <NumberField 
            value={formData?.noOfGenMale|| 0}
              onChange={(val) => setFormData({ ...formData, noOfGenMale: val })}
              min={0}
              step={1}/>

          </div>
          <div className={styles.formItemNumber}>
            <label>Female:</label>
            <label>SC/ST:</label>
            <NumberField 
            value={formData?.noOfSCSTFemale || 0}
              onChange={(val) => setFormData({ ...formData, noOfSCSTFemale: val })}
              min={0}
              step={1}/>
            <label>Gen:</label>
            <NumberField 
            value={formData?.noOfGenFemale || 0}
              onChange={(val) => setFormData({ ...formData, noOfGenFemale: val })}
              min={0}
              step={1}/>

          </div>


        </div>
      </div>

    </>
  )
}

export default ParticipantDemographics