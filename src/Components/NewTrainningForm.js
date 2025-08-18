import React, { useState } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/NewTrainningmodule.css";

export default function NewTrainingPage() {
  const [selectedOption, setSelectedOption] = useState("A");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const [trainingForm, setTrainingForm] = useState({
    SLNo: "",
    Name: "",
    TitleoftheTraining: "",
    Date: "",
    Duration: "",
    NoofTrainings: "",
    NoofParticipants: ""
  });

  const [activitiesForm, setActivitiesForm] = useState({
    AnyotherActivities: "",
    activityPhoto: null
  });

  const [researchPub, setResearchPub] = useState({
    TypeofPublication: "",
    TitleofthePublication: "",
    Authors: "",
    NewsPaper: "",
    Date: "",
    activityPhoto: null
  });

  // handle input + file fields
  const handleChange = (e, formState, setFormState) => {
    const { name, value, type, files } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const isFormComplete = (formData) => {
    return Object.values(formData).every(
      (value) => value !== "" && value !== null
    );
  };

  const handleSubmit = (e, formData) => {
    e.preventDefault();
    if (!isFormComplete(formData)) {
      alert("Please fill in all fields before submitting.");
      return;
    }
    if (window.confirm("Are you sure you want to submit this data?")) {
      console.log("Form Submitted:", formData);
      alert("Data Submitted Successfully!");
    }
  };

  return (
    <div className="page-layout">
      <div className="_content_evjwb_253">
        {/* Left Menu */}
        <div className="_leftMenu_evjwb_273">
          <button
            className={`_menuBtn_evjwb_289 ${selectedOption === "A" ? "active" : ""
              }`}
            onClick={() => setSelectedOption("A")}
          >
            A. Training Programmes
          </button>
          <button
            className={`_menuBtn_evjwb_289 ${selectedOption === "B" ? "active" : ""
              }`}
            onClick={() => setSelectedOption("B")}
          >
            B. Other Activities
          </button>
          <button
            className={`_menuBtn_evjwb_289 ${selectedOption === "C" ? "active" : ""
              }`}
            onClick={() => setSelectedOption("C")}
          >
            C. Research Publications
          </button>
        </div>

        {/* Right Content */}
        <div className="_rightContet_evjwb_335">
          <div className="constant-form-container">
            <h2>Farmers Training Institute (FTI)</h2>

            {/* Training Form */}
            {selectedOption === "A" && (
              <form
                onSubmit={(e) => handleSubmit(e, trainingForm)}
                className="split-form"
              >
                <h3>(a) Training Programmes Organized</h3>
                <div className="form-grid">
                  {[
                    { id: "SLNo", label: "Sl.No" },
                    { id: "Name", label: "Name of the Sponsored Organization" },
                    { id: "TitleoftheTraining", label: "Title of the Training" },
                    { id: "Date", label: "Date", type: "date" },
                    { id: "Duration", label: "Duration" },
                    { id: "NoofTrainings", label: "No. of Trainings" },
                    { id: "NoofParticipants", label: "No. of Participants" }
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id}>{field.label}</label>
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type || "text"}
                        value={trainingForm[field.id]}
                        onChange={(e) =>
                          handleChange(e, trainingForm, setTrainingForm)
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="button-row">
                  <button type="submit" className="submit-button">
                    Submit
                  </button>
                </div>
              </form>
            )}

            {/* Activities Form */}
            {selectedOption === "B" && (
              <form
                onSubmit={(e) => handleSubmit(e, activitiesForm)}
                className="split-form"
              >
                <h3>(b) Any Other Activities</h3>
                <div className="form-grid">
                  <div>
                    <label htmlFor="AnyotherActivities">
                      Describe Activities
                    </label>
                    <textarea
                      id="AnyotherActivities"
                      name="AnyotherActivities"
                      value={activitiesForm.AnyotherActivities}
                      onChange={(e) =>
                        handleChange(e, activitiesForm, setActivitiesForm)
                      }
                    />
                  </div> <br />
                  <div className="photoFile" style={{}}>
                    <label style={{ paddingBottom: "0em" }}>
                      Upload Photo<span style={{ color: "red" }}>*</span>
                    </label>

                    {/* Hidden file input */}
                    <input
                      type="file"
                      name="photo"
                      accept="image/jpeg, image/png, image/jpg"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                    />

                    {/* Button to open file picker */}
                    <button type="button" className="upload-button" onClick={handleClick}>
                      <p style={{ fontStyle: "italic", marginBottom: "4px" }}>
                        Choose Recent Photo
                      </p>
                    </button>
                  </div>
                </div>
                <div className="button-row">
                  <button type="submit" className="submit-button">
                    Submit
                  </button>
                </div>
              </form>
            )}

            {/* Research Form */}
            {selectedOption === "C" && (
              <form
                onSubmit={(e) => handleSubmit(e, researchPub)}
                className="split-form"
              >
                <h3>(c) Research Publications</h3>
                <div className="form-grid">
                  {/* Keep normal inputs */}
                  <div>
                    <label htmlFor="TypeofPublication">Type of Publication</label>
                    <input
                      id="TypeofPublication"
                      name="TypeofPublication"
                      value={researchPub.TypeofPublication}
                      onChange={(e) => handleChange(e, researchPub, setResearchPub)}
                    />
                  </div>

                  <div>
                    <label htmlFor="TitleofthePublication">Title of the Publication</label>
                    <input
                      id="TitleofthePublication"
                      name="TitleofthePublication"
                      value={researchPub.TitleofthePublication}
                      onChange={(e) => handleChange(e, researchPub, setResearchPub)}
                    />
                  </div>

                  <div>
                    <label htmlFor="Authors">Authors</label>
                    <input
                      id="Authors"
                      name="Authors"
                      value={researchPub.Authors}
                      onChange={(e) => handleChange(e, researchPub, setResearchPub)}
                    />
                  </div>

                  <div>
                    <label htmlFor="NewsPaper">
                      Newspaper / Periodical / Journal / Publisher
                    </label>
                    <select
                      id="NewsPaper"
                      name="NewsPaper"
                      value={researchPub.NewsPaper}
                      onChange={(e) => handleChange(e, researchPub, setResearchPub)}
                    >
                      <option value=""> Select Publication </option>
                      <option value="NewsPaper">NewsPaper</option>
                      <option value="Periodical">Periodical</option>
                      <option value="Journal">Journal</option>
                    </select>
                  </div>

                  {/* 📅 Date Picker */}
                  <div>
                    <label htmlFor="Date">Publication Date</label>
                    <input
                      type="date"
                      id="Date"
                      name="Date"
                      value={researchPub.Date}
                      onChange={(e) => handleChange(e, researchPub, setResearchPub)}
                    />
                  </div>

                  <div className="photoFile" >
                    <label >
                      Upload Photo<span style={{ color: "red" }}>*</span>
                    </label>

                    {/* Hidden file input */}
                    <input
                      type="file"
                      name="photo"
                      accept="image/jpeg, image/png, image/jpg"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                    />

                    {/* Button to open file picker */}
                    <button type="button" className="upload-button" onClick={handleClick}>
                      <p style={{ fontStyle: "italic", marginBottom: "4px" }}>
                        Choose Recent Photo
                      </p>
                    </button>
                  </div>
                </div>

                <div className="button-row">
                  <button type="submit" className="submit-button">
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
