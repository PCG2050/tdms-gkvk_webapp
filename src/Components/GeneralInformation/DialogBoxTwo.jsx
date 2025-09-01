import { useState, useEffect } from "react";
import NumberField from "/src/Layouts/NumberField";
import styles from "/src/Styles/DialogBox.module.css";
const DialogBoxTwo = ({
  isOpen,
  onClose,
  onSave,
  title,
  fields,
  defaultData,
  isTableOFT,
  isTableFLD,
  isTable1,
  isTable2,
  isTable3,
  isTable4,
}) => {
  const [formData, setFormData] = useState({});

useEffect(() => {
  if (defaultData) {
    setFormData({
      ...defaultData,
      male_scst: defaultData.participants?.male_scst || 0,
      male_gen: defaultData.participants?.male_gen || 0,
      female_scst: defaultData.participants?.female_scst || 0,
      female_gen: defaultData.participants?.female_gen || 0,
      ext_m: defaultData.ext?.m || 0,
      ext_f: defaultData.ext?.f || 0,
      farmers_scst: defaultData.farmers?.scst || 0,
      farmers_gen: defaultData.farmers?.gen || 0,
    });
  } else if (fields && fields.length > 0) {
    const initialData = {};
    fields.forEach((f) => (initialData[f.name] = ""));
    setFormData(initialData);
  } else {
    setFormData({});
  }
}, [defaultData, fields, isOpen]);


  const handleSubmit = () => {
    let finalData = {};
    if (isTableFLD) {
      finalData = {
        title: formData.title || "",
        area: formData.area || "",
        village: formData.village || "",
        participants: {
          male_scst: formData.male_scst || 0,
          male_gen: formData.male_gen || 0,
          female_scst: formData.female_scst || 0,
          female_gen: formData.female_gen || 0,
        },
        result: {
          demo: formData.demo || "",
          check: formData.check || "",
        },
      };
    } else if (isTableOFT) {
      finalData = {
        title: formData.title || "",
        area: formData.area || "",
        village: formData.village || "",
        participants: {
          male_scst: formData.male_scst || 0,
          male_gen: formData.male_gen || 0,
          female_scst: formData.female_scst || 0,
          female_gen: formData.female_gen || 0,
        },
        result: {
          t1: formData.t1 || "",
          t2: formData.t2 || "",
        },
      };
    } else if (isTable1) {
      finalData = {
        date: formData.date || "",
        village: formData.village || "", // use village key
        title: formData.title || "", // use purpose key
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
      !isTableFLD &&
      !isTableOFT &&
      !isTable1 &&
      !isTable2 &&
      !isTable3 &&
      !isTable4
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
    <div className={styles.dialogOverlay}>
      <div className={styles.dialogBox2}>
        <h2 className={styles.dialogTitle}>{title}</h2>
        {/*table oft inputs*/}
        {isTableOFT && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Title</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Title"
            />

            <label className={styles.formLabel}>Area</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.area || ""}
              onChange={(e) =>
                setFormData({ ...formData, area: e.target.value })
              }
              placeholder="Area"
            />

            <label className={styles.formLabel}>Village</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.village || ""}
              onChange={(e) =>
                setFormData({ ...formData, village: e.target.value })
              }
              placeholder="Village"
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
          </div>
        )}

        {/* table fld inputs */}
        {isTableFLD && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Title</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Title"
            />

            <label className={styles.formLabel}>Area (ha)</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.area || ""}
              onChange={(e) =>
                setFormData({ ...formData, area: e.target.value })
              }
              placeholder="Area"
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
              </div>
            </div>
          </div>
        )}

        {/* Table1 Inputs */}
        {isTable1 && (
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
              value={formData.village || ""}
              onChange={(e) =>
                setFormData({ ...formData, village: e.target.value })
              }
              placeholder="Village / Taluk"
            />
            <label className={styles.formLabel}>Purpose/ Title</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Purpose / Title"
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

        {/* Table2 Inputs */}
        {isTable2 && (
          <div className={styles.formGrouptable2}>
            <div className={styles.counterflex}>
              <div style={{ flex: 1 }}>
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
              </div>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>Title of Lecture</label>

                <input
                  className={styles.formInput}
                  type="text"
                  value={formData.title || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Title of Lecture"
                />
              </div>
            </div>
            <div className={styles.counterflex}>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>Place / Taluk</label>

                <input
                  className={styles.formInput}
                  type="text"
                  value={formData.place || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, place: e.target.value })
                  }
                  placeholder="Place / Taluk"
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>
                  No. of Soil Samples Collected
                </label>
                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.soilSamples || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, soilSamples: e.target.value })
                  }
                  placeholder="Soil Samples Collected & Analyzed"
                />
              </div>
            </div>

            <div className={styles.counterflex}>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>Particulars</label>

                <input
                  className={styles.formInput}
                  type="text"
                  value={formData.particulars || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, particulars: e.target.value })
                  }
                  placeholder="Particulars"
                />
              </div>
              {/* Number inputs for villages, samples, etc. */}
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>No. of Villages</label>
                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.villages || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, villages: e.target.value })
                  }
                  placeholder="No. of Villages"
                />
              </div>
            </div>
            <div className={styles.counterflex}>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>
                  No. of Samples Collected
                </label>

                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.samplesCollected || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      samplesCollected: e.target.value,
                    })
                  }
                  placeholder="No. of Samples Collected"
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>
                  No. of Samples Analyzed
                </label>
                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.samplesAnalyzed || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      samplesAnalyzed: e.target.value,
                    })
                  }
                  placeholder="No. of Samples Analyzed"
                />
              </div>
            </div>
            <div className={styles.counterflex}>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>
                  No. of Soil Health Cards Issued
                </label>

                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.healthCards || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, healthCards: e.target.value })
                  }
                  placeholder="No. of Soil Health Cards Issued"
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className={styles.formLabel}>
                  Amount Realized (Rs.)
                </label>
                <input
                  className={styles.formInput}
                  type="number"
                  value={formData.amount || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  placeholder="Amount Relized (Rs.)"
                />
              </div>
            </div>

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

                <strong style={{color:"rgb(30, 15, 165)"}}>Farmers</strong>
                <div className={styles.counterflex}>
                  <div className={styles.formItem}>
                    <label>SC/ST</label>
                    <NumberField
                      value={formData.farmers_scst || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, farmers_scst: val })
                      }
                    />
                  </div>
                  <div className={styles.formItem}>
                    <label>Gen</label>
                    <NumberField
                      value={formData.farmers_gen || 0}
                      onChange={(val) =>
                        setFormData({ ...formData, farmers_gen: val })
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

        {/* Table3 Inputs */}
        {isTable3 && (
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Animal / Health Camp</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.campType || ""}
              onChange={(e) =>
                setFormData({ ...formData, campType: e.target.value })
              }
              placeholder="Animal / Health Camp"
            />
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
            <label className={styles.formLabel}>Place/Taluk</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place / Taluk"
            />
            <label className={styles.formLabel}>
              No. of Animals / Humans Treated
            </label>
            <input
              className={styles.formInput}
              type="number"
              value={formData.treated || ""}
              onChange={(e) =>
                setFormData({ ...formData, treated: e.target.value })
              }
              placeholder="No. of Animals / Humans Treated"
            />
            <label className={styles.formLabel}>Collaborators</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.collaborators || ""}
              onChange={(e) =>
                setFormData({ ...formData, collaborators: e.target.value })
              }
              placeholder="Collaborators"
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

        {/* Table4 Inputs */}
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
            <label className={styles.formLabel}>Title of Demonstration</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Title of Demonstration"
            />
            <label className={styles.formLabel}>Place / Taluk</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.place || ""}
              onChange={(e) =>
                setFormData({ ...formData, place: e.target.value })
              }
              placeholder="Place / Taluk"
            />
            <label className={styles.formLabel}>Target Farmers</label>
            <input
              className={styles.formInput}
              type="text"
              value={formData.targetFarmers || ""}
              onChange={(e) =>
                setFormData({ ...formData, targetFarmers: e.target.value })
              }
              placeholder="Target Farmers"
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

        {/* Generic fields */}
        {!isTable1 &&
          !isTable2 &&
          !isTable3 &&
          !isTable4 &&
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

export default DialogBoxTwo;
