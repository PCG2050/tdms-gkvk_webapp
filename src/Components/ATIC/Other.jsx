import { useState } from "react";

const Other = () => {
  const [formData, setFormData] = useState({
    activityName: "",
    photo: null,
  });

  return (
    <div
      style={{
        padding: "20px",
       
        borderRadius: "10px",
        maxWidth: "80vh",
        margin: "0 auto",
        backgroundColor: "#fff",
      }}
    >
      <div style={{border:"2px solid black", padding:"10px", borderRadius:"5px"}}>
      <p
        style={{
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          fontWeight: "bold",
          marginBottom: "20px",
          color: "black",
        }}
      >
        Other Activity
      </p>

      {/* Activity Name */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <label
          style={{
            minWidth: "120px",
            fontWeight: "bold",
            marginRight: "10px",
            fontSize: "clamp(0.5rem, 2vw, 1rem)",
          }}
        >
          Activity Name
        </label>
        <input
          type="text"
          value={formData.activityName}
          onChange={(e) =>
            setFormData({ ...formData, activityName: e.target.value })
          }
          style={{
            flex: "0 0 250px",
            padding: "8px",
            border: "1px solid #ce5d13",
            borderRadius: "5px",
            backgroundColor: "whitesmoke",
          }}
        />
      </div>

      {/* Photo Upload */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <label
          style={{
            minWidth: "120px",
            fontWeight: "bold",
            marginRight: "10px",
            fontSize: "clamp(0.5rem, 2vw, 1rem)",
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
      {formData.photo && (
        <span
          style={{
            marginLeft: "130px", // aligns under input
            fontSize: "12px",
            display: "block",
            color: "#555",
          }}
        >
          {formData.photo.name}
        </span>
      )}
    </div>
    </div>
  );
};

export default Other;
