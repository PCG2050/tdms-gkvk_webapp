import { useState, useEffect } from "react";
import NumberField from "/src/Layouts/NumberField";
import styles from "/src/Styles/DialogBox.module.css";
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
    if (isTable3) {
      setFormData({
        ...defaultData,
        male_scst: defaultData.participants?.male_scst || 0,
        male_gen: defaultData.participants?.male_gen || 0,
        female_scst: defaultData.participants?.female_scst || 0,
        female_gen: defaultData.participants?.female_gen || 0,
        ext_m: defaultData.ext?.m || 0,
        ext_f: defaultData.ext?.f || 0,
      });
    } else if (isTable4) {
      setFormData({
        ...defaultData,
        male_scst: defaultData.participants?.male_scst || 0,
        male_gen: defaultData.participants?.male_gen || 0,
        female_scst: defaultData.participants?.female_scst || 0,
        female_gen: defaultData.participants?.female_gen || 0,
        ext_m: defaultData.extensionPersonnel?.m || 0,
        ext_f: defaultData.extensionPersonnel?.f || 0,
      });
    } else if (isTable5) {
      setFormData({
        ...defaultData,
        male_scst: defaultData.male_scst || 0,
        male_gen: defaultData.male_gen || 0,
        female_scst: defaultData.female_scst || 0,
        female_gen: defaultData.female_gen || 0,
      });
    } else if (isTable6) {
      setFormData({
        ...defaultData,
        male_scst: defaultData.male_scst || 0,
        male_gen: defaultData.male_gen || 0,
        female_scst: defaultData.female_scst || 0,
        female_gen: defaultData.female_gen || 0,
        daysStayed: defaultData.daysStayed || "",
        purpose: defaultData.purpose || "",
        amountGenerated: defaultData.amountGenerated || 0,
      });
    } else {
      setFormData(defaultData);
    }
  } else if (fields && fields.length > 0) {
    const initialData = {};
    fields.forEach((f) => (initialData[f.name] = ""));
    setFormData(initialData);
  } else {
    setFormData({});
  }
}, [defaultData, fields, isOpen, isTable3, isTable4, isTable5, isTable6]);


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
    if (!isTable3 && !isTable4 && !isTable5 && !isTable6) {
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

        {isTable3 && (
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
            <label className={styles.formLabel}>Village / Place</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.village || ""}
              onChange={(e) =>
                setFormData({ ...formData, village: e.target.value })
              }
              placeholder="Village / Place"
            />

            <div className={styles.formGroup1}>
              <div className={styles.formItemNumber}>
                <strong style={{color:"rgb(30, 15, 165)"}}>Male</strong>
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

                <strong style={{color:"rgb(30, 15, 165)"}}>Female</strong>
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

        {isTable4 && (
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
            <label className={styles.formLabel}>
              Crop / Variety / Technology
            </label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.crop || ""}
              onChange={(e) =>
                setFormData({ ...formData, crop: e.target.value })
              }
              placeholder="Crop / Variety / Technology"
            />
            <label className={styles.formLabel}>Village / Taluk</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.village || ""}
              onChange={(e) =>
                setFormData({ ...formData, village: e.target.value })
              }
              placeholder="Village / Taluk"
            />

            <div className={styles.formGroup1}>
              <div className={styles.formItemNumber}>
                <strong style={{color:"rgb(30, 15, 165)"}}>Male</strong>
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

                <strong style={{color:"rgb(30, 15, 165)"}}>Female</strong>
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

        {isTable5 && (
          <div className={styles.formGroup}>
            <div className={styles.formGroup1}>
              <div className={styles.formItemNumber}>
                <strong style={{color:"rgb(30, 15, 165)"}}>Male</strong>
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

                <strong style={{color:"rgb(30, 15, 165)"}}>Female</strong>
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
              </div>
            </div>
          </div>
        )}

        {isTable6 && (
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

            <div className={styles.formGroup1}>
              <div className={styles.formItemNumber}>
                <strong style={{color:"rgb(30, 15, 165)"}}>Male</strong>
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

                <strong style={{color:"rgb(30, 15, 165)"}}>Female</strong>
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
              </div>
            </div>
            <label className={styles.formLabel}>Village / Taluk</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.daysStayed || ""}
              onChange={(e) =>
                setFormData({ ...formData, daysStayed: e.target.value })
              }
              placeholder="Village/ Taluk"
            />
            <label className={styles.formLabel}>Purpose</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.purpose || ""}
              onChange={(e) =>
                setFormData({ ...formData, purpose: e.target.value })
              }
              placeholder="Purpose"
            />
            <label className={styles.formLabel}>Amount Generated (Rs.)</label>
            <input
              className={styles.formInput}
              type="number"
              value={formData.amountGenerated || 0}
              onChange={(e) =>
                setFormData({ ...formData, amountGenerated: e.target.value })
              }
              placeholder="Amount Generated (Rs.)"
            />
          </div>
        )}

        {/* Generic fields */}
        {!isTable3 &&
          !isTable4 &&
          !isTable5 &&
          !isTable6 &&
          fields?.map((field) => (
            <div className={styles.formGroup} key={field.name}>
              <label className={styles.formLabel}>{field.label}</label>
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

export default DialogBoxThree;
