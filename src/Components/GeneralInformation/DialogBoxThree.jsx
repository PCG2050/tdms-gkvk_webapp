import { useState, useEffect } from "react";
import ParticipantCounter from "../../Layouts/ParticipantCounter";

const DialogBoxThree = ({
  isOpen,
  onClose,
  onSave,
  title,
  fields,
  defaultData,
  isTable3,
  isTable4,
  isTable5,
  isTable6,
}) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    } else if (fields && fields.length > 0) {
      const initialData = {};
      fields.forEach((f) => {
        initialData[f.name] = "";
      });
      setFormData(initialData);
    } else {
      setFormData({});
    }
  }, [defaultData, fields, isOpen]);

  const handleSubmit = () => {
    let finalData = {};
    if (isTable3) {
      finalData = {
        date: formData.date || "", // Maps to <td>{item.date}</td>
        place: formData.village || "", // Maps to <td>{item.place}</td>
        participants: {
          // Maps to the 4 participant columns
          male_scst: formData.male_scst || 0, // <td>{item.participants?.male_scst || 0}</td>
          male_gen: formData.male_gen || 0, // <td>{item.participants?.male_gen || 0}</td>
          female_scst: formData.female_scst || 0, // <td>{item.participants?.female_scst || 0}</td>
          female_gen: formData.female_gen || 0, // <td>{item.participants?.female_gen || 0}</td>
        },
        ext: {
          // Maps to Extn. Personnel columns
          m: formData.ext_m || 0, // <td>{item.ext?.m || 0}</td>
          f: formData.ext_f || 0, // <td>{item.ext?.f || 0}</td>
        },
      };
    } else if (isTable4) {
       finalData = {
        date: formData.date || "", // Maps to <td>{item.date}</td>
        crop: formData.crop || "", // Maps to <td>{item.crop}</td>
        village: formData.village || "", // Maps to <td>{item.village}</td>
        participants: {
          // Maps to participant columns
          male_scst: formData.male_scst || 0, // Male SC/ST
          male_gen: formData.male_gen || 0, // Male Gen
          female_scst: formData.female_scst || 0, // Female SC/ST
          female_gen: formData.female_gen || 0, // Female Gen
        },
        extensionPersonnel: {
          // Maps to Extension Personnel columns
          m: formData.ext_m || 0, // Male extension personnel
          f: formData.ext_f || 0, // Female extension personnel
        },
      };
    } else if (isTable5) {

      finalData = {
        male_scst: formData.male_scst || 0, // Maps to <td>{item.male_scst || 0}</td>
        male_gen: formData.male_gen || 0, // Maps to <td>{item.male_gen || 0}</td>
        female_scst: formData.female_scst || 0, // Maps to <td>{item.female_scst || 0}</td>
        female_gen: formData.female_gen || 0, // Maps to <td>{item.female_gen || 0}</td>
      };
    } else if (isTable6) {
       finalData = {
        date: formData.date || "", // Maps to <td>{item.date}</td>
        male_scst: formData.male_scst || 0, // Male SC/ST
        male_gen: formData.male_gen || 0, // Male Gen
        female_scst: formData.female_scst || 0, // Female SC/ST
        female_gen: formData.female_gen || 0, // Female Gen
        daysStayed: formData.daysStayed || 0, // Maps to <td>{item.daysStayed || 0}</td>
        purpose: formData.purpose || "-", // Maps to <td>{item.purpose || "-"}</td>
        amountGenerated: formData.amountGenerated || 0, // Maps to <td>{item.amountGenerated || 0}</td>
      };
    }
      else {
      // Generic fields
      const resetData = {};
      fields.forEach((f) => {
        resetData[f.name] = formData[f.name] || "";
      });
      finalData = resetData;
    }

    onSave(finalData);

    // Reset form after save
    if (
      !isTable3 &&
      !isTable4  &&
      !isTable5  &&
      !isTable6 
    ) {
      const resetData = {};
      fields.forEach((f) => {
        resetData[f.name] = "";
      });
      setFormData(resetData);
    } else {
      setFormData({});
    }
    
  };

   if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.dialog}>
        <h2>{title}</h2>
        
        {isTable3 && (
  <>
    <input
      type="date"
      value={formData.date || ""}
      onChange={(e) =>
        setFormData({ ...formData, date: e.target.value })
      }
      placeholder="Date"
    />
    <input
      type="text"
      value={formData.village || ""}
      onChange={(e) =>
        setFormData({ ...formData, village: e.target.value })
      }
      placeholder="Village / Place"
    />
   

    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <strong>Male</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.male_scst || 0}
          onChange={(val) =>
            setFormData({ ...formData, male_scst: val })
          }
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.male_gen || 0}
          onChange={(val) =>
            setFormData({ ...formData, male_gen: val })
          }
        />
      </div>

      <strong>Female</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.female_scst || 0}
          onChange={(val) =>
            setFormData({ ...formData, female_scst: val })
          }
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.female_gen || 0}
          onChange={(val) =>
            setFormData({ ...formData, female_gen: val })
          }
        />
      </div>
    </div>

    <div>
      <strong>Extension Personnel</strong>
    </div>
    <div style={{ display: "flex", gap: "16px" }}>
      <label>M</label>
      <ParticipantCounter
        value={formData.ext_m || 0}
        onChange={(val) => setFormData({ ...formData, ext_m: val })}
      />
      <label>F</label>
      <ParticipantCounter
        value={formData.ext_f || 0}
        onChange={(val) => setFormData({ ...formData, ext_f: val })}
      />
    </div>
  </>
)}

