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
    { value: "Select", label: "--Select--" },
    { value: "Abstracts", label: "Abstracts" },
    { value: "Book", label: "Book" },
    { value: "Book Chapter", label: "Book Chapter" },
    { value: "Booklet", label: "Booklet" },
    { value: "Broucher", label: "Broucher" },
    { value: "bulletin", label: "Bulletin" },
    { value: "CaseStudies", label: "Case Studies" },
    { value: "Composium", label: "Composium" },
    {
      value: "coordinated to TV and radio programme",
      label: "coordinated to TV and radio programme",
    },
    { value: "Flashcards", label: "Flashcards" },
    { value: "Folder", label: "Folder" },
    { value: "Handouts", label: "Handouts" },
    { value: "Kvk times", label: "KVK times" },
    { value: "Leaflets", label: "Leaflets" },
    { value: "Literature/news", label: "Literature/news" },
    { value: "localNewsPaper", label: "News Paper" },
    { value: "Magazine", label: "Magazine" },
    { value: "Mannual", label: "Mannual" },
    { value: "News Letter", label: "News Letter" },
    { value: "Popular Articles", label: "Popular Articles" },
    { value: "Poster", label: "Poster" },
    { value: "Research Articles", label: "Research Articles" },
    { value: "Research Papers", label: "Research Papers" },
    { value: "Review article", label: "Review article" },
    { value: "Review Paper", label: "Review Paper" },
    { value: "Short Communication", label: "Short Communication" },
    { value: "Short note", label: "Short note" },
    { value: "special article", label: "special article" },
    { value: "succes stories", label: "succes stories" },
    { value: "Training Manual", label: "Training Manual" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const modeOfPublicationTypes = [
    { value: "Select", label: "--Select--" },
    { value: "Hardcopy", label: "Hardcopy" },
    { value: "Journals", label: "Journals" },
    { value: "Online", label: "Online" },
    { value: "Periodical", label: "Periodical" },
    { value: "Not Applicable", label: "Not Applicable" },
    { value: "Other", label: "Other" },
  ];

  const regionOptions = [
    { value: "Select", label: "--Select--" },
    { value: "District", label: "District" },
    { value: "State", label: "State" },
    { value: "National", label: "National" },
    { value: "InterNational", label: "InterNational" },
    { value: "Other", label: "Other" },
  ];

  const SourceInfoOptions = [
    { value: "Select", label: "--Select--" },
    { value: "ExtensionWork", label: "Extension Work" },
    { value: "Project", label: "Project" },
    { value: "StudentResearchWork", label: "Student ResearchWork" },
    { value: "Others", label: "Others" },
  ];

  const ExtensionWorkOptions = [
    { value: "Select", label: "--Select--" },
    { value: "AICRP", label: "AICRP " },
    { value: "AICRP - voluntary center", label: "AICRP - voluntary center " },
    { value: "Annual Group Meeting", label: "Annual Group Meeting " },
    { value: "Aracicide", label: "Aracicide " },
    { value: "Awareness Programme", label: "Awareness Programme " },
    { value: "Biofertilizer", label: "Biofertilizer " },
    { value: "Biofuel", label: "Biofuel " },
    { value: "Brainstorming session", label: "Brainstorming session " },
    { value: "Campaign", label: "Campaign " },
    { value: "Camps", label: "Camps " },
    { value: "CCINM", label: "CCINM " },
    { value: "Certificate Courses", label: "Certificate Courses " },
    { value: "Collaborative", label: "Collaborative " },
    { value: "Collaborative Programs", label: "Collaborative Programs " },
    { value: "Compost", label: "Compost " },
    { value: "Conference", label: "Conference " },
    { value: "Conclave", label: "Conclave " },
    { value: "Congress", label: "Congress " },
    { value: "Demonstration", label: "Demonstration " },
    { value: "Diploma courses", label: "Diploma courses " },
    { value: "Educational tour", label: "Educational tour " },
    { value: "Equipments", label: "Equipments " },
    { value: "Exhibition", label: "Exhibition " },
    { value: "FFS", label: "FFS " },
    { value: "Fertilizer", label: "Fertilizer " },
    { value: "Field days", label: "Field days " },
    { value: "Form Trials Conducted", label: "Form Trials Conducted " },
    { value: "Fungicide", label: "Fungicide " },
    { value: "GOI", label: "GOI " },
    { value: "GOK", label: "GOK " },
    { value: "Group discussion", label: "Group discussion " },
    { value: "Herbicide", label: "Herbicide " },
    { value: "Hybrid", label: "Hybrid " },
    { value: "ICAR", label: "ICAR " },
    { value: "ICAR-Adhoc", label: "ICAR-Adhoc " },
    { value: "ICAR-Emeritus", label: "ICAR-Emeritus " },
    {
      value: "Important events/ days/ programs",
      label: "Important events/ days/ programs ",
    },
    { value: "Insecticide", label: "Insecticide " },
    { value: "meeting", label: "Meeting " },
    { value: "Mela's", label: "Mela's " },
    { value: "On Farm Testing", label: "On Farm Testing " },
    { value: "Orientation Programmes", label: "Orientation Programmes " },
    { value: "PGDMA", label: "PGDMA " },
    { value: "Pesticide", label: "Pesticide " },
    { value: "Plant", label: "Plant " },
    { value: "RKVY", label: "RKVY " },
    { value: "Seed germination", label: "Seed germination " },
    { value: "Seed pathogen", label: "Seed pathogen " },
    { value: "seminars", label: "Seminars " },
    { value: "Short term course", label: "Short term course " },
    { value: "Soil", label: "Soil " },
    { value: "summer school", label: "Summer School " },
    { value: "Summer Special courses", label: "Summer Special courses " },
    { value: "symposia", label: "symposia " },
    { value: "training programmes", label: "training programmes " },
    { value: "University", label: "University " },
    { value: "Variety", label: "Variety " },
    { value: "Visits", label: "Visits " },
    { value: "Walkathon", label: "Walkathon " },
    { value: "Water", label: "Water " },
    { value: "winter school", label: "winter school " },
    { value: "workshops", label: "workshops " },
  ];

  const kannadaMagazine = [
    { value: "Select", label: "--Select--" },
    { value: "Grihshobha", label: "Grihshobha" },
    { value: "Roopatara", label: "Roopatara" },
    { value: "StreeJagan", label: "Stree Jagan" },
    { value: "Sudha", label: "Sudha" },
    { value: "Taranga", label: "Taranga" },
    { value: "VishwaKannada", label: "Vishwa Kannada" },
  ];

  const englishMagazine = [
    { value: "Select", label: "--Select--" },
    { value: "BusinessToday", label: "Business Today" },
    { value: "Forbes", label: "Forbes" },
    { value: "IndiaToday", label: "India Today" },
    { value: "TheWeek", label: "The Week" },
  ];

  const kannadaNewsPaper = [
    { value: "Select", label: "--Select--" },
    { value: "HosaDigantha", label: "Hosa Digantha" },
    { value: "KannadaPrabha", label: "Kannada Prabha" },
    { value: "MangaluruSamchara", label: "Mangaluru Samachara" },
    { value: "Prajavani", label: "Prajavani" },
    { value: "SamyukthaKarnataka", label: "Samyuktha Karnataka" },
    { value: "Sanjevani", label: "Sanjevani" },
    { value: "Udayavani", label: "Udayavani" },
    { value: "Varthabharathi", label: "Varthabharathi" },
    { value: "VijayaKarnataka", label: "Vijaya Karnataka" },
    { value: "Vijayavani", label: "Vijayavani" },
    { value: "Vishwavani", label: "Vishwavani" },
  ];

  const englishNewsPaper = [
    { value: "Select", label: "--Select--" },
    { value: "BangaloreLine", label: "Bangalore Line" },
    { value: "BangaloreMirror", label: "Bangalore Mirror" },
    { value: "DeccanHerald", label: "Deccan Herald" },
    { value: "TheHindu", label: "The Hindu" },
    { value: "TheNewIndianExpress", label: "The New Indian Express" },
    { value: "TheTimesofIndia", label: "The Times of India" },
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

          {formData.typeOfPublication == "Magazine" &&
            formData.modeOfPublication == "Hardcopy" && (
              <>
                <div className={styles.formItem}>
                  <label>Kannada Magazine:</label>
                  <Controller
                    name="kannadaMagazines"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={kannadaMagazine}
                        value={kannadaMagazine.filter((opt) =>
                          (formData.kannadaMagazines || []).includes(opt.value)
                        )}
                        onChange={(selected) =>
                          setFormData({
                            ...formData,
                            kannadaMagazines: selected
                              ? selected.map((s) => s.value)
                              : [],
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        isMulti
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

                <div className={styles.formItem}>
                  <label>English Magazine:</label>
                  <Controller
                    name="englishMagazines"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={englishMagazine}
                        value={englishMagazine.filter((opt) =>
                          (formData.englishMagazines || []).includes(opt.value)
                        )}
                        onChange={(selected) =>
                          setFormData({
                            ...formData,
                            englishMagazines: selected
                              ? selected.map((s) => s.value)
                              : [],
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        isMulti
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

          {formData.typeOfPublication == "localNewsPaper" &&
            formData.modeOfPublication == "Hardcopy" && (
              <>
                <div className={styles.formItem}>
                  <label>Kannada NewsPaper:</label>
                  <Controller
                    name="localnewspapers"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={kannadaNewsPaper}
                        value={kannadaNewsPaper.filter((opt) =>
                          (formData.localnewspapers || []).includes(opt.value)
                        )}
                        onChange={(selected) =>
                          setFormData({
                            ...formData,
                            localnewspapers: selected
                              ? selected.map((s) => s.value)
                              : [],
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        isMulti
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

                <div className={styles.formItem}>
                  <label>English NewsPaper:</label>
                  <Controller
                    name="localEngnewspapers"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={englishNewsPaper}
                        value={englishNewsPaper.filter((opt) =>
                          (formData.localEngnewspapers || []).includes(
                            opt.value
                          )
                        )}
                        onChange={(selected) =>
                          setFormData({
                            ...formData,
                            localEngnewspapers: selected
                              ? selected.map((s) => s.value)
                              : [],
                          })
                        }
                        placeholder="-- Select --"
                        classNamePrefix="controllerSelect"
                        className={styles.controllerSelect}
                        isSearchable={true}
                        isMulti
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
                      ? {
                          value: formData.year,
                          label: formData.year.toString(),
                        }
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
            note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, max 5MB)"
            accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg."
            maxSizeMB={5}
            formData={formData}
            setFormData={setFormData}
            className={` ${styles.formItem}`}
          />

          <UploadPhoto
            fieldKey="secondpdf"
            label="Whole Publication:"
            note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, max 5MB)"
            accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg,."
            maxSizeMB={5}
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
            note="(.doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv., .png, .jpeg, .jpg, max 5MB)"
            accept=".doc, .docx, .xls, .xlsx, .ppt, .pptx, .pdf, .txt, .csv, .png, .jpeg, .jpg,."
            maxSizeMB={5}
            formData={formData}
            setFormData={setFormData}
          />
        </div>
      </div>
    </>
  );
};

export default Publications;
