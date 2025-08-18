import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/NAEP.css"

export default function NAEP() {
    const [selectedOption, setSelectedOption] = useState("");
    const navigate = useNavigate();


    const [trainingForm, setTrainingForm] = useState({
        SLNo: "",
        Particulars: "",
        Date: "",
        Place: "",
        NoofProgramme: "",
        NoofParticipants: "",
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
        <div className="">
            <div className="ibtva-content">
                <h2>National Agriculture Extension Project (NAEP)</h2>

                {selectedOption === "A" && (
                    <form onSubmit={(e) => handleSubmit(e, trainingForm)}>
                        <h3></h3>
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
                            <label htmlFor="particulars">Particulars</label>
                            <input
                                name="particulars"
                                placeholder="particulars"
                                value={trainingForm.Particulars}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="Date">Date</label>
                            <input
                                name="Date"
                                placeholder="Date"
                                value={trainingForm.Date}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />    
                        </div>
                        <div>
                            <label htmlFor="Place">Place</label>
                            <input
                                name="Place"
                                placeholder="Place"
                                value={trainingForm.Place}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />    
                        </div>
                        <div>
                            <label htmlFor="Noofprogramme">No of Programme</label>
                            <input
                                name="NoofProgramme"
                                placeholder="NoofProgramme"
                                value={trainingForm.NoofProgramme}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofParticipants">No of Participants</label>
                            <input
                                name="NoOfParticipants"
                                placeholder="No Of Participants"
                                value={trainingForm.NoofParticipants}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />    
                        </div>
                        <button type="submit">Submit</button>
                    </form>
                )}

               
            </div>
        </div>
    );
}
