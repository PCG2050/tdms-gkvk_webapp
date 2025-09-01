import { useState } from "react";
import Header from "../../Layouts/Header";
import styles from '/src/Styles/Stepper.module.css'
import { useNavigate } from "react-router-dom";
const Other = ({ onSubmit, editData, type, redirectPath }) => {
  const [formData, setFormData] = useState({
    activityName: editData?.activityName || "",
    photo: editData?.photo || null,
  });

  const navigate = useNavigate();

const handleSubmit = () => {
    if(onSubmit) {
      onSubmit(formData);
    }
    alert("Form Successfully Submitted!!");
    navigate('/modifyAnyActivity')
}

  return (
    <>
      <Header />
      <div
        style={{
          padding: "30px",
          borderRadius: "10px",
          maxWidth: "600px",   // much wider container
          width: "95%",
          margin: "20px auto",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ border: "2px solid black", padding: "20px", borderRadius: "5px" }}>
          <p
            style={{
              fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
              fontWeight: "bold",
              marginBottom: "20px",
              textAlign: "center",
              color: "rgb(30, 15, 165)"
            }}
          >
            Other Activity
          </p>

          {/* Activity Name */}
          <div style={{ marginBottom: "20px" }}>
            {/* <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "8px",
              fontSize: "clamp(0.9rem, 2vw, 1rem)",
            }}
          >
            Activity Name
          </label> */}
            <textarea
              value={formData.activityName}
              maxLength={200}
              onChange={(e) =>
                setFormData({ ...formData, activityName: e.target.value })
              }
              style={{
                width: "100%",
                minHeight: "80px", // bigger textarea
                border: "1px solid #ce5d13",
                borderRadius: "5px",
                backgroundColor: "whitesmoke",
                fontSize: "14px",
                resize: "vertical", // allow user to resize
              }}
              placeholder="Enter Other Activities"
            />
            <div style={{ fontSize: "12px", color: "rgb(81, 70, 180)", marginTop: "5px" }}>
              {formData.activityName.length}/200 characters
            </div>
          </div>

          {/* Photo Upload */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "8px",
                fontSize: "clamp(0.9rem, 2vw, 1rem)",
                color: "rgb(30, 15, 165)"
              }}
            >
              Photo Upload
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData({ ...formData, photo: e.target.files[0] })
              }
            />
          </div>

          {/* Show file name */}
          {/* {formData.photo && (
          <span
            style={{
              fontSize: "12px",
              display: "block",
              color: "#555",
              marginTop: "5px",
            }}
          >
            {formData.photo.name}
          </span> */}
          {/* )} */}
        </div>

        <button type='button' className={styles.backButton} onClick={handleSubmit} >

          Submit
        </button>
      </div>
    </>
  );
};

export default Other;
