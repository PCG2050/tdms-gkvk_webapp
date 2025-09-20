import React from "react";
import styles from "/src/Styles/Training.module.css";
import UploadPhoto from "../../Layouts/UploadPhoto";
const Publisher = ({ formData = {}, setFormData }) => {
  return (
    <>
    
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
         <div className={` ${styles.formGroup3}`}>
          <label htmlFor="publisher" style={{fontSize:"24px", paddingLeft:"30px"}}> Publisher</label>
          </div>
        <div className={`${styles.formGroup1}`}>
          
          <div className={styles.formItem}>
            <UploadPhoto
              fieldKey="broucher"
              label="Broucher:"
              note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, max 2MB)"
              accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg."
              maxSizeMB = {5}
              formData={formData}
              setFormData={setFormData}
              className={` ${styles.formItem}`}
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Publisher Name:</label>
            <input
              type="text"
              placeholder="Enter Publisher Name"
              value={formData?.publisherName || ""}
              onChange={(e) =>
                setFormData({ ...formData, publisherName: e.target.value })
              }
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Institution Name:</label>
            <input
              type="text"
              placeholder="Enter Institution Name"
              value={formData?.institutionName || ""}
              onChange={(e) =>
                setFormData({ ...formData, institutionName: e.target.value })
              }
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Address:</label>
            <input
              type="text"
              placeholder="Enter Address"
              value={formData?.address || ""}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
            />
          </div>

        </div>
      </div>
    </>
  );
};

export default Publisher;
