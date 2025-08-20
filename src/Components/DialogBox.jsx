import React, { useState, useEffect } from "react";
import ParticipantCounter from "../Layouts/ParticipantCounter";

const DialogBox = ({
  isOpen,
  onClose,
  onSave,
  title,
  defaultData,
  fields,
  isFilm,
}) => {
  const [formData, setFormData] = useState({});

  // pre-fill when editing
  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    } else if (fields) {
      // ✅ check before calling forEach
      const initialData = {};
      fields.forEach((f) => {
        initialData[f.name] = "";
      });
      setFormData(initialData);
    } else {
      setFormData({}); // film case
    }
  }, [defaultData, fields]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    let finalData;

    if (isFilm) {
      finalData = {
        date: formData.date,
        place: formData.place,
        eventtype: formData.eventtype,
        film: formData.film,
        participants: {
          male_scst: formData.male_scst || 0,
          male_gen: formData.male_gen || 0,
          female_scst: formData.female_scst || 0,
          female_gen: formData.female_gen || 0,
        },
        ext: {
          m: formData.ext_m || 0,
          f: formData.ext_f || 0,
        },
      };
    } else {
      // normal sections
      const resetData = {};
      fields.forEach((f) => {
        resetData[f.name] = formData[f.name] || "";
      });
      finalData = resetData;
    }

    onSave(finalData);

    // reset form
    if (!isFilm) {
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

        {isFilm ? (
          <>
            {/* Hardcoded + Reusable Participant Counters for Film */}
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
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place"
            />

            <input
              type="text"
              value={formData.eventtype || ""}
              onChange={(e) =>
                setFormData({ ...formData, eventtype: e.target.value })
              }
              placeholder="Related to what event"
            />

            <input
              type="text"
              value={formData.film || ""}
              onChange={(e) =>
                setFormData({ ...formData, film: e.target.value })
              }
              placeholder="Title of the Film"
            />
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              {/* Male */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <div>
                  <strong>Male</strong>
                </div>
                <div
                  style={{ display: "flex", gap: "16px", alignItems: "center" }}
                >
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
              </div>

              {/* Female */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <div>
                  <strong>Female</strong>
                </div>
                <div
                  style={{ display: "flex", gap: "16px", alignItems: "center" }}
                >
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

              {/* Extension Personnel */}
              <div>
                  <strong>Extension Personnel</strong>
                </div>
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <label>(M)</label>
                <ParticipantCounter
                  
                  value={formData.ext_m || 0}
                  onChange={(val) => setFormData({ ...formData, ext_m: val })}
                />
                <label>(F)</label>
                <ParticipantCounter
                  
                  value={formData.ext_f || 0}
                  onChange={(val) => setFormData({ ...formData, ext_f: val })}
                />
              </div>
            </div>
          </>
        ) : (
          /* 👇 Your existing dynamic field rendering for all other sections */
          fields.map((field) => (
            <input
              key={field.name}
              type={field.type}
              value={formData[field.name] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [field.name]: e.target.value })
              }
              placeholder={field.label}
            />
          ))
        )}

        <div style={{ marginTop: "10px" }}>
          <button onClick={handleSubmit}>Save</button>
          <button onClick={onClose} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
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
  },
  inputGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
};
export default DialogBox;
