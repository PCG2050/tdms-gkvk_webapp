import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/ATIC.css";


export default function ASM() {
    const [selectedOption, setSelectedOption] = useState("A");
    const navigate = useNavigate();


    const [trainingForm, setTrainingForm] = useState({
        SLNo: "",
        NameoftheinstituteOrganization: "",
        Date: "",
        NoofCandidatesVisited: "",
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
            

            <div className="ibtva-content">
                <h2>Agricultural Sciences Museum (ASM)</h2>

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
                            <label htmlFor="NameoftheInstituteOrganization">Name of the Institute/Organization</label>
                            <input
                                name="NameoftheInstituteOrganization"
                                placeholder="Name of the Institute/Organization"
                                value={trainingForm.NameoftheinstituteOrganization}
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
                            <label htmlFor="NoofCandidatesVisited">No of Candidates Visited</label>
                            <input
                                name="NoofCandidatesVisited"
                                placeholder="No of Candidates Visited"
                                value={trainingForm.NoofCandidatesVisited}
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
