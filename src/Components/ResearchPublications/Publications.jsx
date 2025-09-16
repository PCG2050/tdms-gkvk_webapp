import React, { useState } from "react";
import styles from "/src/Styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from "../../Layouts/OtherTextField";
import NumberField from "../../Layouts/NumberField";
import UploadPhoto from "../../Layouts/UploadPhoto";
import { FaArrowLeft } from "react-icons/fa";

const Publications = ({ formData = {}, setFormData }) => {
  const { control, register, watch } = useForm();

  const PublicationTypes = [
    { value: "Popular Articles", label: "Popular Articles" },
    { value: "Research Papers", label: "Research Papers" },
    { value: "Abstracts", label: "Abstracts" },
    { value: "Leaflets", label: "Leaflets" },
    { value: "Folder", label: "Folder" },
    { value: "Training Manual", label: "Training Manual" },
    { value: "Literature/news", label: "Literature/news" },
    { value: "Kvk times", label: "Kvk times" },
    { value: "Book", label: "Book" },
    { value: "Book Chapter", label: "Book Chapter" },
    { value: "Research Articles", label: "Research Articles" },
    { value: "Short note", label: "Short note" },
    { value: "Review Paper", label: "Review Paper" },
    { value: "Short Communication", label: "Short Communication" },
    { value: "Review article", label: "Review article" },
    { value: "Poster", label: "Poster" },
    { value: "Broucher", label: "Broucher" },
    { value: "special article", label: "special article" },
    { value: "bulletin", label: "bulletin" },
    { value: "Handouts", label: "Handouts" },
    { value: "CaseStudies", label: "Case Studies" },
    { value: "News Letter", label: "News Letter" },
    { value: "Booklet", label: "Booklet" },
    { value: "succes stories", label: "succes stories" },
    {
      value: "coordinated to TV and radio programme",
      label: "coordinated to TV and radio programme",
    },

    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const modeOfPublicationTypes = [
    { value: "NewsPaper", label: "NewsPaper" },
    { value: "Periodical", label: "Periodical" },
    { value: "Journals", label: "Journals" },
    { value: "Papers", label: "Papers" },
    { value: "Online", label: "Online" },
    { value: "Hardcopy", label: "Hardcopy" },
    { value: "Magazine", label: "Magazine" },
    { value: "localNewsPaper", label: "Local News Paper" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const regionOptions = [
    { value: "District", label: "District" },
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "InterNational", label: "InterNational" },
    { value: "Other", label: "Other" },
  ];

  const YearOptions = [
    { value: "One", label: "1" },
    { value: "Two", label: "2" },
    { value: "Three", label: "3" },
    { value: "Four", label: "4" },
    { value: "Five", label: "5" },
    { value: "Six", label: "6" },
    { value: "Seven", label: "7" },
    { value: "Eight", label: "8" },
    { value: "Nine", label: "9" },
    { value: "Ten", label: "10" },
  ];

  const SourceInfoOptions = [
    { value: "Project", label: "Project" },
    { value: "StudentResearchWork", label: "Student ResearchWork" },
    { value: "ExtensionWork", label: "Extension Work" },
    { value: "Others", label: "Others" },
  ];

  const ExtensionWorkOptions = [
    { value: "CCINM", label: "CCINM " },
    { value: "Conference", label: "Conference " },
    { value: "seminars", label: "seminars " },
    { value: "symposia", label: "symposia " },
    { value: "workshops", label: "workshops " },
    { value: "On Farm Testing", label: "On Farm Testing " },
    { value: "Demonstration", label: "Demonstration " },
    { value: "training programmes", label: "training programmes " },
    { value: "winter school", label: "winter school " },
    { value: "summer school", label: "summer school " },
    { value: "FFS", label: "FFS " },
    { value: "Awareness Programme", label: "Awareness Programme " },
    { value: "Walkathon", label: "Walkathon " },
    { value: "Brainstorming session", label: "Brainstorming session " },
    { value: "Conclave", label: "Conclave " },
    { value: "Congress", label: "Congress " },
    { value: "Campaign", label: "Campaign " },
    { value: "meeting", label: "meeting " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "Mela's", label: "Mela's " },
    { value: "Field days", label: "Field days " },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Group discussion", label: "Group discussion " },
    { value: "Visits", label: "Visits " },
    { value: "Educational tour", label: "Educational tour " },
    {
      value: "Important events/ days/ programs",
      label: "Important events/ days/ programs ",
    },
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

  const magazineTypes = [
    { value: "Sudha", label: "Sudha" },
    { value: "Roopatara", label: "Roopatara" },
    { value: "VishwaKannada", label: "Vishwa Kannada" },
    { value: "Taranga", label: "Taranga" },
    { value: "Grihshobha", label: "Grihshobha" },
    { value: "StreeJagan", label: "Stree Jagan" },
    { value: "TheWeek", label: "The Week" },
    { value: "IndiaToday", label: "India Today" },
  ];

  const newsPaperTypes = [
    { value: "Prajavani", label: "Prajavani" },
    { value: "VijayaKarnataka", label: "Vijaya Karnataka" },
    { value: "Udayavani", label: "Udayavani" },
    { value: "SamyukthaKarnataka", label: "Samyuktha Karnataka" },
    { value: "Vijayavani", label: "Vijayavani" },
    { value: "KannadaPrabha", label: "Kannada Prabha" },
    { value: "Varthabharathi", label: "Varthabharathi" },
    { value: "HosaDigantha", label: "Hosa Digantha" },
    { value: "Vishwavani", label: "Vishwavani" },
    { value: "Sanjevani", label: "Sanjevani" },
    { value: "MangaluruSamchara", label: "Mangaluru Samachara" },
    { value: "DeccanHerald", label: "Deccan Herald" },
    { value: "TheNewIndianExpress", label: "The New Indian Express" },
    { value: "TheHindu", label: "The Hindu" },
  ];

  const handleFileChange = (e, key) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size should be less than 5MB.");
        e.target.value = ""; // reset input
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [key]: file,
      }));
    }
  };
  return (
    <>
      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={`${styles.formGroup1}`}>
          <div className={styles.formItem}>
            <label>Category :</label>
            <Controller
              name="typeOfPublication"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={PublicationTypes}
                  value={
                    PublicationTypes.find(
                      (opt) => opt.value === formData.typeOfPublication
                    ) || null
                  }
                  onChange={(opt) =>
                    setFormData({ ...formData, typeOfPublication: opt.value })
                  }
                  placeholder="-- Select --"
                  classNamePrefix="controllerSelect"
                  className={styles.controllerSelect}
                  isSearchable={true}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderColor: state.isFocused ? "transparent" : "black",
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
            watchValue={formData.typeOfPublication}
            expectedValue="Other"
            register={register}
            name="otherPublication"
            label="Other Type of Publication"
            value={formData?.otherPublication || ""}
            onChange={(val) =>
              setFormData({ ...formData, otherPublication: val })
            }
            className={styles.formItem}
          />

          <div className={styles.formItem}>
            <label>Title:</label>
            <input
              type="text"
              placeholder="Enter Title of Publication"
              value={formData?.titleOfPublication || ""}
              onChange={(e) =>
                setFormData({ ...formData, titleOfPublication: e.target.value })
              }
            />
          </div>

          <div className={styles.formItem}>
            <label>Mode:</label>
            <Controller
              name="modeOfPublication"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={modeOfPublicationTypes}
                  value={
                    modeOfPublicationTypes.find(
                      (opt) => opt.value === formData.modeOfPublication
                    ) || null
                  }
                  onChange={(opt) =>
                    setFormData({ ...formData, modeOfPublication: opt.value })
                  }
                  placeholder="-- Select --"
                  classNamePrefix="controllerSelect"
                  className={styles.controllerSelect}
                  isSearchable={true}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderColor: state.isFocused ? "transparent" : "black",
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
            watchValue={formData.modeOfPublication}
            expectedValue="Other"
            register={register}
            name="otherModeOfPublication"
            label="Other Mode of Publication"
            value={formData?.otherModeOfPublication || ""}
            onChange={(val) =>
              setFormData({ ...formData, otherModeOfPublication: val })
            }
            className={styles.formItem}
          />

          {formData.modeOfPublication == "Magazine" && (
            <>
              <div className={styles.formItem}>
                <label>Magazine:</label>
                <Controller
                  name="magazine"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={magazineTypes}
                      value={
                        magazineTypes.find(
                          (opt) => opt.value === formData.magazine
                        ) || null
                      }
                      onChange={(opt) =>
                        setFormData({ ...formData, magazine: opt.value })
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
            </>
          )}

          {formData.modeOfPublication == "localNewsPaper" && (
            <>
              <div className={styles.formItem}>
                <label>Local News Paper:</label>
                <Controller
                  name="localnewspaper"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={newsPaperTypes}
                      value={
                        newsPaperTypes.find(
                          (opt) => opt.value === formData.localnewspaper
                        ) || null
                      }
                      onChange={(opt) =>
                        setFormData({ ...formData, localnewspaper: opt.value })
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
            </>
          )}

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
                      borderColor: state.isFocused ? "transparent" : "black",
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
            expectedValue="Other"
            register={register}
            name="otherRegion"
            label="Other Region"
            value={formData?.otherRegion || ""}
            onChange={(val) => setFormData({ ...formData, otherRegion: val })}
            className={styles.formItem}
          />

          <div className={styles.formItem}>
            <label>MJAS format:</label>
            <input
              type="text"
              placeholder="Enter MJAS format"
              value={formData?.mjas || ""}
              onChange={(e) =>
                setFormData({ ...formData, mjas: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={` ${styles.formGroup3}`}>
          <label
            htmlFor="publication"
            style={{ fontSize: "24px", paddingLeft: "15px" }}
          >
            {" "}
            Publication
          </label>
        </div>
        <div className={`${styles.formGroup1}`}>
          <div className={` ${styles.formItem}`}>
            <label>Title:</label>
            <input
              type="text"
              placeholder="Enter Title"
              value={formData?.Publicationtitle || ""}
              onChange={(e) =>
                setFormData({ ...formData, Publicationtitle: e.target.value })
              }
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Book/Proceedings/Journal Title:</label>
            <input
              type="text"
              placeholder="Enter Book/Proceedings/Journal Title"
              value={formData?.booktitle || ""}
              onChange={(e) =>
                setFormData({ ...formData, booktitle: e.target.value })
              }
            />
          </div>

          <div className={styles.formItem}>
  <label>Year:</label>
  <Controller
    name="year"
    control={control}
    render={({ field }) => (
      <Select
        {...field}
        options={Array.from({ length: 70 }, (_, i) => {
          const year = new Date().getFullYear() - i;
          return { value: year, label: year.toString() };
        })}
        value={
          formData.year
            ? { value: formData.year, label: formData.year.toString() }
            : null
        }
        onChange={(opt) =>
          setFormData({ ...formData, year: opt ? opt.value : "" })
        }
        placeholder="-- Select Year --"
        classNamePrefix="controllerSelect"
        className={styles.controllerSelect}
        isSearchable={true}
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? "transparent" : "black",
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


          <div className={styles.formItem}>
            <label>Volume</label>
            <NumberField
              value={formData.volume || 0}
              onChange={(val) => setFormData({ ...formData, volume: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Issue:</label>
            <input
              type="text"
              placeholder="Enter Issue"
              value={formData?.issue || ""}
              onChange={(e) =>
                setFormData({ ...formData, issue: e.target.value })
              }
            />
          </div>

          <div className={styles.formItem}>
            <label>Pages From:</label>
            <NumberField
              value={formData.pagesfrom || 0}
              onChange={(val) => setFormData({ ...formData, pagesfrom: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

             <div className={styles.formItem}>
            <label>Pages To:</label>
            <NumberField
              value={formData.pagesto || 0}
              onChange={(val) => setFormData({ ...formData, pagesto: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={styles.formItem}>
            <label>ISBN Number:</label>
            <NumberField
              value={formData.isbnno || 0}
              onChange={(val) => setFormData({ ...formData, isbnno: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>University Publication Number:</label>
            <input
              type="number"
              placeholder="Enter Univerisity Publication No."
              value={formData?.upno || ""}
              onChange={(e) =>
                setFormData({ ...formData, upno: e.target.value })
              }
            />
          </div>

          <div className={styles.formItem}>
            <label>NAAS Rating</label>
            <NumberField
              value={formData.rating || 0}
              onChange={(val) => setFormData({ ...formData, rating: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={styles.formItem}>
            <label>Impact Factor</label>
            <NumberField
              value={formData.factor || 0}
              onChange={(val) => setFormData({ ...formData, factor: val })}
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={` ${styles.formItem}`}>
            <label>Publication WebLink:</label>
            <input
              type="text"
              placeholder="Enter WebLink"
              value={formData?.weblink || ""}
              onChange={(e) =>
                setFormData({ ...formData, weblink: e.target.value })
              }
            />
          </div>

          <UploadPhoto
            fieldKey="firstpdf"
            label="1st page/cover page:"
            note="(PDF, DOC, DOCX allowed, max 2MB)"
            accept=".pdf,.doc,.docx"
            maxSizeMB = {2}
            formData={formData}
            setFormData={setFormData}
            className={` ${styles.formItem}`}
          />

          <UploadPhoto
            fieldKey="secondpdf"
            label="Whole publication:"
            note="(PDF, DOC, DOCX allowed, max 5MB)"
            accept=".pdf,.doc,.docx"
            maxSizeMB = {5}
            formData={formData}
            setFormData={setFormData}
            className={` ${styles.formItem}`}
          />
        </div>
      </div>

      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <label
          style={{
            color: "rgb(30, 15, 165)",
            fontSize: "24px",
            fontWeight: "bold",
            paddingLeft: "15px",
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
                      borderColor: state.isFocused ? "transparent" : "black",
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
              <label>Title of thesis / Project / Paper / Others:</label>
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

          {/* if we choose extension activity */}
          {formData.typeOfSource === "ExtensionWork" && (
            <div className={styles.formItem}>
              <label>Extension Work:</label>
              <Controller
                name="extensionWork"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={ExtensionWorkOptions}
                    onChange={(opt) => {
                      field.onChange(opt.value); // update react-hook-form value
                      setFormData({
                        ...formData,
                        extensionWork: opt.value, // keep in your formData state
                      });
                    }}
                    value={
                      ExtensionWorkOptions.find(
                        (opt) => opt.value === field.value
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
          )}
        </div>
      </div>

      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={` ${styles.formGroup3}`}>
          <label
            htmlFor="fundingAgency"
            style={{ fontSize: "24px", paddingLeft: "15px" }}
          >
            {" "}
            Funding Agency
          </label>
        </div>

        <div className={`${styles.formGroup1}`}>
          <div className={styles.formItemNumber}>
            <label>Funds(Rs):</label>

            <NumberField
              value={formData.fundingAgency || 0}
              onChange={(val) =>
                setFormData({ ...formData, fundingAgency: val })
              }
              min={0}
              step={1}
              className={styles.numberInput}
            />
          </div>

          <div className={styles.formItem}>
            <label>Sponsor Details:</label>
            <input
              type="text"
              value={formData?.sponsorDetails || ""}
              onChange={(e) =>
                setFormData({ ...formData, sponsorDetails: e.target.value })
              }
              placeholder="Enter Sponsor Details"
            />
          </div>
        </div>
      </div>

      <div className={`${styles.borderFields} ${styles.tabContent}`}>
        <div className={` ${styles.formGroup3}`}>
          <label
            htmlFor="permissionLetter"
            style={{ fontSize: "24px", paddingLeft: "15px" }}
          >
            {" "}
            University Permission Letter
          </label>
        </div>

        <div className={`${styles.formGroup1}`}>
          <div className={styles.formItem}>
            <label>Date:</label>
            <input
              type="date"
              value={formData?.permissionDate || ""}
              onChange={(e) =>
                setFormData({ ...formData, permissionDate: e.target.value })
              }
            />
          </div>

          <UploadPhoto
            fieldKey="uniPermissionLtr"
            label="Upload file:"
            note="(PDF, DOC, DOCX allowed, max 2MB)"
            accept=".pdf,.doc,.docx"
            maxSizeMB = {2}
            formData={formData}
            setFormData={setFormData}
          />
        </div>
      </div>
    </>
  );
};

export default Publications;
