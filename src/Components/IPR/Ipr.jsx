import React from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import Select from "react-select";
import { useRef, useState, useEffect } from "react";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import styles1 from "/src/Styles/Stepper.module.css";
import Header from "/src/Layouts/Header";
import OtherTextField from "../../Layouts/OtherTextField";
import { useNavigate, useLocation } from "react-router-dom";
import UploadPhoto from "../../Layouts/UploadPhoto";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const Ipr = ({ formData: initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState(initialData);
  const { control } = useForm();

  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const whiteBoxRef = useRef(null);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    } else {
      setFormData({}); // clear for new form
    }
  }, [initialData]);

  useEffect(() => {

    const checkScroll = () => {
      if (whiteBoxRef.current) {
        const { scrollHeight, clientHeight } = whiteBoxRef.current;
        setShowScrollButtons(scrollHeight > clientHeight);
      }
    };

    checkScroll(); // run once
    window.addEventListener("resize", checkScroll); // re-check on resize

    return () => {
      window.removeEventListener("resize", checkScroll);
    };
  }, [formData]);


  const location = useLocation();
  const { label } = location.state || { label: "" };


  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onSubmit === "function") {
      onSubmit({
        ...formData,
        status: "Pending",
        date: new Date().toLocaleString(),
      });
      alert("Submitted successfully");
      setFormData({}); // ✅ clear fields
      navigate("/mainLayout", { state: { active: "ipr" } });
    }
  };
  // Watching dropdown selections
  const selectedRegion = useWatch({ control, name: "region" });
  const selectedCategory = useWatch({ control, name: "category" });

  const IprCategoryOptions = [
    { value: "Patents", label: "Patents" },
    { value: "Designs", label: "Designs" },
    { value: "Registration of variety", label: "Registration of variety" },
    { value: "Registration of Gemplasam", label: "Registration of Gemplasam" },
    { value: "Registration of insect", label: "Registration of insect" },
    {
      value: "Registration of Soil Profile",
      label: "Registration of Soil Profile",
    },
    { value: "DNA Bar coding", label: "DNA Bar coding" },
    { value: "Others", label: "Others" },
  ];

  const RegionOptions = [
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "International", label: "International" },
    { value: "Others", label: "Others" },
  ];

  const CollaborationOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  const CollaborationTypeOptions = [
    { value: "MoU", label: "MoU" },
    { value: "MoA", label: "MoA" },
    { value: "Project", label: "Project" },
    { value: "Collaboration", label: "Collaboration" },
    { value: "Others", label: "Others" },
  ];

  const StatusOptions = [
    { value: "Applied", label: "Applied" },
    { value: "Filed", label: "Filed" },
    { value: "Published", label: "Published" },
    { value: "Granted", label: "Granted" },
    { value: "Registered", label: "Registered" },
  ];

  const GrantTypeOptions = [
    { value: "Patent", label: "Patent" },
    { value: "Design", label: "Design" },
    { value: "RegistrationNumber", label: "Registration Number" },
  ];

  const SourceInfoOptions = [
    { value: "Project", label: "Project" },
    { value: "StudentResearchWork", label: "Student ResearchWork" },
    { value: "Others", label: "Others" },
  ];

  const sourceGrantTypeOptions = [
    { value: "Project", label: "Project" },
    { value: "Fellowship", label: "Fellowship" },
    { value: "Self", label: "Self" },
    { value: "Sponsored", label: "Sponsored" },
    { value: "Others", label: "Others" },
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

  const scrollToTop = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToBottom = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({
        top: whiteBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Header />
      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div className={styles.whiteBackground} ref={whiteBoxRef}>
            <div className={styles.borderFields}>
              <div className={styles.tabContent}>
                <div className={styles.formGroup1}>
                  <div className={styles.formItem}>
                    <label>Category:</label>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={IprCategoryOptions}
                          value={
                            IprCategoryOptions.find(
                              (opt) => opt.value === formData.category
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, category: opt.value })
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
                    watchValue={formData.category}
                    expectedValue="Others"
                    name="otherIprCategory"
                    label="Other Category"
                    value={formData?.otherIprCategory || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherIprCategory: val })
                    }
                    className={styles.formItem1}
                  />

                  <div className={styles.formItem}>
                    <label>Region:</label>
                    <Controller
                      name="region"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={RegionOptions}
                          value={
                            RegionOptions.find(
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
                    className={styles.formItem1}
                  />

                  <div className={styles.formItem}>
                    <label>Title:</label>
                    <input
                      type="text"
                      value={formData.title || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          title: e.target.value,
                        })
                      }
                      placeholder="Enter Title"
                    />
                  </div>

                  <div className={styles.formItem}>
                    <label>Status:</label>
                    <Controller
                      name="status"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={StatusOptions}
                          value={
                            StatusOptions.find(
                              (opt) => opt.value === formData.status
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({ ...formData, status: opt.value })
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

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      {" "}
                      Granting Agency
                    </label>

                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Institution Name:</label>
                        <input
                          type="text"
                          value={formData.iprinstituteName || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              iprinstituteName: e.target.value,
                            })
                          }
                          placeholder=" Enter Institution Name"
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Address:</label>
                        <input
                          type="text"
                          value={formData.ipraddress || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              ipraddress: e.target.value,
                            })
                          }
                          placeholder=" Enter Address"
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input
                          type="text"
                          value={formData.iprweblinks || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              iprweblinks: e.target.value,
                            })
                          }
                          placeholder=" Enter WebLinks"
                        />
                      </div>
                      <UploadPhoto
                        fieldKey="broucher"
                        label="Broucher:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Collaboration:</label>
                        <Controller
                          name="collaboration"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={CollaborationOptions}
                              value={
                                CollaborationOptions.find(
                                  (opt) => opt.value === formData.collaboration
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  collaboration: opt ? opt.value : "",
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

                    {/* Show 4 fields in one row only if Yes is chosen */}
                    {formData.collaboration === "Yes" && (
                      <div className={styles.collaborationRow}>
                        <div className={styles.formItem}>
                          <label>Institution Name</label>
                          <input
                            type="text"
                            placeholder="Enter Institution Name"
                            value={formData.institution || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                institution: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className={styles.formItem}>
                          <label>Address</label>
                          <input
                            type="text"
                            placeholder="Enter Address"
                            value={formData.address || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                address: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className={styles.formItem}>
                          <label>Role</label>
                          <input
                            type="text"
                            placeholder="Enter Role"
                            value={formData.role || ""}
                            onChange={(e) =>
                              setFormData({ ...formData, role: e.target.value })
                            }
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Collaboration Type:</label>
                          <Controller
                            name="collaborationType"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={CollaborationTypeOptions}
                                value={
                                  CollaborationTypeOptions.find(
                                    (opt) =>
                                      opt.value === formData.collaborationType
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    collaborationType: opt.value,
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
                          watchValue={formData.collaborationType}
                          expectedValue="Others"
                          name="otherCollaborationType"
                          label="Other Collaboration Type"
                          value={formData?.otherCollaborationType || ""}
                          onChange={(val) =>
                            setFormData({
                              ...formData,
                              otherCollaborationType: val,
                            })
                          }
                          className={styles.formItem1}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Application
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Application Number</label>
                        <input
                          value={formData.iprapplication || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              iprapplication: e.target.value,
                            })
                          }
                          type="number"
                          placeholder=" Enter Application No."
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Date</label>
                        <input
                          type="date"
                          value={formData.iprdate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              iprdate: e.target.value,
                            })
                          }
                        />
                      </div>
                      <UploadPhoto
                        fieldKey="Applicationpdf"
                        label="Application Pdf:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                      <UploadPhoto
                        fieldKey="approvalletter"
                        label="University Approval Letter:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Publishing
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Publication Number</label>
                        <input
                          type="number"
                          value={formData.iprpublishingNo || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              iprpublishingNo: e.target.value,
                            })
                          }
                          placeholder=" Enter Application No."
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Date</label>
                        <input
                          type="date"
                          value={formData.publishingdate || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              publishingdate: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input
                          type="text"
                          value={formData.publishingweblinks || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              publishingweblinks: e.target.value,
                            })
                          }
                          placeholder=" Enter WebLinks"
                        />
                      </div>
                      <UploadPhoto
                        fieldKey="publisheddoc"
                        label="Published Document:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        color: "rgb(30, 15, 165)",
                        fontSize: "18px",
                        fontWeight: "bold",
                      }}
                    >
                      Grant
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Grant Type:</label>
                        <Controller
                          name="grantType"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={GrantTypeOptions}
                              value={
                                GrantTypeOptions.find(
                                  (opt) => opt.value === formData.grantType
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  grantType: opt.value,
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
                        watchValue={formData.grantType}
                        expectedValue="Others"
                        name="otherGrantType"
                        label="Other Grant Type"
                        value={formData?.otherGrantType || ""}
                        onChange={(val) =>
                          setFormData({
                            ...formData,
                            otherGrantType: val,
                          })
                        }
                        className={styles.formItem1}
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
                      <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input type="text"
                          value={formData.grantweblinks || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              grantweblinks: e.target.value,
                            })
                          }
                          placeholder=" Enter WebLinks" />
                      </div>

                      <UploadPhoto
                        fieldKey="certificate"
                        label="Registered/Grant Certificate:"
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={`${styles.borderFields} ${styles.tabContent}`}>
                  <label
                    style={{
                      color: "rgb(30, 15, 165)",
                      fontSize: "18px",
                      fontWeight: "bold",
                      paddingLeft: "1em",
                    }}
                    htmlFor="sourceOfInfo"
                  >
                    Source of Information
                  </label>

                  <div className={`${styles.formGroup2}`}>
                    <div className={styles.formItem2}>
                      <label>Source :</label>
                      <Controller
                        name="typeOfSource"
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={SourceInfoOptions}
                            value={
                              SourceInfoOptions.find(
                                (opt) => opt.value === formData.typeOfSource
                              ) || null
                            }
                            onChange={(opt) =>
                              setFormData({
                                ...formData,
                                typeOfSource: opt?.value || "",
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

                    {/* Show Title field whenever something is selected */}
                    {formData.typeOfSource && (
                      <div className={styles.formItem2}>
                        <label>
                          Title of thesis / Project / Paper / Others:
                        </label>
                        <input
                          type="text"
                          placeholder="Enter Title of thesis / Project / Paper / Others"
                          value={formData?.titleOfThesis || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              titleOfThesis: e.target.value,
                            })
                          }
                        />
                      </div>
                    )}

                    {/* Show OtherTextField only when "Other" is selected */}
                    {formData.typeOfSource === "Others" && (
                      <OtherTextField
                        watchValue={formData.typeOfSource}
                        expectedValue="Others"
                        name="otherSouceInfo"
                        label="Enter Other Source"
                        value={formData?.otherSouceInfo || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherSouceInfo: val })
                        }
                        className={styles.formItem1}
                      />
                    )}
                  </div>
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Source of Funds/Grant:</label>
                        <Controller
                          name="soucegrantType"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={sourceGrantTypeOptions}
                              value={
                                sourceGrantTypeOptions.find(
                                  (opt) => opt.value === formData.soucegrantType
                                ) || null
                              }
                              onChange={(opt) =>
                                setFormData({
                                  ...formData,
                                  soucegrantType: opt.value,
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
                        watchValue={formData.soucegrantType}
                        expectedValue="Others"
                        name="othersoucegrantType"
                        label="Other Grant Type"
                        value={formData?.othersoucegrantType || ""}
                        onChange={(val) =>
                          setFormData({
                            ...formData,
                            othersoucegrantType: val,
                          })
                        }
                        className={styles.formItem1}
                      />
                      <div className={styles.formItem}>
                        <label>Funding Agency:</label>
                        <input
                          type="text"
                          value={formData.fundingAgency || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fundingAgency: e.target.value,
                            })
                          }
                          placeholder=" Enter Funding Agency"

                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Funds/Grants:</label>
                        <input type="text"
                          value={formData.fundsgrants || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fundsgrants: e.target.value,
                            })
                          }
                          placeholder=" Enter Funds/Grants" />
                      </div>
                    </div>
                    <div className={styles.formGroupTextarea}>
                      <div className={styles.formItem}>
                        <label>Abstract:</label>
                        <textarea
                          value={formData.abstract}
                          maxLength={500}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              abstract: e.target.value,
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
                          placeholder="Enter Abstract"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button type="submit" className={styles.backButton}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {showScrollButtons && (
        <div className={styles.scrollButtons}>
          <button onClick={scrollToTop}>
            <FaArrowUp />
          </button>
          <button onClick={scrollToBottom}>
            <FaArrowDown />
          </button>
        </div>
      )}
    </>
  );
};

export default Ipr;
