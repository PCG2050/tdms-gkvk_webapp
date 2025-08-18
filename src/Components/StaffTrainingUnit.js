import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/StaffTrainingUnit.css";

export default function StaffTrainingUnit() {
  const [selectedOption, setSelectedOption] = useState("A"); 
  const navigate = useNavigate();

  const [trainingForm, setTrainingForm] = useState({
    SLNo: "",
    NameoftheSponsoredOrganization: "",
    TitleoftheTraining: "",
    Date: "",
    Duration: "",
    NoofTrainings: "",
    NoofParticipants: ""
  });

  const [sponsTrainingForm, setSponsTrainingForm] = useState({
    SLNo: "",
    NameoftheSponsoredOrganization: "",
    TitleoftheTraining: "",
    Date: "",
    Duration: "",
    NoofTrainings: "",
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

  const isFormComplete = (formData) => {
    return Object.values(formData).every((value) => value.trim() !== "");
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
    <div className="staff-training-layout">
      {/* Left Side: Menu Buttons */}
      <div className="staff-training-menu">
        <button
          className={selectedOption === "A" ? "active" : ""}
          onClick={() => setSelectedOption("A")}
        >
          A. Training Programmes Organized
        </button>
        <button
          className={selectedOption === "B" ? "active" : ""}
          onClick={() => setSelectedOption("B")}
        >
          B. Sponsored Training Programmes Organized
        </button>
        <button
          className={selectedOption === "C" ? "active" : ""}
          onClick={() => setSelectedOption("C")}
        >
          C. Any other Activities
        </button>
        <button
          className={selectedOption === "2" ? "active" : ""}
          onClick={() => setSelectedOption("2")}
        >
          2. SAMET DAESI Programme
        </button>
        <button
          className={selectedOption === "2(a)" ? "active" : ""}
          onClick={() => setSelectedOption("2(a)")}
        >
          2(a). Any other activities
        </button>
      </div>

      {/* Right Side: Form */}
      <div className="staff-training-form">
        <h2>Staff Training Unit (STU)</h2>


        {selectedOption === "A" && (
          <form onSubmit={(e) => handleSubmit(e, trainingForm)}>
            <h3>(a)Training Programmes Organized</h3>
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
              <label htmlFor="NameofthesponsoredOrganization">NameoftheSponsoredOrganization</label>
            <input
              name="NameoftheSponsoredOrganization"
              placeholder="Name of the Sponsored Organization"
              value={trainingForm.NameoftheSponsoredOrganization}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="TitleoftheTraining">Title of the Training</label>
            <input
              name="TitleoftheTraining"
              placeholder="Title of the Training"
              value={trainingForm.TitleoftheTraining}
              onChange={(e) =>
                handleChange(e, trainingForm, setTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="Date">Date</label>
            <input
              type="date"
              name="Date"
              value={trainingForm.Date}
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
              <label htmlFor="NoofTrainings">No. of Training</label>
            <input
              name="NoofTrainings"
              placeholder="No. of Trainings"
              value={trainingForm.NoofTrainings}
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
          <form onSubmit={(e) => handleSubmit(e, sponsTrainingForm)}>
            <h3>(B) Sponsored Training Programmes Organized</h3>
          <div>  
          <label htmlFor="SLNo">Sl.No</label>
            <input
              name="SLNo"
              placeholder="SL No"
              value={sponsTrainingForm.SLNo}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
            <label htmlFor="NameoftheSponsoredOrganization">Name of the Sponsored Organization</label>
            <input
              name="NameoftheSponsoredOrganization"
              placeholder="Name of the Sponsored Organization"
              value={sponsTrainingForm.NameoftheSponsoredOrganization}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
            <label htmlFor="TitleoftheTraining">Title of the Training</label>
            <input
              name="TitleoftheTraining"
              placeholder="Title of the Training"
              value={sponsTrainingForm.TitleoftheTraining}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
            <label htmlFor="date">Date</label>
            <input
              type="date"
              name="Date"
              value={sponsTrainingForm.Date}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="duration">Duration</label>
            <input
              name="Duration"
              placeholder="Duration"
              value={sponsTrainingForm.Duration}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="NoofTrainings">No. of Trainings</label>
            <input
              name="NoofTrainings"
              placeholder="No. of Trainings"
              value={sponsTrainingForm.NoofTrainings}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>
              <label htmlFor="No. of Participants">No. of Participants</label>
            <input
              name="NoofParticipants"
              placeholder="No. of Participants"
              value={sponsTrainingForm.NoofParticipants}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            /> 
            </div> <br/>
            <button type="submit">Submit</button>
          </form>
        )}

        {selectedOption === "C" && (
          <form onSubmit={(e) => handleSubmit(e, activitiesForm)}>
            <h3>(C) Any other Activities</h3>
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

        {selectedOption === "2" && (
          <form onSubmit={(e) => handleSubmit(e, sponsTrainingForm)}>
            <h3>2 State Agricultural Extension Management and Extension Training Institute (SAMETI) DAESI Programme </h3>
          <div>  
          <label htmlFor="SLNo">Sl.No</label>
            <input
              name="SLNo"
              placeholder="SL No"
              value={sponsTrainingForm.SLNo}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>  
          <label htmlFor="Place">Place</label>
            <input
              name="Place"
              placeholder="Place"
              value={sponsTrainingForm.Place}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>  
          <label htmlFor="NameoftheNodalTrainingInstitute">Name of the Nodal Training Institute(NTI)</label>
            <input
              name="NameoftheNodalTrainingInstitute"
              placeholder="Name of the Nodal Training Institute"
              value={sponsTrainingForm.NameoftheNodalTrainingInstitute}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>  
          <label htmlFor="No. of Batch">No. of Batch</label>
            <input
              name="No. of Batch"
              placeholder="No. of Batch"
              value={sponsTrainingForm.NoofBatch}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            <div>  
          <label htmlFor="No. of Input Dealers">No. of Input Dealers</label>
            <input
              name="No.ofInputDealers"
              placeholder="No. of Input Dealers"
              value={sponsTrainingForm.NoofInputDealers}
              onChange={(e) =>
                handleChange(e, sponsTrainingForm, setSponsTrainingForm)
              }
            />
            </div>
            </form>
        )}

        {selectedOption === "2(a)" && (
          <form onSubmit={(e) => handleSubmit(e, activitiesForm)}>
            <h3>2(a)Any other Activities</h3>
            <div>
              <label htmlFor="AnyotherActivities"></label>
            <textarea
              name="AnyotherActivities"
              placeholder="Any Other Activities"
              style={{width: "800px"}}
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
