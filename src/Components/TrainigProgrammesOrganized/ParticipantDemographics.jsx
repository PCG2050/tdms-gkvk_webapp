import React, {useState} from 'react'
import styles from '/src/Styles/Training.module.css'

const ParticipantDemographics = () => {

  const [checkGender, setCheckGender] = useState();
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItem}>
            <label>Number of Participants:</label>
            <input
              type="number"
              placeholder="Enter number of participants"
            />

          </div>
        

        
          <div className={styles.formItem1} style={{border: '1px solid black'}}>
            <label>Gender</label>
            <div className={styles.radioGroup}>
              <label >
                <input type='radio' name='gender' value='male' className={styles.colorRadio} checked={checkGender === 'male'}
                  onChange={(e) => setCheckGender(e.target.value)} />  Male
              </label>
              <label>
                <input type='radio' name='gender' value='female' className={styles.colorRadio} checked={checkGender === 'female'}
                  onChange={(e) => setCheckGender(e.target.value)} /> Female
              </label>
            </div>

            {checkGender === 'male' &&
              <div className={styles.radioGroup}>
                <label >
                  <input type='radio' name='genderCaste' value='sc/st' className={styles.colorRadio} 
                     />  SC/ST
                </label>
                <label>
                  <input type='radio' name='genderCaste' value='gen' className={styles.colorRadio} 
                    /> Gen
                </label>
              </div>
            }

            {checkGender === 'female' &&
              <div className={styles.radioGroup}>
                <label >
                  <input type='radio' name='genderCaste' value='sc/st' className={styles.colorRadio} 
                     />  SC/ST
                </label>
                <label>
                  <input type='radio' name='genderCaste' value='gen' className={styles.colorRadio} 
                    /> Gen
                </label>
              </div>
            }



          </div>

          <div className={styles.formItem}>
            <label>Number of Dealers:</label>
            <input
              type="number"
              placeholder="Enter number of dealers"
            />

          </div>
        </div>
      </div>

    </>
  )
}

export default ParticipantDemographics