import { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../../Layouts/Header";
import UploadPhoto from "../../Layouts/UploadPhoto";
import styles from '/src/Styles/Stepper.module.css';
import { FaArrowLeft } from "react-icons/fa";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";

const Other = ({ onSubmit, editData, type }) => {
  const { redirectPath } = useContext(LoginUserContext); // dynamic redirect path per institute
  const navigate = useNavigate();
  const location = useLocation();
  const { label } = location.state || { label: "" };

  const [formData, setFormData] = useState({
    titlename: editData?.titlename || "",
    activityName: editData?.activityName || "",
    photo: editData?.photo || null,
  });

  const handleSubmit = () => {
    if (onSubmit) onSubmit(formData);

    alert("Form Successfully Submitted!!");

    // Navigate to institute-specific history page
    if (redirectPath) {
      navigate(redirectPath);
    } else {
      navigate("/mainLayout"); // fallback
    }
  };

  return (
    <>
      <Header />

      <button
        onClick={() => navigate(redirectPath || "/mainLayout")}
        className={styles.landingBack}
      >
        <FaArrowLeft /> Back
      </button>

      <div className={styles.stepperLabel}>
        <div className={styles.stepperLabel1}>
          {label && <h2 className={styles.dropdownLabel}>{label}</h2>}
        </div>
      </div>

      <div
        style={{
          padding: "30px",
          borderRadius: "10px",
          maxWidth: "600px",
          width: "95%",
          margin: "20px auto",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ border: "2px solid black", padding: "20px", borderRadius: "5px" }}>
          {/* Title */}
          <div className={styles.formItem} style={{ paddingLeft: "1em", marginBottom: "20px" }}>
            <label>Title:</label>
            <input
              type="text"
              value={formData.titlename}
              onChange={(e) =>
                setFormData({ ...formData, titlename: e.target.value })
              }
              placeholder="Enter Title"
            />
          </div>

          {/* Description */}
          <div className={styles.formItem}>
            <label style={{ marginTop: "20px", paddingLeft: "1em" }}>Description:</label>
            <textarea
              value={formData.activityName}
              maxLength={200}
              onChange={(e) =>
                setFormData({ ...formData, activityName: e.target.value })
              }
              style={{
                width: "90%",
                minHeight: "100px",
                border: "1px solid #ce5d13",
                borderRadius: "5px",
                backgroundColor: "whitesmoke",
                fontSize: "14px",
                resize: "vertical",
                marginLeft: "1em",
              }}
              placeholder="Enter Other Activities"
            />
            <div style={{ fontSize: "12px", color: "rgb(81, 70, 180)", marginTop: "5px", paddingLeft: "1em" }}>
              {formData.activityName.length}/200 characters
            </div>
          </div>

          {/* Photo Upload */}
          <UploadPhoto
            fieldKey="fundReleaseSanctionLetter"
            label="Upload Photo/Video/file:"
            note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, .mp4 max 5MB)"
            accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg, .mp4"
            maxSizeMB={5}
            formData={formData}
            setFormData={setFormData}
          />
        </div>

        <button
          type='button'
          className={styles.backButton}
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default Other;
