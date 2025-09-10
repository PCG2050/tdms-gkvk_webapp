import React, { useState, useEffect } from "react";
import Header from "../../Layouts/Header";
import styles1 from "/src/Styles/Stepper.module.css";
import styles from "/src/styles/Training.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import OtherTextField from "../../Layouts/OtherTextField";
import UploadPhoto from "../../Layouts/UploadPhoto";
import TextField from "../../layouts/TextField"
import { FaArrowLeft } from "react-icons/fa";

const NominationAndRewards = ({ formData: initialData = {}, onSubmit }) => {
  const { control } = useForm();
  const [formData, setFormData] = useState({
    fsoDate: "",
    fsoPlace: "",
    fsoEvent: "",
    title: "",
    maleScStCount: 0,
    maleGenCount: 0,
    femaleScStCount: 0,
    femaleGenCount: 0,
    maleExtensionCount: 0,
    femaleExtensionCount: 0,
    firType: "",
    firNameAndAddress: "",
    firPhoneNumber: "",
    firDetailsOfInnovation: "",
    froNameAndAddress: "",
    froPhoneNumber: "",
    froCropsGrown: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { label } = location.state || { label: "" };

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSubmit) {
      onSubmit(formData);
    }
    alert("Form Successfully Submitted!!");
    navigate("/mainLayout", { state: { resetEdit: true } }); // clear editData after save
  };

  const NominationTypeOptions = [
    { value: "Nomination", label: "Nomination" },
    { value: "Awards", label: "Awards" },
  ];

  const NominationCategoryOptions = [
    { value: "Scientific", label: "Scientific" },
    { value: "NonScientific", label: "Non-Scientific" },
    { value: "entrepreneur", label: "Entrepreneur" },
    { value: "FarmersRecogniesd", label: "Farmers Recogniesd" },
  ];
  const regionOptions = [
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "InterNational", label: "InterNational" },
    { value: "Others", label: "Others" },
  ];
  const modeOptions = [
    { value: "Elected", label: "Elected" },
    { value: "Nominated", label: "Nominated" },
  ];

  const positionOptions = [
    { value: "President", label: "President" },
    { value: "VicePresident", label: "Vice President" },
    { value: "Secratory", label: "Secratory" },
    { value: "ECMember", label: "EC Member" },
    { value: "Treasure", label: "Treasure" },
    { value: "Member", label: "Member" },
    { value: "Chair", label: "Chair" },
    { value: "CoChair", label: "CoChair" },
    { value: "AssociateEditor", label: "Associate Editor" },
    { value: "Fellower", label: "Fellower" },
    { value: "Reviwer", label: "Reviwer" },
    { value: "convener", label: "convener" },
    { value: "Others", label: "Others" },
  ];
  const awardregionOptions = [
    { value: "International", label: "International" },
    { value: "National", label: "National" },
    { value: "State", label: "State" },
    { value: "UniversitySociety", label: "University /RegisteredSociety" },
    { value: "Others", label: "Others" },
  ];

  const contributionOptions = [
    { value: "Research", label: "Research" },
    { value: "Innovation", label: "Innovation" },
    { value: "TechnologyTransfer", label: "Technology Transfer" },
    { value: "SanctionOfProject", label: "Sanction Of Project" },
    { value: "TechnologyTransfer", label: "Technology Transfer" },
    { value: "Extension", label: "Extension" },
    {
      value: "PaperPosterAbstractPresentation",
      label: "Paper  Poster  Abstract Presentation",
    },
    { value: "ArticleBookPublished", label: "Article  Book Published" },
    { value: "Others", label: "Others" },
  ];

  const AwardModeOptions = [
    { value: "Online", label: "Online" },
    { value: "Offline", label: "Offline" },
  ];
  //Duration Calculation
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [duration, setDuration] = useState("");

  const calculateDuration = (start, end) => {
    if (!start || !end) return "";

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (endDate < startDate) return "0"; // avoid negative duration

    // Calculate months difference
    let months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    // If end day is before start day, reduce one month
    if (endDate.getDate() < startDate.getDate()) {
      months -= 1;
    }

    return months >= 0 ? months.toString() : "0";
  };

  const handleFromDate = (e) => {
    const val = e.target.value;
    setFromDate(val);
    const calculated = calculateDuration(val, toDate);
    setDuration(calculated);
    setFormData({ ...formData, fromDate: val, duration: calculated });
  };

  const handleToDate = (e) => {
    const val = e.target.value;
    setToDate(val);
    const calculated = calculateDuration(fromDate, val);
    setDuration(calculated);
    setFormData({ ...formData, toDate: val, duration: calculated });
  };

  return (
    <>
      <Header />
        <button onClick={() => navigate("/mainLayout")} className={styles.landingBack}>
                        <FaArrowLeft /> Back
                      </button>
      <form onSubmit={handleSubmit}>
        <div className={styles1.stepperLabel}>
          <div className={styles1.stepperLabel1}>
            {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
          </div>
        </div>

        <div className={styles1.subMain}>
          <div className={styles1.whiteBgContainer}>
            <div className={`${styles.borderFields} ${styles.tabContent}`}>
              <div className={styles.formGroup1}>
                <div className={styles.formItem}>
                  <label>Type:</label>
                  <Controller
                    name="nominationType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={NominationTypeOptions}
                        value={
                          NominationTypeOptions.find(
                            (opt) => opt.value === formData.nominationType
                          ) || null
                        }
                        onChange={(opt) =>
                          setFormData({
                            ...formData,
                            nominationType: opt.value,
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            borderColor: state.isFocused
                              ? "transparent"
                              : "black",
                            boxShadow: "none",
                          }),
                          option: (base) => ({
                            ...base,
                            backgroundColor: undefined,
                            color: undefined,
                          }),
                          placeholder: (base) => ({
                            ...base,
                            color: "gray",
                          }),
                        }}
                      />
                    )}
                  />
                </div>
              </div>

              {formData.nominationType === "Nomination" && (
                <>
                  <div className={styles.formGroup1}>
                    <div className={styles.formItem}>
                      <label>Nomination Category:</label>
                      <Controller
                        name="nominationCategory"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={NominationCategoryOptions}
                            value={
                              NominationCategoryOptions.find(
                                (opt) =>
                                  opt.value === formData.nominationCategory
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                nominationCategory: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            menuPosition="fixed"
                            menuPlacement="auto"
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
                              }),
                              option: (base) => ({
                                ...base,
                                backgroundColor: undefined,
                                color: undefined,
                              }),
                              placeholder: (base) => ({
                                ...base,
                                color: "gray",
                              }),
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>

                  {formData.nominationCategory === "FarmersRecogniesd" && (
                    <>
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            IFS Farmer recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>


                          <TextField
                            label="Name and Address"
                            value={formData?.firSecNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firSecNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.firSecPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firSecPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Components of IFS"
                            value={formData?.componentsOfIFS || ""}
                            placeholder="Enter Components of IFS"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                componentsOfIFS: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>




                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Farmer Innovation / ITK Identified / Recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>
                          <TextField
                            label="Type"
                            value={formData?.firType || ""}
                            placeholder="Enter Type"
                            onChange={(val) =>
                              setFormData({ ...formData, firType: val })
                            }
                            className={styles.formItem}
                          />

                          <TextField
                            label="Name and Address"
                            value={formData?.firNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.firPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  firPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Details of Innovation / ITK's"
                            value={formData?.firDetailsOfInnovation || ""}
                            placeholder="Enter Details of Innovation / ITK's"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                firDetailsOfInnovation: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>

                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FRO" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Farmer Recognized for Organic Farming
                          </label>
                        </div>
                        <div className={`${styles.formGroup2}`}>
                          <TextField
                            label="Name and Address"
                            value={formData?.froNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                froNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />

                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              placeholder="Enter Phone Number"
                              pattern="[0-9]{10}"
                              value={formData?.froPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  froPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>
                          <TextField
                            label="Crops Grown and Produce Sold as Organic"
                            value={formData?.froCropsGrown || ""}
                            placeholder="Enter Crops Grown"
                            onChange={(val) =>
                              setFormData({ ...formData, froCropsGrown: val })
                            }
                            className={styles.formItem3}
                          />
                        </div>
                      </div>
                    </>
                  )}

                                 {formData.nominationCategory === "entrepreneur" && (
                    <>
                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            IFS Entrepreneur recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>


                          <TextField
                            label="Name and Address"
                            value={formData?.EntrepreneurfirSecNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                EntrepreneurfirSecNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.EntrepreneurfirSecPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  EntrepreneurfirSecPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Components of IFS"
                            value={formData?.EntrepreneurcomponentsOfIFS || ""}
                            placeholder="Enter Components of IFS"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                EntrepreneurcomponentsOfIFS: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>




                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FIR" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Entrepreneur Innovation / ITK Identified / Recognized
                          </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>
                          <TextField
                            label="Type"
                            value={formData?.EntrepreneurfirType || ""}
                            placeholder="Enter Type"
                            onChange={(val) =>
                              setFormData({ ...formData, EntrepreneurfirType: val })
                            }
                            className={styles.formItem}
                          />

                          <TextField
                            label="Name and Address"
                            value={formData?.EntrepreneurfirNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                EntrepreneurfirNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />
                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              pattern="[0-9]{10}"
                              placeholder="Enter Phone Number"
                              value={formData?.EntrepreneurfirPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  EntrepreneurfirPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          <TextField
                            label="Details of Innovation / ITK's"
                            value={formData?.EntrepreneurfirDetailsOfInnovation || ""}
                            placeholder="Enter Details of Innovation / ITK's"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                EntrepreneurfirDetailsOfInnovation: val,
                              })
                            }
                            className={styles.formItem}
                          />
                        </div>
                      </div>

                      <div
                        className={`${styles.borderFields} ${styles.tabContent}`}
                      >
                        <div className={` ${styles.formGroup3}`}>
                          <label htmlFor="FRO" style={{fontSize:"24px", paddingLeft:"15px"}}>
                            {" "}
                            Entrepreneur Recognized for Organic Farming
                          </label>
                        </div>
                        <div className={`${styles.formGroup2}`}>
                          <TextField
                            label="Name and Address"
                            value={formData?.EntrepreneurfroNameAndAddress || ""}
                            placeholder="Enter Name and Address"
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                EntrepreneurfroNameAndAddress: val,
                              })
                            }
                            className={styles.formItem}
                          />

                          <div className={styles.formItem}>
                            <label>Enter Phone Number:</label>
                            <input
                              type="tel"
                              placeholder="Enter Phone Number"
                              pattern="[0-9]{10}"
                              value={formData?.EntrepreneurfroPhoneNumber || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  EntrepreneurfroPhoneNumber: e.target.value,
                                })
                              }
                            />
                          </div>
                          <TextField
                            label="Crops Grown and Produce Sold as Organic"
                            value={formData?.EntrepreneurfroCropsGrown || ""}
                            placeholder="Enter Crops Grown"
                            onChange={(val) =>
                              setFormData({ ...formData, EntrepreneurfroCropsGrown: val })
                            }
                            className={styles.formItem3}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {(formData.nominationCategory === "Scientific" ||
                    formData.nominationCategory === "NonScientific") && (
                      <>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Region:</label>
                            <Controller
                              name="region"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={regionOptions}
                                  value={
                                    regionOptions.find(
                                      (opt) => opt.value === formData.region
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({ ...formData, region: opt.value })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                  isSearchable={true}
                                  styles={{
                                    control: (base, state) => ({
                                      ...base,
                                      borderColor: state.isFocused
                                        ? "transparent"
                                        : "black",
                                      boxShadow: "none",
                                    }),
                                    option: (base) => ({
                                      ...base,
                                      backgroundColor: undefined,
                                      color: undefined,
                                    }),

                                    placeholder: (base) => ({
                                      ...base,
                                      color: "gray",
                                    }),
                                  }}
                                />
                              )}
                            />
                          </div>

                          <OtherTextField
                            watchValue={formData.region}
                            expectedValue="Others"
                            name="otherRegion"
                            label="Other Region"
                            value={formData?.otherRegion || ""}
                            onChange={(val) =>
                              setFormData({ ...formData, otherRegion: val })
                            }
                            className={styles.formItem}
                          />

                          <div className={styles.formItem}>
                            <label>Mode:</label>
                            <Controller
                              name="mode"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  {...field}
                                  options={modeOptions}
                                  value={
                                    modeOptions.find(
                                      (opt) => opt.value === formData.mode
                                    ) || null
                                  }
                                  onChange={(opt) =>
                                    setFormData({ ...formData, mode: opt.value })
                                  }
                                  placeholder="-- Select --"
                                  classNamePrefix="controllerSelect"
                                  className={styles.controllerSelect}
                                  isSearchable={true}
                                  styles={{
                                    control: (base, state) => ({
                                      ...base,
                                      borderColor: state.isFocused
                                        ? "transparent"
                                        : "black",
                                      boxShadow: "none",
                                    }),
                                    option: (base) => ({
                                      ...base,
                                      backgroundColor: undefined,
                                      color: undefined,
                                    }),

                                    placeholder: (base) => ({
                                      ...base,
                                      color: "gray",
                                    }),
                                  }}
                                />
                              )}
                            />
                          </div>
                        </div>

                        <div
                          className={`${styles.borderFields} ${styles.tabContent}`}
                        >
                          <label
                            style={{
                              color: "rgb(30, 15, 165)",
                              fontWeight: "bold",
                              fontSize: "24px",
                              paddingLeft: "15px",
                            }}
                          >
                            Institution
                          </label>
                          <div className={styles.formGroup1}>
                            <div className={styles.formItem}>
                              <label>Institution/General/Board Name:</label>
                              <input
                                type="text"
                                value={formData.institute || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    institute: e.target.value,
                                  })
                                }
                                placeholder="Enter Institution/General/Board Name"
                              />
                            </div>

                               <div className={styles.formItem}>
                              <label>Resource Person Name:</label>
                              <input
                                type="text"
                                value={formData.resourcePerson || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    resourcePerson: e.target.value,
                                  })
                                }
                                placeholder="Enter Resource Person Name"
                              />
                            </div>

                            <div className={styles.formItem}>
                              <label>Address:</label>
                              <input
                                type="text"
                                value={formData.address || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    address: e.target.value,
                                  })
                                }
                                placeholder="Enter Address"
                              />
                            </div>
                          </div>
                        </div>

                        <div
                          className={`${styles.borderFields} ${styles.tabContent}`}
                        >
                          <div className={styles.formGroup1}>
                            <div className={styles.formItem}>
                              <label>Position:</label>
                              <Controller
                                name="position"
                                control={control}
                                render={({ field }) => (
                                  <Select
                                    {...field}
                                    options={positionOptions}
                                    value={
                                      positionOptions.find(
                                        (opt) => opt.value === formData.position
                                      ) || null
                                    }
                                    onChange={(opt) =>
                                      setFormData({
                                        ...formData,
                                        position: opt.value,
                                      })
                                    }
                                    placeholder="-- Select --"
                                    classNamePrefix="controllerSelect"
                                    className={styles.controllerSelect}
                                    isSearchable={true}
                                    styles={{
                                      control: (base, state) => ({
                                        ...base,
                                        borderColor: state.isFocused
                                          ? "transparent"
                                          : "black",
                                        boxShadow: "none",
                                      }),
                                      option: (base) => ({
                                        ...base,
                                        backgroundColor: undefined,
                                        color: undefined,
                                      }),

                                      placeholder: (base) => ({
                                        ...base,
                                        color: "gray",
                                      }),
                                    }}
                                  />
                                )}
                              />
                            </div>

                            <OtherTextField
                              watchValue={formData.position}
                              expectedValue="Others"
                              name="otherPosition"
                              label="Other Position"
                              value={formData?.otherPosition || ""}
                              onChange={(val) =>
                                setFormData({ ...formData, otherPosition: val })
                              }
                              className={styles.formItem}
                            />
                            <div className={styles.formItem}>
                              <label>From Date</label>
                              <input
                                type="date"
                                value={formData.fromDate || ""}
                                onChange={(e) => {
                                  setFormData({
                                    ...formData,
                                    fromDate: e.target.value,
                                  });
                                  handleFromDate(e);
                                }}
                              />
                            </div>
                            <div className={styles.formItem}>
                              <label>To Date</label>
                              <input
                                type="date"
                                value={formData.toDate || ""}
                                onChange={(e) => {
                                  setFormData({
                                    ...formData,
                                    toDate: e.target.value,
                                  });
                                  handleToDate(e);
                                }}
                              />
                            </div>
                            <div className={styles.formItem}>
                              <label>Duration (months)</label>
                              <input
                                type="number"
                                value={formData.duration || duration}
                                readOnly
                              />
                            </div>
                          </div>
                        </div>

                        <div
                          className={`${styles.borderFields} ${styles.tabContent}`}
                        >
                          <label
                            style={{
                              color: "rgb(30, 15, 165)",
                              fontWeight: "bold",
                              fontSize: "24px",
                              paddingLeft: "15px",
                            }}
                          >
                            Nomination Letter
                          </label>
                          <div className={styles.formGroup1}>
                            <div className={styles.formItem}>
                              <label>Date</label>
                              <input
                                type="date"
                                value={formData.nominationDate || ""}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    nominationDate: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <UploadPhoto
                              fieldKey="nominationLetter"
                              label="Upload Pdf:"
                              formData={formData}
                              setFormData={setFormData}
                              className={` ${styles.formItem}`}
                            />
                          </div>
                        </div>
                      </>
                    )}
                </>
              )}

              {formData.nominationType === "Awards" && (
                <>
                  <div className={styles.formGroup1}>
                    <div className={styles.formItem}>
                      <label>Region:</label>
                      <Controller
                        name="awardregion"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={awardregionOptions}
                            value={
                              awardregionOptions.find(
                                (opt) => opt.value === formData.awardregion
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                awardregion: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
                              }),
                              option: (base) => ({
                                ...base,
                                backgroundColor: undefined,
                                color: undefined,
                              }),

                              placeholder: (base) => ({
                                ...base,
                                color: "gray",
                              }),
                            }}
                          />
                        )}
                      />
                    </div>
                    <OtherTextField
                      watchValue={formData.awardregion}
                      expectedValue="Others"
                      name="awardotherRegion"
                      label="Other Region"
                      value={formData?.awardotherRegion || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, awardotherRegion: val })
                      }
                      className={styles.formItem}
                    />

                    <div className={styles.formItem}>
                      <label>Award Name:</label>
                      <input
                        type="text"
                        value={formData.awardName || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            awardName: e.target.value,
                          })
                        }
                        placeholder="Enter Award Name"
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Contribution:</label>
                      <Controller
                        name="contribution"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={contributionOptions}
                            value={
                              contributionOptions.find(
                                (opt) => opt.value === formData.contribution
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                contribution: opt.value,
                              })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
                              }),
                              option: (base) => ({
                                ...base,
                                backgroundColor: undefined,
                                color: undefined,
                              }),

                              placeholder: (base) => ({
                                ...base,
                                color: "gray",
                              }),
                            }}
                          />
                        )}
                      />
                    </div>
                    <OtherTextField
                      watchValue={formData.contribution}
                      expectedValue="Others"
                      name="contributionOther"
                      label="Other Contribution"
                      value={formData?.contributionOther || ""}
                      onChange={(val) =>
                        setFormData({ ...formData, contributionOther: val })
                      }
                      className={styles.formItem}
                    />

                    <div className={styles.formItem}>
                      <label>Awarding Agency:</label>
                      <input
                        type="text"
                        value={formData.awardingAgency || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            awardingAgency: e.target.value,
                          })
                        }
                        placeholder="Enter Awarding Agency"
                      />
                    </div>

                    <div className={styles.formItem}>
                      <label>Mode:</label>
                      <Controller
                        name="AwardMode"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={AwardModeOptions}
                            value={
                              AwardModeOptions.find(
                                (opt) => opt.value === formData.AwardMode
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({ ...formData, AwardMode: opt.value })
                            }
                            placeholder="-- Select --"
                            classNamePrefix="controllerSelect"
                            className={styles.controllerSelect}
                            isSearchable={true}
                            styles={{
                              control: (base, state) => ({
                                ...base,
                                borderColor: state.isFocused
                                  ? "transparent"
                                  : "black",
                                boxShadow: "none",
                              }),
                              option: (base) => ({
                                ...base,
                                backgroundColor: undefined,
                                color: undefined,
                              }),

                              placeholder: (base) => ({
                                ...base,
                                color: "gray",
                              }),
                            }}
                          />
                        )}
                      />
                    </div>

                    <div className={styles.formGroupTextarea}>
                      <div className={styles.formItem}>
                        <label>Specifics on Contribution Title:</label>
                        <textarea
                          value={formData.SpecificContribution}
                          maxLength={50}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              SpecificContribution: e.target.value,
                            })
                          }
                          style={{
                            width: "100%",
                            minHeight: "80px",
                            border: "1px solid #ce5d13",
                            borderRadius: "5px",
                            backgroundColor: "whitesmoke",
                            fontSize: "14px",
                            resize: "vertical",
                          }}
                          placeholder="Enter Specific on Contribution Title"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      Organizer
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Institution Name:</label>
                        <input
                          type="text"
                          value={formData.organizerinstitute || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organizerinstitute: e.target.value,
                            })
                          }
                          placeholder="Enter Institution Name"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Address:</label>
                        <input
                          type="text"
                          value={formData.organizerAddress || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organizerAddress: e.target.value,
                            })
                          }
                          placeholder="Enter Address"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      Awarding Event
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Event Title:</label>
                        <input
                          type="text"
                          value={formData.eventTitle || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              eventTitle: e.target.value,
                            })
                          }
                          placeholder="Enter Event Title"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.AwardingEventDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              AwardingEventDate: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      Award Application
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.awardApplicationDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              awardApplicationDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="applicationAward"
                        label="Upload Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      University Sanction Letter
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.sactionLetterDate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              sactionLetterDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="sanctionLetter"
                        label="Upload Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      Paper/Poster/Abstract
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Date:</label>
                        <input
                          type="date"
                          value={formData.paperposterabstract || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paperposterabstract: e.target.value,
                            })
                          }
                        />
                      </div>

                      <UploadPhoto
                        fieldKey="paperPoaterAbstract"
                        label="Printed Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.borderFields} ${styles.tabContent}`}
                  >
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontWeight: "bold",
                        fontSize: "16px",
                        paddingLeft: "1em",
                      }}
                    >
                      Photos
                    </label>
                    <div className={styles.formGroup2}>
                      <UploadPhoto
                        fieldKey="photosOne"
                        label="Award Receiving Photo(GeoTagged):"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />

                      <UploadPhoto
                        fieldKey="photosTwo"
                        label="Certificate:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className={styles1.backContinueBtn}>
                <button type="submit" className={styles1.backButton}>
                  {initialData?.id ? "Update" : "Submit"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default NominationAndRewards;