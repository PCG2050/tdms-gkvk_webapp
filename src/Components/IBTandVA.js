import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/IBT.css";


export default function IBTandVA() {
  const [selectedOption, setSelectedOption] = useState("A");
  const navigate = useNavigate();
   

  const [trainingForm, setTrainingForm] = useState({
    SLNo: "",
    DetailsofTrainingProgramme: "",
    NoofProgramme: "",
    DateandPlace: "",
    Duration: "",
    NoofParticipants: ""
  });

  const [activitiesForm, setActivitiesForm] = useState({
    AnyotherActivities: ""
  });

  const handleChange = (e, formState, setFormState) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const isFormComplete = (formData) =>
    Object.values(formData).every((value) => value.trim() !== "");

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
    <div className="ibtva-layout">
      <div className="ibtva-menu">
        <button
          className={selectedOption === "A" ? "active" : ""}
          onClick={() => setSelectedOption("A")}
        >
          A. Programmes Organized
        </button>
        <button
          className={selectedOption === "B" ? "active" : ""}
          onClick={() => setSelectedOption("B")}
        >
          B. Any Other Activities
        </button>
      </div>

      <div className="ibtva-content">
        <h2 style={{color: "orange"}}>Institute of Baking Technology and Value Addition (IBT&VA)</h2>

        {selectedOption === "A" && (
          <form onSubmit={(e) => handleSubmit(e, trainingForm)}>
            <h3>(a)Programmes Organized</h3>
            <div>
              <label htmlFor="Sl.No">Sl No</label>
            <input
              name="SLNo"
              placeholder="SL No"
              value={trainingForm.SLNo}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="DetailsofTrainingProgramme">Details of Training Programme</label>
            <input
              name="DetailsofTrainingProgramme"
              placeholder="Details of Training Programme"
              value={trainingForm.DetailsofTrainingProgramme}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="NoofProgramme">No. of Programme</label>
            <input
              name="NoofProgramme"
              placeholder="No of Programme"
              value={trainingForm.NoofProgramme}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="DateandPlace">Date&Place</label>
            <input
              name="date&place"
              placeholder="Date&Place"
              value={trainingForm.DateandPlace}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="Duration">Duration</label>
            <input
              name="Duration"
              placeholder="Duration"
              value={trainingForm.Duration}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="NoofParticipants">No. of Participants</label>
            <input
              name="NoofParticipants"
              placeholder="No. of Participants"
              value={trainingForm.NoofParticipants}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            /> 
            </div><br/>
            <button type="submit">Submit</button>
          </form>
        )}

        {selectedOption === "B" && (
          <form onSubmit={(e) => handleSubmit(e, activitiesForm)}>
             <h3>(B) Any other Activities</h3>
            <div>
              <label htmlFor="AnyotherActivities"></label>
            <textarea
              name="AnyotherActivities"
              placeholder="Any Other Activities"
              // style={{width: "20vh"}}
              value={activitiesForm.AnyotherActivities}
              onChange={(e) =>
                handleChange(e, activitiesForm, setActivitiesForm)
              }
            />
            </div> <br/>
            <button type="submit">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}