{isTable4 && (
  <>
    <input
      type="date"
      value={formData.date || ""}
      onChange={(e) =>
        setFormData({ ...formData, date: e.target.value })
      }
      placeholder="Date"
    />
    <input
      type="text"
      value={formData.crop || ""}
      onChange={(e) =>
        setFormData({ ...formData, crop: e.target.value })
      }
      placeholder="Crop / Variety / Technology"
    />
    <input
      type="text"
      value={formData.village || ""}
      onChange={(e) =>
        setFormData({ ...formData, village: e.target.value })
      }
      placeholder="Village / Taluk"
    />

    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <strong>Male</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.male_scst || 0}
          onChange={(val) =>
            setFormData({ ...formData, male_scst: val })
          }
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.male_gen || 0}
          onChange={(val) =>
            setFormData({ ...formData, male_gen: val })
          }
        />
      </div>

      <strong>Female</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.female_scst || 0}
          onChange={(val) =>
            setFormData({ ...formData, female_scst: val })
          }
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.female_gen || 0}
          onChange={(val) =>
            setFormData({ ...formData, female_gen: val })
          }
        />
      </div>
    </div>

    <div>
      <strong>Extension Personnel</strong>
    </div>
    <div style={{ display: "flex", gap: "16px" }}>
      <label>M</label>
      <ParticipantCounter
        value={formData.ext_m || 0}
        onChange={(val) => setFormData({ ...formData, ext_m: val })}
      />
      <label>F</label>
      <ParticipantCounter
        value={formData.ext_f || 0}
        onChange={(val) => setFormData({ ...formData, ext_f: val })}
      />
    </div>
  </>
)}


{isTable5 && (
  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
    <strong>Male</strong>
    <div style={{ display: "flex", gap: "16px" }}>
      <label>SC/ST</label>
      <ParticipantCounter
        value={formData.male_scst || 0}
        onChange={(val) => setFormData({ ...formData, male_scst: val })}
      />
      <label>Gen</label>
      <ParticipantCounter
        value={formData.male_gen || 0}
        onChange={(val) => setFormData({ ...formData, male_gen: val })}
      />
    </div>

    <strong>Female</strong>
    <div style={{ display: "flex", gap: "16px" }}>
      <label>SC/ST</label>
      <ParticipantCounter
        value={formData.female_scst || 0}
        onChange={(val) => setFormData({ ...formData, female_scst: val })}
      />
      <label>Gen</label>
      <ParticipantCounter
        value={formData.female_gen || 0}
        onChange={(val) => setFormData({ ...formData, female_gen: val })}
      />
    </div>
  </div>
)}



{isTable6 && (
  <>
    <input
      type="date"
      value={formData.date || ""}
      onChange={(e) =>
        setFormData({ ...formData, date: e.target.value })
      }
      placeholder="Date"
    />

    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <strong>Male</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.male_scst || 0}
          onChange={(val) => setFormData({ ...formData, male_scst: val })}
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.male_gen || 0}
          onChange={(val) => setFormData({ ...formData, male_gen: val })}
        />
      </div>

      <strong>Female</strong>
      <div style={{ display: "flex", gap: "16px" }}>
        <label>SC/ST</label>
        <ParticipantCounter
          value={formData.female_scst || 0}
          onChange={(val) => setFormData({ ...formData, female_scst: val })}
        />
        <label>Gen</label>
        <ParticipantCounter
          value={formData.female_gen || 0}
          onChange={(val) => setFormData({ ...formData, female_gen: val })}
        />
      </div>
    </div>

    <input
      type="number"
      value={formData.daysStayed || 0}
      onChange={(e) =>
        setFormData({ ...formData, daysStayed: e.target.value })
      }
      placeholder="No. of Days Stayed"
    />
    <input
      type="text"
      value={formData.purpose || ""}
      onChange={(e) =>
        setFormData({ ...formData, purpose: e.target.value })
      }
      placeholder="Purpose"
    />
    <input
      type="number"
      value={formData.amountGenerated || 0}
      onChange={(e) =>
        setFormData({ ...formData, amountGenerated: e.target.value })
      }
      placeholder="Amount Generated (Rs.)"
    />
  </>
)}





        {/* Generic fields */}
        {!isTable3 &&
          !isTable4 &&
          !isTable5 &&
          !isTable6 &&
          fields?.map((field) => (
            <div key={field.name} style={{ marginBottom: "10px" }}>
              <label>{field.label}:</label>
              {field.type === "radio" ? (
                field.options.map((opt) => (
                  <label key={opt} style={{ marginRight: "10px" }}>
                    <input
                      type="radio"
                      name={field.name}
                      value={opt}
                      checked={formData[field.name] === opt}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        })
                      }
                    />
                    {opt}
                  </label>
                ))
              ) : (
                <input
                  type={field.type}
                  value={formData[field.name] || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.name]: e.target.value })
                  }
                  placeholder={field.placeholder || ""}
                  min={field.type === "number" ? 0 : undefined}
                />
              )}
            </div>
          ))}

        <div style={{ marginTop: "20px" }}>
          <button onClick={handleSubmit}>Save</button>
          <button onClick={onClose} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </div>






        </div>
        </div>

  )
  
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  dialog: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    minWidth: "300px",
    maxHeight: "90vh",
    overflowY: "auto",
  },
};

export default DialogBoxThree;
