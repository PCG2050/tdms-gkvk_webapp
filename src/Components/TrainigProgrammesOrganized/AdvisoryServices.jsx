import React, {useState} from 'react'
import ParticipantCounter from '../../Layouts/ParticipantCounter'
import styles from '/src/Styles/Training.module.css'

const AdvisoryServices = () => {

  const [counter, setCounter] = useState({
    countFacebookSms: 0,
    countRegisteredFarmerSms: 0,
    countWhatsAppGrp: 0,
    countWhatsAppSms: 0,
    countAnsweredWhatsAppQuery: 0,
    countPhoneCalls: 0,
    countFtFDiscussion: 0,
    countGD: 0,
    countEmailSent: 0,
    countNewsPaperCoverage: 0,
    countBenefeciaries: 0
  });
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Facebook SMS"}
              value={counter.countFacebookSms}
              onChange={(val) => 
                setCounter({...counter, countFacebookSms: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of SMS sent to registered farmers"}
              value={counter.countRegisteredFarmerSms}
              onChange={(val) => 
                setCounter({...counter, countRegisteredFarmerSms: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of WhatsApp Groups"}
              value={counter.countWhatsAppGrp}
              onChange={(val) => 
                setCounter({...counter, countWhatsAppGrp: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of WhatsApp SMS"}
              value={counter.countWhatsAppSms}
              onChange={(val) => 
                setCounter({...counter, countWhatsAppSms: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Answered WhatsApp Queries"}
              value={counter.countAnsweredWhatsAppQuery}
              onChange={(val) => 
                setCounter({...counter, countAnsweredWhatsAppQuery: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Phone Calls"}
              value={counter.countPhoneCalls}
              onChange={(val) => 
                setCounter({...counter, countPhoneCalls: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Face to Face Discussions"}
              value={counter.countFtFDiscussion}
              onChange={(val) => 
                setCounter({...counter, countFtFDiscussion: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Group Discussions"}
              value={counter.countGD}
              onChange={(val) => 
                setCounter({...counter, countGD: val})
              }
            />

          </div>
          
          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Emails sent"}
              value={counter.countEmailSent}
              onChange={(val) => 
                setCounter({...counter, countEmailSent: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of News Paper Coverage"}
              value={counter.countNewsPaperCoverage}
              onChange={(val) => 
                setCounter({...counter, countNewsPaperCoverage: val})
              }
            />

          </div>

          <div className={styles.formItem}>
            <ParticipantCounter
              label = {"No of Benefeciaries"}
              value={counter.countBenefeciaries}
              onChange={(val) => 
                setCounter({...counter, countBenefeciaries: val})
              }
            />

          </div>
        </div>
      </div>
    </>
  )
}

export default AdvisoryServices