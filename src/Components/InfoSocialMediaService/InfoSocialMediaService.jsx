import { useForm, Controller, useWatch } from "react-hook-form";
import Select from "react-select";
import { useState, useEffect, useRef } from "react";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import { useNavigate, useLocation } from "react-router-dom";
import styles1 from "/src/Styles/Stepper.module.css";
import { FaArrowUp, FaArrowDown, FaArrowLeft } from "react-icons/fa";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import Header from "/src/Layouts/Header";
import NumberField from "/src/Layouts/NumberField";
import OtherTextField from "/src/Layouts/OtherTextField";

import UploadPhoto from "../../Layouts/UploadPhoto";

import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";


import ScrollToggleButton from "../../Layouts/ScrollToggleButton";

const InfoSocialMediaService = ({ formData: initialData = {}, onSubmit }) => {


      const containerRef = useRef(null);

  const [formData, setFormData] = useState({
    ...initialData,
    groupName: "",
    phoneNumber: "",
    location: "",
    maleBeneficiaries: 0,
    femaleBeneficiaries: 0,
    totalBeneficiaries: 0,
  });

  const { institute } = useContext(LoginUserContext);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    } else {
      setFormData({});
    }
  }, [initialData]);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onSubmit === "function") {
      onSubmit({
        ...formData,
        status: "Pending",
        eventDate: formData.date || "", // keep user-selected date
        submittedAt: new Date().toLocaleString(),
      });
      alert("Submitted successfully");
      setFormData({});
      navigate("/mainLayout", { state: { active: "infoSocialMedia" } });
    }
  };

  const { control } = useForm();

  const location = useLocation();
  const { label } = location.state || { label: "" };

  // Dropdown Options
  const CategoryOptions = [
    { value: "Select", label: "--Select--" },
    { value: "AppDeveloped", label: "App Developed" },
    { value: "Consultancy", label: "Consultancy" },
    { value: "Facebook", label: "Facebook" },
    { value: "FacetoFace", label: "Face to Face" },
    { value: "FilmShows", label: "FilmShows" },
    { value: "Instagram", label: "Instagram" },
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "LinksDeveloped", label: "Links Developed" },
    { value: "NewsPaper", label: "NewsPaper" },
    { value: "PhoneCalls", label: "Phone Calls" },
    { value: "portalDeveloped", label: "Portal Developed" },
    { value: "PressCoverage", label: "Press Coverage" },
    { value: "PressMeet", label: "Press Meet" },
    { value: "PressRelease", label: "Press Release" },
    { value: "PressVisit", label: "Press Visit" },
    { value: "Radio", label: "Radio" },
    { value: "SMS", label: "SMS" },
    { value: "TV", label: "TV" },
    { value: "Twitter", label: "Twitter" },
    { value: "Videos", label: "Videos" },
    { value: "WhatsApp", label: "WhatsApp" },
    { value: "YouTube", label: "YouTube" },
  ];

  const RelatedToOptions = [
    { value: "Select", label: "--Select--" },
    { value: "CapacityBuilding", label: "Capacity Building" },
    { value: "ExtensionActivity", label: "Extension Activity" },
    { value: "Project", label: "Project" },
    { value: "Training", label: "Training" },
    { value: "Others", label: "Others" },
  ];

  const ExtensionActivityOptions = [
    { value: "Select", label: "--Select--" },
    { value: "AICRP", label: "AICRP" },
    { value: "AICRP - voluntary center", label: "AICRP - voluntary center" },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Aracicide", label: "Aracicide" },
    { value: "Awareness Programme", label: "Awareness Programme" },
    { value: "Biofertilizer", label: "Biofertilizer" },
    { value: "Biofuel", label: "Biofuel" },
    { value: "Brainstorming session", label: "Brainstorming session" },
    { value: "Campaign", label: "Campaign" },
    { value: "Camps", label: "Camps " },
    { value: "CCINM", label: "CCINM" },
    { value: "Certificate Courses", label: "Certificate Courses" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "Collaborative Programs", label: "Collaborative Programs" },
    { value: "Compost", label: "Compost" },
    { value: "Conference", label: "Conference" },
    { value: "Conclave", label: "Conclave" },
    { value: "Congress", label: "Congress" },
    { value: "Demonstration", label: "Demonstration" },
    { value: "Diploma courses", label: "Diploma courses" },
    { value: "EDP", label: "EDP" },
    { value: "Educational tour", label: "Educational tour " },
    { value: "Equipments", label: "Equipments" },
    { value: "Exhibition", label: "Exhibition " },
    { value: "FFS", label: "FFS" },
    { value: "Fertilizer", label: "Fertilizer" },
    { value: "Field days", label: "Field days " },
    { value: "Form Trials Conducted", label: "Form Trials Conducted" },
    { value: "Fungicide", label: "Fungicide" },
    { value: "GOI", label: "GOI" },
    { value: "GOK", label: "GOK" },
    { value: "Group discussion", label: "Group discussion " },
    { value: "Herbicide", label: "Herbicide" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "ICAR", label: "ICAR" },
    { value: "ICAR-Adhoc", label: "ICAR-Adhoc" },
    { value: "ICAR-Emeritus", label: "ICAR-Emeritus" },
    {
      value: "Important events/ days/ programs",
      label: "Important events/ days/ programs ",
    },
    { value: "Insecticide", label: "Insecticide" },
    { value: "meeting", label: "meeting " },
    { value: "Mela's", label: "Mela's " },
    { value: "Nutrigarden", label: "Nutrigarden" },
    { value: "On Farm Testing", label: "On Farm Testing" },
    { value: "Orientation Programmes", label: "Orientation Programmes" },
    { value: "Pesticide", label: "Pesticide" },
    { value: "PGDMA", label: "PGDMA" },
    { value: "Plant", label: "Plant" },
    { value: "RKVY", label: "RKVY" },
    { value: "Seed germination", label: "Seed germination" },
    { value: "Seed pathogen", label: "Seed pathogen" },
    { value: "seminars", label: "seminars" },
    { value: "Short term course", label: "Short term course" },
    { value: "Soil", label: "Soil" },
    { value: "summer school", label: "summer school" },
    { value: "Summer Special courses", label: "Summer Special courses" },
    { value: "symposia", label: "symposia" },
    { value: "training programmes", label: "training programmes" },
    { value: "University", label: "University" },
    { value: "Variety", label: "Variety" },
    { value: "Visits", label: "Visits " },
    { value: "Walkathon", label: "Walkathon" },
    { value: "Water", label: "Water" },
    { value: "winter school", label: "winter school" },
    { value: "workshops", label: "workshops" },
  ];

  const ModeAndOutreachOptions = [
    { value: "Select", label: "--Select--" },
    {
      
      value: "total",
      label: "Group and total members / subscribers",
    },
    { value: "IndividualNumber", label: "Individual" },
  ];

  const allFields = [
    "No of Phone Calls",
    "Male SC",
    "Male ST",
    "Male OBC",
    "Male Gen",
    "Female SC",
    "Female ST",
    "Female OBC",
    "Female Gen",
    "No of Facebook Posts",
    "No of SMS sent to registered farmers",
    "No of WhatsApp Groups",
    "No of WhatsApp Messages",
    "No of Answered WhatsApp Queries",
    "No of Face to Face Discussions",
    "No of Group Discussions",
    "No of Emails sent",
    "No of News Paper Coverage",
    "No of Beneficiaries",
    "Press Visit",
    "Press Meet",
    "Press Release",
    "Press Coverage",
    "No of Tweets",
  ];

  const categoryFieldMap = {
    PhoneCalls: ["No of Phone Calls"],
    Consultancy: allFields,
    FacetoFace: [
      "No of Face to Face Discussions",
      "No of Group Discussions",
      "No of Beneficiaries",
    ],
    Facebook: [
      "No of Facebook Posts",
      "No of Likes/Shares/Comments",
      "No of Reach",
    ],
    SMS: ["No of SMS sent to registered farmers"],
    WhatsApp: [
      "No of WhatsApp Groups",
      "No of WhatsApp Messages",
      "No of Answered WhatsApp Queries",
      "No of Members per Group",
    ],
    Twitter: ["No of Tweets", "No of Retweets", "No of Followers Reached"],
    Instagram: [
      "No of Instagram Posts",
      "No of Stories",
      "No of Likes/Followers",
    ],
    LinkedIn: ["No of LinkedIn Posts", "No of Articles"],
    YouTube: ["No of Videos", "No of Views", "No of Subscribers"],
    NewsPaper: ["No of News Paper Coverage"],
    PressVisit: ["Press Visit"],
    PressMeet: ["Press Meet"],
    PressRelease: ["Press Release"],
    PressCoverage: ["Press Coverage"],
    Radio: ["No of Radio Programs", "Estimated Listeners"],
    TV: ["No of TV Shows Telecasted", "Estimated Viewers"],
    FilmShows: ["No of Film Shows Conducted", "No of Participants"],
    Videos:["No of YouTube Videos"]
  };

  const ParticularsOptions = [
    { value: "Select", label: "--Select--" },
    { value: "ExtensionPersonnel", label: "Extension Personnel" },
    { value: "Farmers", label: "Farmers" },
    { value: "Public", label: "Public" },
    { value: "UrbanGardner", label: "Urban Gardner" },
    { value: "Youths", label: "Youths" },
    { value: "Others", label: "Others" },
  ];

  const [individualDetails, setIndividualDetails] = useState([]);
  const [individualEntry, setIndividualEntry] = useState({
    name: "",
    mobile: "",
    gender: "",
  });
  const [individualDialogOpen, setIndividualDialogOpen] = useState(false);
  const [individualEditIndex, setIndividualEditIndex] = useState(null);

  return (
    <>
      <Header />
      <button
        onClick={() => navigate("/mainLayout")}
        className={styles.landingBack}
      >
        <FaArrowLeft /> Back
      </button>

      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
        </div>
      </div>

   
        <div className={styles.subMain}>
          <div ref={containerRef} className={styles.whiteBackground}>
               <form onSubmit={handleSubmit}>
            <div className={styles.borderFields}>
              <div className={styles.tabContent}>
                {/* Row 1 - Category */}
                <div className={styles.formGroup1}>
                  <div className={styles.formItem}>
                    <label>Category:</label>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={CategoryOptions}
                          value={
                            CategoryOptions.find(
                              (opt) => opt.value === formData.category
                            ) || null
                          }
                          onChange={(opt) =>
                            setFormData({
                              ...formData,
                              category: opt ? opt.value : "",
                            })
                          }
                          placeholder="-- Select --"
                          classNamePrefix="controllerSelect"
                          className={styles.controllerSelect}
                          isSearchable={true}
                        />
                      )}
                    />
                  </div>
                </div>

                <div className={styles.formGroup1}>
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
                    <label>Related to Discipline :</label>
                    <Controller
                      name="relatedTo"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={RelatedToOptions}
                          onChange={(opt) => {
                            field.onChange(opt.value);
                            setFormData({
                              ...formData,
                              relatedTo: opt.value,
                            });
                          }}
                          value={
                            RelatedToOptions.find(
                              (opt) => opt.value === formData.relatedTo
                            ) || null
                          }
                          placeholder="-- Select --"
                          classNamePrefix="controllerSelect"
                          className={styles.controllerSelect}
                          isSearchable={true}
                        />
                      )}
                    />
                  </div>

                  <OtherTextField
                    watchValue={formData.relatedTo}
                    expectedValue="Others"
                    name="otherRelatedTo"
                    label="Related to Discipline:"
                    value={formData?.otherRelatedTo || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherRelatedTo: val })
                    }
                    className={styles.formItem}
                  />

                  {formData.relatedTo === "ExtensionActivity" && (
                    <>
                      <div className={styles.formItem}>
                        <label>Extension Activity:</label>
                        <Controller
                          name="extensionActivity"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={ExtensionActivityOptions}
                              onChange={(opt) => {
                                field.onChange(opt.value);
                                setFormData({
                                  ...formData,
                                  extensionActivity: opt.value,
                                });
                              }}
                              value={
                                ExtensionActivityOptions.find(
                                  (opt) =>
                                    opt.value === formData.extensionActivity
                                ) || null
                              }
                              placeholder="-- Select --"
                              classNamePrefix="controllerSelect"
                              className={styles.controllerSelect}
                              isSearchable={true}
                            />
                          )}
                        />
                      </div>
                    </>
                  )}

                  <div className={styles.formItem}>
                    <label>Particulars:</label>
                    <Controller
                      name="particular"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          options={ParticularsOptions}
                          onChange={(opt) => {
                            field.onChange(opt.value);
                            setFormData({
                              ...formData,
                              particular: opt.value,
                            });
                          }}
                          value={
                            ParticularsOptions.find(
                              (opt) => opt.value === formData.particular
                            ) || null
                          }
                          placeholder="-- Select --"
                          classNamePrefix="controllerSelect"
                          className={styles.controllerSelect}
                          isSearchable={true}
                        />
                      )}
                    />
                  </div>
                  <OtherTextField
                    watchValue={formData.particular}
                    expectedValue="Others"
                    name="otherParticular"
                    label="Other Particular:"
                    value={formData?.otherParticular || ""}
                    onChange={(val) =>
                      setFormData({ ...formData, otherParticular: val })
                    }
                    className={styles.formItem}
                  />

                  {/* ⬇️ Location after Particulars */}
                  <div className={styles.formItem}>
                    <label>Location:</label>
                    <input
                      type="text"
                      placeholder="Enter Location"
                      value={formData.location || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          location: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className={styles.formItem}>
                    <label>Date:</label>
                    <input
                      type="date"
                      value={formData.date || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                    />
                  </div>
                  {/* Row 3 - Mode */}

                  {formData.category != "portalDeveloped" &&
                    formData.category != "AppDeveloped" &&
                    formData.category != "LinksDeveloped" && (
                      <>
                        <div className={styles.formItem}>
                          <label>Mode and Outreach:</label>
                          <Controller
                            name="modeAndOutreach"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={ModeAndOutreachOptions}
                                onChange={(opt) => {
                                  field.onChange(opt.value);
                                  setFormData({
                                    ...formData,
                                    modeAndOutreach: opt.value,
                                  });
                                }}
                                value={
                                  ModeAndOutreachOptions.find(
                                    (opt) =>
                                      opt.value === formData.modeAndOutreach
                                  ) || null
                                }
                                placeholder="-- Select --"
                                classNamePrefix="controllerSelect"
                                className={styles.controllerSelect}
                                isSearchable={true}
                              />
                            )}
                          />
                        </div>
                      </>
                    )}
                </div>

                {/* ---- Dynamic Mode & Outreach fields ---- */}
                {/* {formData.modeAndOutreach === "FacetoFaceNumber" && (
                  <div className={styles.formGroup1}>
                    <div className={styles.formItemNumber}>
                      <label>Farmers</label>
                      <NumberField
                        value={formData.farmers || 0}
                        onChange={(val) =>
                          setFormData({ ...formData, farmers: val })
                        }
                        min={0}
                        step={1}
                      />
                    </div>
                    <div className={styles.formItemNumber}>
                      <label>Officials</label>
                      <NumberField
                        value={formData.officials || 0}
                        onChange={(val) =>
                          setFormData({ ...formData, officials: val })
                        }
                        min={0}
                        step={1}
                      />
                    </div>
                    <div className={styles.formItemNumber}>
                      <label>Total</label>
                      <NumberField
                        value={
                          (formData.farmers || 0) + (formData.officials || 0)
                        }
                        readOnly
                        min={0}
                        step={1}
                      />
                    </div>
                  </div>
                )} */}

                {/* {formData.modeAndOutreach === "OverPhoneNumber" && (
                  <div className={styles.formGroup1}>
                    <div className={styles.formItemNumber}>
                      <label>No. of Phone Calls</label>
                      <NumberField
                        value={formData.phoneCalls || 0}
                        onChange={(val) =>
                          setFormData({ ...formData, phoneCalls: val })
                        }
                        min={0}
                        step={1}
                      />
                    </div>
                  </div>
                )} */}

                {formData.modeAndOutreach == "IndividualNumber" && (
                  <>
                    <div className={styles.tabContent}>
                      <div className={styles.tabContent}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            textalign: "center",
                            width: "100%",
                          }}
                        >
                          <label
                            style={{
                              color: "rgb(30, 15, 165)",
                              fontSize: "24px",
                              fontWeight: "bold",
                              // textalign:"left"
                            }}
                          >
                            Individual Details
                          </label>

                          <button
                            type="button"
                            className={styles.addbtn}
                            onClick={() => {
                              setIndividualEntry({
                                name: "",
                                mobile: "",
                                gender: "",
                              });
                              setIndividualEditIndex(null);
                              setIndividualDialogOpen(true);
                            }}
                          >
                            <FaPlus
                              style={{
                                color: "#ce5d13",
                                textAlign: "right",
                              }}
                            />{" "}
                            Add
                          </button>
                        </div>

                        <div className={styles.tableWrapper}>
                          <table className={styles.table}>
                            <thead>
                              <tr>
                                <th rowSpan={2}>Sl. No</th>
                                <th rowSpan={2}>Name</th>
                                <th rowSpan={2}>Mobile No.</th>
                                <th rowSpan={2}>Gender</th>
                                <th rowSpan={2}>Action</th>
                              </tr>
                            </thead>

                            <tbody>
                              {individualDetails.length > 0 ? (
                                individualDetails.map((item, index) => (
                                  <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.mobile}</td>
                                    <td>{item.gender}</td>

                                    <td>
                                      <FaEdit
                                        style={{
                                          cursor: "pointer",
                                          marginRight: "10px",
                                          color: "green",
                                        }}
                                        onClick={() => {
                                          setIndividualEntry(item);
                                          setIndividualEditIndex(index);
                                          setIndividualDialogOpen(true);
                                        }}
                                      />
                                      <FaTrash
                                        style={{
                                          cursor: "pointer",
                                          color: "red",
                                        }}
                                        onClick={() =>
                                          setIndividualDetails(
                                            individualDetails.filter(
                                              (_, i) => i !== index
                                            )
                                          )
                                        }
                                      />
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  {/* total columns = 11, so colspan should be 11 */}
                                  <td
                                    colSpan={5}
                                    style={{ textAlign: "center" }}
                                  >
                                    No records yet
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* {formData.category && formData.modeAndOutreach === "total" && (
                  <div className={styles.formGroup1}>
                    {(categoryFieldMap[formData.category] || []).map(
                      (label, idx) => (
                        <div key={idx} className={styles.formItemNumber}>
                          <label>{label}</label>
                          <NumberField
                            value={formData[label] || 0}
                            onChange={(val) =>
                              setFormData({ ...formData, [label]: val })
                            }
                            min={0}
                            step={1}
                          />
                        </div>
                      )
                    )}

                    Show WhatsApp group name only once
                    {(categoryFieldMap[formData.category] || []).some(
                      (label) =>
                        label === "No of WhatsApp Groups" ||
                        label === "No of WhatsApp Messages" ||
                        label === "No of Answered WhatsApp Queries"
                    ) && (
                      <div className={styles.formItem}>
                        <label>WhatsApp Group Name:</label>
                        <input
                          type="text"
                          placeholder="Enter Group Name"
                          value={formData.groupName || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              groupName: e.target.value,
                            })
                          }
                        />
                      </div>
                    )}
                  </div>
                )} */}

                {formData.modeAndOutreach === "total" && (
                  <>
                    {institute ===
                    "Agricultural Technology Information Centre (ATIC)" ? (
                      // 🔹 ATIC special fields
                      <div className={styles.formGroup1}>
                        <div className={styles.formItem}>
                          <label>Group/Institute/Department Name:</label>
                          <input
                            type="text"
                            placeholder="Enter Name"
                            value={formData.groupName || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                groupName: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Phone Number:</label>
                          <input
                            type="text"
                            placeholder="Enter Phone Number"
                            value={formData.phoneNumber || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phoneNumber: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Location:</label>
                          <input
                            type="text"
                            placeholder="Enter Location"
                            value={formData.location || ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                location: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>No of Male Beneficiaries:</label>
                          <NumberField
                            value={formData.maleBeneficiaries || 0}
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                maleBeneficiaries: val,
                                totalBeneficiaries:
                                  (val || 0) +
                                  (formData.femaleBeneficiaries || 0),
                              })
                            }
                            min={0}
                            step={1}
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>No of Female Beneficiaries:</label>
                          <NumberField
                            value={formData.femaleBeneficiaries || 0}
                            onChange={(val) =>
                              setFormData({
                                ...formData,
                                femaleBeneficiaries: val,
                                totalBeneficiaries:
                                  (formData.maleBeneficiaries || 0) +
                                  (val || 0),
                              })
                            }
                            min={0}
                            step={1}
                          />
                        </div>

                        <div className={styles.formItem}>
                          <label>Total Beneficiaries:</label>
                          <input
                            type="text"
                            value={formData.totalBeneficiaries || 0}
                            readOnly
                          />
                        </div>
                      </div>
                    ) : (
                      // 🔹 Normal category fields (non-ATIC case)
                      <div className={styles.formGroup1}>
                        {(categoryFieldMap[formData.category] || []).map(
                          (label, idx) => (
                            <div key={idx} className={styles.formItemNumber}>
                              <label>{label}</label>
                              <NumberField
                                value={formData[label] || 0}
                                onChange={(val) =>
                                  setFormData({ ...formData, [label]: val })
                                }
                                min={0}
                                step={1}
                              />
                            </div>
                          )
                        )}
                        {(categoryFieldMap[formData.category] || []).some(
                          (label) =>
                            label === "No of WhatsApp Groups" ||
                            label === "No of WhatsApp Messages" ||
                            label === "No of Answered WhatsApp Queries"
                        ) && (
                          <div className={styles.formItem}>
                            {/* <label>WhatsApp Group Name:</label>
                            <input
                              type="text"
                              placeholder="Enter Group Name"
                              value={formData.groupName || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  groupName: e.target.value,
                                })
                              }
                            /> */}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {/* Last Row - Publisher, WebLinks, File */}
                {(formData.category === "portalDeveloped" ||
                  formData.category === "AppDeveloped" ||
                  formData.category === "LinksDeveloped") && (
                  <>
                    <div className={styles.borderFields}>
                      <div className={styles.tabContent}>
                        <div className={styles.formGroup1}>
                          <div className={styles.formItem}>
                            <label>Publisher:</label>
                            <input
                              type="text"
                              placeholder=" Enter Publisher"
                              value={formData.publisher || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  publisher: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className={styles.formItem}>
                            <label>Web Links/ App Links:</label>
                            <input
                              type="text"
                              placeholder=" Enter WebLinks"
                              value={formData.weblinks || ""}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  weblinks: e.target.value,
                                })
                              }
                            />
                          </div>
                          <UploadPhoto
                            fieldKey="publisheddoc"
                            label="Published Document:"
                            note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, max 5MB)"
                            accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg."
                            maxSizeMB={5}
                            formData={formData}
                            setFormData={setFormData}
                            className={` ${styles.formItem}`}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className={styles.backContinueBtn}>
                  <button type="submit" className={styles.backButton}>
                    Submit
                  </button>
                </div>
              </div>
            </div>
              </form>
          </div>
        </div>
    

      {individualDialogOpen && (
        <div
          style={{
            position: "fixed",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "20px",
            zIndex: 1000,
            width: "400px",
            borderRadius: "8px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "10px",
              color: "rgb(30, 15, 165)",
            }}
          >
            {individualEditIndex !== null ? "Edit Entry" : "Add Entry"}
          </h2>

          <div className={styles.formItem}>
            <label>Name:</label>
            <input
              type="text"
              value={individualEntry.name}
              onChange={(e) =>
                setIndividualEntry({ ...individualEntry, name: e.target.value })
              }
              placeholder="Enter Name"
            />
          </div>

          <div className={styles.formItem}>
            <label>Mobile No.:</label>
            <input
              type="number"
              value={individualEntry.mobile}
              onChange={(e) =>
                setIndividualEntry({
                  ...individualEntry,
                  mobile: e.target.value,
                })
              }
              placeholder="Enter Mobile No."
            />
          </div>

          <div>
            <label style={{ color: "rgb(30, 15, 165)", fontWeight: "bold", fontSize:"18px" }}>
              Gender:
            </label>
            <div>
              <label style={{ color: "rgb(30, 15, 165)" }}>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={individualEntry.gender === "Male"}
                  onChange={(e) =>
                    setIndividualEntry({
                      ...individualEntry,
                      gender: e.target.value,
                    })
                  }
                />
                Male
              </label>

              <label style={{ marginLeft: "15px", color: "rgb(30, 15, 165)" }}>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={individualEntry.gender === "Female"}
                  onChange={(e) =>
                    setIndividualEntry({
                      ...individualEntry,
                      gender: e.target.value,
                    })
                  }
                />
                Female
              </label>
            </div>
          </div>

          <div
            style={{ marginTop: "15px", textAlign: "center", display: "flex" }}
          >
            <button
              className={styles.continueButton}
              onClick={() => setIndividualDialogOpen(false)}
            >
              Cancel
            </button>
            <button
              className={styles.continueButton}
              onClick={() => {
                let updated = [...individualDetails];
                if (individualEditIndex !== null) {
                  updated[individualEditIndex] = individualEntry;
                } else {
                  updated.push(individualEntry);
                }
                setIndividualDetails(updated);
                setIndividualDialogOpen(false);
              }}
              style={{ marginRight: "" }}
            >
              {individualEditIndex !== null ? "Save" : "Add"}
            </button>
          </div>
        </div>
      )}
           <ScrollToggleButton containerRef={containerRef} /> 
    </>
  );
};

export default InfoSocialMediaService;
