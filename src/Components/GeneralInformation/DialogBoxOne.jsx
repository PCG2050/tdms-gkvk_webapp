import React, { useState, useEffect } from "react";
import NumberField from "/src/Layouts/NumberField";
import styles from "/src/Styles/DialogBox.module.css";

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
    if (isFilm) {
      setFormData({
        date: defaultData.date || "",
        place: defaultData.place || "",
        eventtype: defaultData.eventtype || "",
        film: defaultData.film || "",
        male_scst: defaultData.participants?.male_scst || 0,
        male_gen: defaultData.participants?.male_gen || 0,
        female_scst: defaultData.participants?.female_scst || 0,
        female_gen: defaultData.participants?.female_gen || 0,
        ext_m: defaultData.ext?.m || 0,
        ext_f: defaultData.ext?.f || 0,
      });
    } else {
      setFormData(defaultData);
    }
  } else if (fields) {
    const initialData = {};
    fields.forEach((f) => {
      initialData[f.name] = "";
    });
    setFormData(initialData);
  } else {
    setFormData({});
  }
}, [defaultData, fields, isFilm]);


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
    <div className={styles.dialogOverlay}>
      <div className={styles.dialogBox}>
        <h2 className={styles.dialogTitle}>{title}</h2>

        {/* Film Section */}
        {isFilm && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Date</label>
            <input
              className={styles.formInput}
              type="date"
              value={formData.date || ""}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              placeholder="Date"
            />
            <label className={styles.formLabel}>Place</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place"
            />
            <label className={styles.formLabel}>Related to what event</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.eventtype || ""}
              onChange={(e) =>
                setFormData({ ...formData, eventtype: e.target.value })
              }
              placeholder="Related to what event"
            />
            <label className={styles.formLabel}>Title of film</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.film || ""}
              onChange={(e) =>
                setFormData({ ...formData, film: e.target.value })
              }
              placeholder="Title of the Film"
            />

            {/* Participants */}
            <div className={styles.formGroup1}>
              <div className={styles.formItemNumber}>
                <div>
                  <strong style={{color:"rgb(30, 15, 165)"}}>Male</strong>
                </div>

                <div className={styles.counterflex}>
                  <div className={styles.formItem}>
                    <label>SC/ST</label>
                    <NumberField
                      value={formData.male_scst || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, male_scst: val })
                      }
                    />
                  </div>

                  <div className={styles.formItem}>
                    <label>Gen</label>
                    <NumberField
                      value={formData.male_gen || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, male_gen: val })
                      }
                    />
                  </div>
                </div>

                <div>
                  <strong style={{color:"rgb(30, 15, 165)"}}>Female</strong>
                </div>
                <div className={styles.counterflex}>
                  <div className={styles.formItem}>
                    <label>SC/ST</label>
                    <NumberField
                      value={formData.female_scst || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, female_scst: val })
                      }
                    />
                  </div>
                  <div className={styles.formItem}>
                    <label>Gen</label>
                    <NumberField
                      value={formData.female_gen || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, female_gen: val })
                      }
                    />
                  </div>
                </div>

                <div>
                  <strong style={{color:"rgb(30, 15, 165)"}}>Extension Personnel</strong>
                </div>
                <div className={styles.counterflex}>
                  <div className={styles.formItem}>
                    <label>M</label>
                    <NumberField
                      value={formData.ext_m || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, ext_m: val })
                      }
                    />
                  </div>

                  <div className={styles.formItem}>
                    <label>F</label>
                    <NumberField
                      value={formData.ext_f || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, ext_f: val })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Expert Section */}
        {!isFilm && isExpert === "expert" && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Date</label>
            <input
              className={styles.formInput}
              type="date"
              value={formData.date || ""}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
            <label className={styles.formLabel}>Center</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.center || ""}
              placeholder="Participating Center"
              onChange={(e) =>
                setFormData({ ...formData, center: e.target.value })
              }
            />
            <label className={styles.formLabel}>Purpose</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.purpose || ""}
              placeholder="Purpose"
              onChange={(e) =>
                setFormData({ ...formData, purpose: e.target.value })
              }
            />
            <div className={styles.formItemNumber}>
              <div className={styles.counterflex}>
                <div className={styles.formItem}>
                  <label>Farmers:</label>
                  <NumberField
                    value={formData.farmers || 0}
                    onChange={(val) =>
                      setFormData({ ...formData, farmers: val })
                    }
                  />
                </div>

                <div className={styles.formItem}>
                  <label>Officials:</label>
                  <NumberField
                    value={formData.officials || 0}
                    onChange={(val) =>
                      setFormData({ ...formData, officials: val })
                    }
                  />
                </div>

                <div className={styles.formItem}>
                  <label>
                    Total: {(formData.farmers || 0) + (formData.officials || 0)}
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Sections */}
        {!isFilm &&
          isExpert !== "expert" &&
          fields.map((field) => (
            <div className={styles.formGroup} key={field.name}>
              <label className={styles.formLabel}>{field.label}</label>

              {field.type === "radio" ? (
                <div className={styles.radioGroup}>
                  {field.options.map((opt) => (
                    <label key={opt} className={styles.radioOption}>
                      <input
                        className={styles.formInput}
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
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  type={field.type}
                  className={styles.formInput}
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
        <div className={styles.backContinueBtn}>
          <button className={styles.continueButton} onClick={onClose}>
            Cancel
          </button>
          <button
            className={styles.continueButton}
            onClick={handleSubmit}
            style={{ marginLeft: "10px" }}
          >
            {defaultData ? "Save" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DialogBoxOne;
