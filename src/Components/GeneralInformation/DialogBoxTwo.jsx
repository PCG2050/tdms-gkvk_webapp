import { useState, useEffect } from "react";
import ParticipantCounter from "../../Layouts/ParticipantCounter";

const DialogBoxTwo = ({
  isOpen,
  onClose,
  onSave,
  title,
  fields,
  defaultData,
  isTable1,
  isTable2,
  isTable3,
  isTable4,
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

    if (isTable1) {
      finalData = {
        date: formData.date || "",
        place: formData.village || "", // use village key
        title: formData.purpose || "", // use purpose key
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
    } else if (isTable2) {
      finalData = {
        date: formData.date || "",
        title: formData.title || "",
        place: formData.place || "",
        soilSamples: formData.soilSamples || 0,
        particulars: formData.particulars || "",
        villages: formData.villages || 0,
        samplesCollected: formData.samplesCollected || 0,
        samplesAnalyzed: formData.samplesAnalyzed || 0,
        healthCards: formData.healthCards || 0,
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
        farmers: {
          scst: formData.farmers_scst || 0,
          gen: formData.farmers_gen || 0,
        },
        amount: formData.amount || 0,
      };
    } else if (isTable3) {
      finalData = {
        campType: formData.campType || "",
        date: formData.date || "",
        place: formData.place || "",
        treated: formData.treated || 0,
        collaborators: formData.collaborators || "",
        participants: {
          male_scst: formData.participants?.male_scst || 0,
          male_gen: formData.participants?.male_gen || 0,
          female_scst: formData.participants?.female_scst || 0,
          female_gen: formData.participants?.female_gen || 0,
        },
        ext: {
          m: formData.ext?.m || 0,
          f: formData.ext?.f || 0,
        },
      };
    } else if (isTable4) {
      finalData = {
        date: formData.date || "",
        title: formData.title || "",
        place: formData.place || "",
        targetFarmers: formData.targetFarmers || "",
        participants: {
          male_scst: formData.participants?.male_scst || 0,
          male_gen: formData.participants?.male_gen || 0,
          female_scst: formData.participants?.female_scst || 0,
          female_gen: formData.participants?.female_gen || 0,
        },
        ext: {
          m: formData.ext?.m || 0,
          f: formData.ext?.f || 0,
        },
      };
    } else {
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
      !isTable1 &&
      isTable2 !== "Table2" &&
      isTable3 !== "Table3" &&
      isTable4 !== "Table4"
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

        {/* Table1 Inputs */}
        {isTable1 && (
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
              placeholder="Village / Taluk"
            />

            <input
              type="text"
              value={formData.purpose || ""}
              onChange={(e) =>
                setFormData({ ...formData, purpose: e.target.value })
              }
              placeholder="Purpose / Title"
            />

            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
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

        {/* Table2 Inputs */}
        {isTable2 && (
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
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Title of Lecture"
            />
            <input
              type="text"
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place / Taluk"
            />
            <input
              type="number"
              value={formData.soilSamples || ""}
              onChange={(e) =>
                setFormData({ ...formData, soilSamples: e.target.value })
              }
              placeholder="Soil Samples Collected & Analyzed"
            />
            <input
              type="text"
              value={formData.particulars || ""}
              onChange={(e) =>
                setFormData({ ...formData, particulars: e.target.value })
              }
              placeholder="Particulars"
            />
            {/* Number inputs for villages, samples, etc. */}

            <input
              type="number"
              value={formData.villages || ""}
              onChange={(e) =>
                setFormData({ ...formData, villages: e.target.value })
              }
              placeholder="No. of Villages"
            />

            <input
              type="number"
              value={formData.samplesCollected || ""}
              onChange={(e) =>
                setFormData({ ...formData, samplesCollected: e.target.value })
              }
              placeholder="No. of Samples Collected"
            />

            <input
              type="number"
              value={formData.samplesAnalyzed || ""}
              onChange={(e) =>
                setFormData({ ...formData, samplesAnalyzed: e.target.value })
              }
              placeholder="No. of Samples Analyzed"
            />

            <input
              type="number"
              value={formData.healthCards || ""}
              onChange={(e) =>
                setFormData({ ...formData, healthCards: e.target.value })
              }
              placeholder="No. of Soil Health Cards Issued"
            />

            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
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

            <strong>Farmers</strong>
            <div style={{ display: "flex", gap: "16px" }}>
              <label>SC/ST</label>
              <ParticipantCounter
                value={formData.farmers_scst || 0}
                onChange={(val) =>
                  setFormData({ ...formData, farmers_scst: val })
                }
              />
              <label>Gen</label>
              <ParticipantCounter
                value={formData.farmers_gen || 0}
                onChange={(val) =>
                  setFormData({ ...formData, farmers_gen: val })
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

            <input
              type="number"
              value={formData.amount || ""}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              placeholder="Amount Realized (Rs.)"
            />
          </>
        )}

        {/* Table3 Inputs */}
        {isTable3 && (
          <>
            <input
              type="text"
              value={formData.campType || ""}
              onChange={(e) =>
                setFormData({ ...formData, campType: e.target.value })
              }
              placeholder="Animal / Health Camp"
            />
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
              placeholder="Place / Taluk"
            />
            <input
              type="number"
              value={formData.treated || ""}
              onChange={(e) =>
                setFormData({ ...formData, treated: e.target.value })
              }
              placeholder="No. of Animals / Humans Treated"
            />
            <input
              type="text"
              value={formData.collaborators || ""}
              onChange={(e) =>
                setFormData({ ...formData, collaborators: e.target.value })
              }
              placeholder="Collaborators"
            />

            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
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

        {/* Table4 Inputs */}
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
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Title of Demonstration"
            />
            <input
              type="text"
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place / Taluk"
            />
            <input
              type="text"
              value={formData.targetFarmers || ""}
              onChange={(e) =>
                setFormData({ ...formData, targetFarmers: e.target.value })
              }
              placeholder="Target Farmers"
            />
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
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

        {/* Generic fields */}
        {!isTable1 &&
          !isTable2 &&
          !isTable3 &&
          !isTable4 &&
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
    maxHeight: "90vh",
    overflowY: "auto",
  },
};

export default DialogBoxTwo;
