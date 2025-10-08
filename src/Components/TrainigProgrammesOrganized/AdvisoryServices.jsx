import React, { useState } from 'react'
import ParticipantCounter from '../../Layouts/ParticipantCounter'
import styles from '/src/Styles/Training.module.css'
import NumberField from '../../Layouts/NumberField';

const AdvisoryServices = ({ formData = {}, setFormData }) => {

  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`} >
        <div className={`${styles.formGroup1}`} >
          <div className={styles.formItemNumber}>
            <label>No of Facebook SMS</label>
            <NumberField
              value={formData?.noOfFacebookSms || 0}
              onChange={(val) => setFormData({ ...formData, noOfFacebookSms: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of SMS sent to registered farmers</label>
            <NumberField
              value={formData?.noOfFarmerSms || 0}
              onChange={(val) => setFormData({ ...formData, noOfFarmerSms: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of WhatsApp Groups</label>
            <NumberField
              value={formData?.noOfWhatsAppGrp || 0}
              onChange={(val) => setFormData({ ...formData, noOfWhatsAppGrp: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of WhatsApp SMS</label>
            <NumberField
              value={formData?.noOfWhatsAppSms || 0}
              onChange={(val) => setFormData({ ...formData, noOfWhatsAppSms: val })}
              min={0}
              step={1} />
          </div>

          <div className={styles.formItemNumber}>
            <label>No of Answered WhatsApp Queries</label>
            <NumberField
              value={formData?.noOfAnsQuery || 0}
              onChange={(val) => setFormData({ ...formData, noOfAnsQuery: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Phone Calls</label>
            <NumberField
              value={formData?.noOfPhoneCalls || 0}
              onChange={(val) => setFormData({ ...formData, noOfPhoneCalls: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Face to Face Discussions</label>
            <NumberField
              value={formData?.noOfFtFDisc || 0}
              onChange={(val) => setFormData({ ...formData, noOfFtFDisc: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Group Discussions</label>
            <NumberField
              value={formData?.noOfGdDisc || 0}
              onChange={(val) => setFormData({ ...formData, noOfGdDisc: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Emails sent</label>
            <NumberField
              value={formData?.noOfEmaleSent || 0}
              onChange={(val) => setFormData({ ...formData, noOfEmaleSent: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of News Paper Coverage</label>
            <NumberField
              value={formData?.noOfNewsCoverage || 0}
              onChange={(val) => setFormData({ ...formData, noOfNewsCoverage: val })}
              min={0}
              step={1} />

          </div>

          <div className={styles.formItemNumber}>
            <label>No of Benefeciaries</label>
            <NumberField
              value={formData?.noOfBenefeciaries || 0}
              onChange={(val) => setFormData({ ...formData, noOfBenefeciaries: val })}
              min={0}
              step={1} />

          </div>
        </div>
      </div>
    </>
  )
}

export default AdvisoryServices