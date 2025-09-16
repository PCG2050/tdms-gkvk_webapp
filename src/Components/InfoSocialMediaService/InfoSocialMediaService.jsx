import { useForm, Controller, useWatch } from "react-hook-form";
import Select from "react-select";
import { useState, useEffect } from "react";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import { useNavigate, useLocation } from "react-router-dom";
import styles1 from "/src/Styles/Stepper.module.css";
import { FaArrowUp, FaArrowDown,FaArrowLeft } from "react-icons/fa";
import Header from "/src/Layouts/Header";
import NumberField from "/src/Layouts/NumberField";
import OtherTextField from "/src/Layouts/OtherTextField";

import UploadPhoto from "../../Layouts/UploadPhoto";

const InfoSocialMediaService = ({ formData: initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState(initialData);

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
    { value: "NewsPaper", label: "NewsPaper" },
    { value: "FilmShows", label: "FilmShows" },
    { value: "Videos", label: "Videos" },
    { value: "TV", label: "TV" },
    { value: "Radio", label: "Radio" },
    { value: "PressVisit", label: "Press Visit" },
    { value: "PressRelease", label: "Press Release" },
    { value: "PressMeet", label: "Press Meet" },
    { value: "PressCoverage", label: "Press Coverage" },
    { value: "AppDeveloped", label: "App Developed" },
    { value: "WebsiteDeveloped", label: "Website Developed" },
    { value: "LinksDeveloped", label: "Links Developed" },
    { value: "portalDeveloped", label: "Portal Developed" },
    { value: "Facebook", label: "Facebook" },
    { value: "Twitter", label: "Twitter" },
    { value: "Consultancy", label: "Consultancy" },
    { value: "WhatsApp", label: "WhatsApp" },
    { value: "SMS", label: "SMS" },
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "Instagram", label: "Instagram" },
    { value: "YouTube", label: "YouTube" },
  ];

  const RelatedToOptions = [
    { value: "CapacityBuilding", label: "Capacity Building" },
    { value: "Others", label: "Others" },
    { value: "Training", label: "Training" },
    { value: "Project", label: "Project" },
    { value: "ExtensionActivity", label: "Extension Activity" },
  ];

  const ExtensionActivityOptions = [
    { value: "Nutrigarden", label: "Nutrigarden" },
    { value: "EDP", label: "EDP" },
    { value: "CCINM", label: "CCINM" },
    { value: "Conference", label: "Conference" },
    { value: "seminars", label: "seminars" },
    { value: "symposia", label: "symposia" },
    { value: "workshops", label: "workshops" },
    { value: "On Farm Testing", label: "On Farm Testing" },
    { value: "Demonstration", label: "Demonstration" },
    { value: "training programmes", label: "training programmes" },
    { value: "winter school", label: "winter school" },
    { value: "summer school", label: "summer school" },
    { value: "FFS", label: "FFS" },
    { value: "Awareness Programme", label: "Awareness Programme" },
    { value: "Walkathon", label: "Walkathon" },
    { value: "Brainstorming session", label: "Brainstorming session" },
    { value: "Conclave", label: "Conclave" },
    { value: "Congress", label: "Congress" },
    { value: "Campaign", label: "Campaign" },
    { value: "meeting", label: "meeting " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "Mela's", label: "Mela's " },
    { value: "Field days", label: "Field days " },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Group discussion", label: "Group discussion " },
    { value: "Visits", label: "Visits " },
    { value: "Educational tour", label: "Educational tour " },
    { value: "Important events/ days/ programs", label: "Important events/ days/ programs " },
    { value: "Camps", label: "Camps " },
    { value: "Diploma courses", label: "Diploma courses" },
    { value: "Certificate Courses", label: "Certificate Courses" },
    { value: "Summer Special courses", label: "Summer Special courses" },
    { value: "PGDMA", label: "PGDMA" },
    { value: "Orientation Programmes", label: "Orientation Programmes" },
    { value: "Collaborative Programs", label: "Collaborative Programs" },
    { value: "Short term course", label: "Short term course" },
    { value: "GOI", label: "GOI" },
    { value: "GOK", label: "GOK" },
    { value: "Collaborative", label: "Collaborative" },
    { value: "RKVY", label: "RKVY" },
    { value: "ICAR", label: "ICAR" },
    { value: "ICAR-Adhoc", label: "ICAR-Adhoc" },
    { value: "ICAR-Emeritus", label: "ICAR-Emeritus" },
    { value: "AICRP", label: "AICRP" },
    { value: "AICRP - voluntary center", label: "AICRP - voluntary center" },
    { value: "University", label: "University" },
    { value: "Variety", label: "Variety" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "Soil", label: "Soil" },
    { value: "Water", label: "Water" },
    // { value: "Soil and water", label: "Soil and water" },
    { value: "Plant", label: "Plant" },
    { value: "Compost", label: "Compost" },
    { value: "Biofuel", label: "Biofuel" },
    { value: "Pesticide", label: "Pesticide" },
    { value: "Herbicide", label: "Herbicide" },
    { value: "Fungicide", label: "Fungicide" },
    { value: "Insecticide", label: "Insecticide" },
    { value: "Seed germination", label: "Seed germination" },
    { value: "Seed pathogen", label: "Seed pathogen" },
    { value: "Aracicide", label: "Aracicide" },
    { value: "Biofertilizer", label: "Biofertilizer" },
    { value: "Equipments", label: "Equipments" },
    { value: "Fertilizer", label: "Fertilizer" },
    { value: "Form Trials Conducted", label: "Form Trials Conducted" },
  ];

  const ModeAndOutreachOptions = [
    { value: "FacetoFaceNumber", label: "Face to Face - Number" },
    { value: "OverPhoneNumber", label: "Over Phone - Number" },
    { value: "IndividualNumber", label: "Individual - Number" },
    {
      value: "total",
      label: "Group and total members / subscribers - No. & No.",
    },
  ];

  const ParticularsOptions = [
    { value: "Farmers", label: "Farmers" },
    { value: "RuralYouths", label: "Rural Youths" },
    { value: "ExtensionPersonnel", label: "Extension Personnel" },
    { value: "Youths", label: "Youths" },
    { value: "Others", label: "Others" },
  ];

  // Watching dropdown selections
  const selectedRelatedTo = useWatch({ control, name: "relatedTo" });
  const selectedMode = useWatch({ control, name: "modeAndOutreach" });

  return (
    <>
      <Header />
        <button onClick={() => navigate("/mainLayout")} className={styles.landingBack}>
                              <FaArrowLeft /> Back
                            </button>
                            
      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div className={styles.whiteBackground}>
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

                {/* Conditional Rows depending on RelatedTo */}
                {formData.relatedTo === "ExtensionActivity" ? (
                  <>
                    {/* Row 2 - Title, RelatedTo, ExtensionActivity, Location */}
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Title:</label>
                        <input
                          type="text"
                          value={formData.titlename || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              titlename: e.target.value,
                            })
                          }
                          placeholder="Enter Title"
                        />
                      </div>

                      <div className={styles.formItem}>
                        <label>Related to:</label>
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
                        label="Related to:"
                        value={formData?.otherRelatedTo || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherRelatedTo: val })
                        }
                        className={styles.formItem}
                      />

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
                    </div>

                    {/* Row 3 - Date, Particulars, Mode */}
                    <div className={styles.formGroup1}>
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
                    </div>
                  </>
                ) : (
                  <>
                    {/* Row 2 - Title, RelatedTo, Location, Date */}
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
                        <label>Related to:</label>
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
                        label="Related to:"
                        value={formData?.otherRelatedTo || ""}
                        onChange={(val) =>
                          setFormData({ ...formData, otherRelatedTo: val })
                        }
                        className={styles.formItem}
                      />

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
                    </div>

                    {/* Row 3 - Particulars, Mode */}
                    <div className={styles.formGroup1}>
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
                    </div>
                  </>
                )}

                {/* ---- Dynamic Mode & Outreach fields ---- */}
                {formData.modeAndOutreach === "FacetoFaceNumber" && (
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
                )}

                {formData.modeAndOutreach === "OverPhoneNumber" && (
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
                )}

                {formData.modeAndOutreach === "IndividualNumber" && (
                  <div className={styles.formGroup1}>
                    <div className={styles.formItem}>
                      <label>Phone Number</label>
                      <input
                        type="number"
                        placeholder="Enter Phone Number"
                        value={formData.phone || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}

                {formData.modeAndOutreach === "total" && (
                  <div className={styles.formGroup1}>
                    {[
                      "No of Phone Calls",
                      "Male SC/ST",
                      "Female SC/ST",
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
                      "App Developed",
                      "Website Developed",
                      "Links Developed",
                      "Portal Developed",
                      "No of Tweets",
                    ].map((label, idx) => (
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
                    ))}
                  </div>
                )}

                {/* Last Row - Publisher, WebLinks, File */}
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
                        <label>WebLinks:</label>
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
                        formData={formData}
                        setFormData={setFormData}
                        className={` ${styles.formItem}`}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.backContinueBtn}>
                  <button type="submit" className={styles.backButton}>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default InfoSocialMediaService;
