import React, { useState, useEffect } from "react";
import ParticipantCounter from "../../Layouts/ParticipantCounter";

const DialogBoxOne = ({
  isOpen,
  onClose,
  onSave,
  title,
  defaultData,
  fields,
  isFilm,
  isExpert,
}) => {
  const [formData, setFormData] = useState({});

  // Pre-fill on edit
  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    } else if (fields) {
      const initialData = {};
      fields.forEach((f) => {
        initialData[f.name] = "";
      });
      setFormData(initialData);
    } else {
      setFormData({});
    }
  }, [defaultData, fields]);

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
    } else if (isExpert === "expert") {
      finalData = {
        date: formData.date,
        center: formData.center,
        purpose: formData.purpose,
        farmers: formData.farmers || 0,
        officials: formData.officials || 0,
      };
    } else {
      const resetData = {};
      fields.forEach((f) => {
        resetData[f.name] = formData[f.name] || "";
      });
      finalData = resetData;
    }

    onSave(finalData);

    if (!isFilm && isExpert !== "expert") {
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

        {/* Film Section */}
        {isFilm && (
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

            {/* Participants */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <strong>Male</strong>
              </div>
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

              <div>
                <strong>Female</strong>
              </div>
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
            </div>
          </>
        )}

        {/* Expert Section */}
        {!isFilm && isExpert === "expert" && (
          <>
            <input
              type="date"
              value={formData.date || ""}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
            <input
              type="text"
              value={formData.center || ""}
              placeholder="Participating Center"
              onChange={(e) =>
                setFormData({ ...formData, center: e.target.value })
              }
            />
            <input
              type="text"
              value={formData.purpose || ""}
              placeholder="Purpose"
              onChange={(e) =>
                setFormData({ ...formData, purpose: e.target.value })
              }
            />

            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <label>Farmers:</label>
              <ParticipantCounter
                value={formData.farmers || 0}
                onChange={(val) =>
                  setFormData({ ...formData, farmers: val })
                }
              />
              <label>Officials:</label>
              <ParticipantCounter
                value={formData.officials || 0}
                onChange={(val) =>
                  setFormData({ ...formData, officials: val })
                }
              />
              <label>
                Total: {(formData.farmers || 0) + (formData.officials || 0)}
              </label>
            </div>
          </>
        )}

        {/* Other Sections */}
        {!isFilm && isExpert !== "expert" &&
          fields.map((field) => (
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
                        setFormData({ ...formData, [field.name]: e.target.value })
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

        {/* Action Buttons */}
        <div style={{ marginTop: "20px" }}>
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
};

export default DialogBoxOne;
