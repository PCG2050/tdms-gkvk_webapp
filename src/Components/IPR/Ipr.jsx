import React from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import Select from "react-select";
import { useState, useEffect } from "react";
import styles from "/src/styles/InfoSocialMediaService.module.css";
import Header from "/src/Layouts/Header";
import OtherTextField from "../../Layouts/OtherTextField";
import { useNavigate } from "react-router-dom";

const Ipr = ({ formData: initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState(initialData);
  const { control } = useForm();

    useEffect(() => {
      if (initialData && Object.keys(initialData).length > 0) {
        setFormData(initialData);
      } else {
        setFormData({}); // clear for new form
      }
    }, [initialData]);
  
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

  const GrantTypeOptions=[
    { value: "Patent", label: "Patent" },
    { value: "Design", label: "Design" },
    { value: "RegistrationNumber", label: "Registration Number" },
  ]

  const SourceInfoOptionsOne=[
        { value: "Project", label: "Project" },
    { value: "StudentResearchWork", label: "Student ResearchWork" },
    { value: "Others", label: "Others" },
  ]

  const SourceInfoOptionsTwo=[
        { value: "TitleOfThesis", label: "Title of Thesis" },
    { value: "Project", label: "Project" },
    { value: "Paper", label: "Paper" },
    { value: "Others", label: "Others" },
  ]

  const sourceGrantTypeOptions=[
      { value: "Project", label: "Project" },
    { value: "Fellowship", label: "Fellowship" },
        { value: "Self", label: "Self" },
    { value: "Sponsored", label: "Sponsored" },
    { value: "Others", label: "Others" },
  ]
  return (
    <>
      <Header />
      <form onSubmit={handleSubmit}>
        <div className={styles.subMain}>
          <div className={styles.whiteBackground}>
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
                </div>

                <div className={styles.borderFields}>
                  <div className={styles.tabContent}>
                    <label
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        color: "rgb(30, 15, 165)",
                        paddingBottom: "10px",
                      }}
                    >
                      Granting Agency
                    </label>
                    <div className={styles.formGroup1}>
                      <div className={styles.formItem}>
                        <label>Institution Name:</label>
                        <input
                          type="text"
                          placeholder=" Enter Institution Name"
                        />
                      </div>
                      <div className={styles.formItem}>
                        <label>Address:</label>
                        <input type="text" placeholder=" Enter Address" />
                      </div>
                      <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input type="text" placeholder=" Enter WebLinks" />
                      </div>
                      <div className={styles.formItem}>
                        <label>Broucher:</label>
                        <input type="file" placeholder=" Choose file" />
                      </div>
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
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "rgb(30, 15, 165)",
                          paddingBottom: "10px",
                        }}
                      >
                        Application
                      </label>
                      <div className={styles.formGroup1}>
                        <div className={styles.formItem}>
                          <label>Application Number</label>
                          <input
                            type="number"
                            placeholder=" Enter Application No."
                          />
                        </div>
                        <div className={styles.formItem}>
                          <label>Date</label>
                          <input type="date"  />
                        </div>
                        <div className={styles.formItem}>
                          <label>Application Pdf</label>
                          <input type="file" placeholder=" Choose file" />
                        </div>
                        <div className={styles.formItem}>
                          <label>University Approval Letter</label>
                          <input type="file" placeholder=" Choose file" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.borderFields}>
                    <div className={styles.tabContent}>
                      <label
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "rgb(30, 15, 165)",
                          paddingBottom: "10px",
                        }}
                      >
                        Publishing
                      </label>
                      <div className={styles.formGroup1}>
                        <div className={styles.formItem}>
                          <label>Publication Number</label>
                          <input
                            type="number"
                            placeholder=" Enter Application No."
                          />
                        </div>
                        <div className={styles.formItem}>
                          <label>Date</label>
                          <input type="date"  />
                        </div>
                        <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input type="text" placeholder=" Enter WebLinks" />
                      </div>
                        <div className={styles.formItem}>
                          <label>Published Document</label>
                          <input type="file" placeholder=" Choose file" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.borderFields}>
                    <div className={styles.tabContent}>
                      <label
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "rgb(30, 15, 165)",
                          paddingBottom: "10px",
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
                                    (opt) =>
                                      opt.value === formData.grantType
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
                          <input type="date"  />
                        </div>
                         <div className={styles.formItem}>
                          <label>To Date</label>
                          <input type="date"  />
                        </div>
                         <div className={styles.formItem}>
                          <label>Duration(months)</label>
                          <input type="number"  />
                        </div>
                         <div className={styles.formItem}>
                        <label>WebLinks:</label>
                        <input type="text" placeholder=" Enter WebLinks" />
                      </div>
                       
                        <div className={styles.formItem}>
                          <label>Registered/Grant Certificate</label>
                          <input type="file" placeholder=" Choose file" />
                        </div>
                      </div>
                    </div>
                  </div>

                   <div className={styles.borderFields}>
                    <div className={styles.tabContent}>
                      <label
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "rgb(30, 15, 165)",
                          paddingBottom: "10px",
                        }}
                      >
                        Source of Information
                      </label>
                      <div className={styles.formGroup1}>
                         <div className={styles.formItem}>
                          <label>Dropdown1:</label>
                          <Controller
                            name="SourceInfoTypeOne"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={SourceInfoOptionsOne}
                                value={
                                  SourceInfoOptionsOne.find(
                                    (opt) =>
                                      opt.value === formData.SourceInfoTypeOne
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    SourceInfoTypeOne: opt.value,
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
                          watchValue={formData.SourceInfoTypeOne}
                          expectedValue="Others"
                          name="otherSouceInfoOneType"
                          label="Other Source Info Type"
                          value={formData?.otherSourceInfoOneType || ""}
                          onChange={(val) =>
                            setFormData({
                              ...formData,
                              otherSourceInfoOneType: val,
                            })
                          }
                          className={styles.formItem1}
                        />



                         <div className={styles.formItem}>
                          <label>Dropdown2:</label>
                          <Controller
                            name="SourceInfoTypeTwo"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={SourceInfoOptionsTwo}
                                value={
                                  SourceInfoOptionsTwo.find(
                                    (opt) =>
                                      opt.value === formData.SourceInfoTypeTwo
                                  ) || null
                                }
                                onChange={(opt) =>
                                  setFormData({
                                    ...formData,
                                    SourceInfoTypeTwo: opt.value,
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
                          watchValue={formData.SourceInfoTypeTwo}
                          expectedValue="Others"
                          name="otherSouceInfoTwoType"
                          label="Other Source Info Type"
                          value={formData?.otherSourceInfoTwoType || ""}
                          onChange={(val) =>
                            setFormData({
                              ...formData,
                              otherSourceInfoTwoType: val,
                            })
                          }
                          className={styles.formItem1}
                        />
                      </div>
                    </div>
                  </div>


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
                                    (opt) =>
                                      opt.value === formData.soucegrantType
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
                        <input type="text" placeholder=" Enter Funding Agency" />
                      </div>
                       <div className={styles.formItem}>
                        <label>Funds/Grants:</label>
                        <input type="text" placeholder=" Enter Funds/Grants" />
                      </div>
                      <div className={styles.formItem}>
                        <label>Abstract:</label>
                        <input type="textarea" placeholder=" Enter Abstract" />
                      </div>
                      
                      </div>
                              <button type="submit" className={styles.backButton}>Submit</button>


              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default Ipr;