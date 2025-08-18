import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/IBT.css"

export default function DEU() {
    const [selectedOption, setSelectedOption] = useState("A");
    const navigate = useNavigate();


    const [trainingForm, setTrainingForm] = useState({
        SLNo: "",
        Course: "",
        NoofCandidatesAdmitted: "",
        NoofCandidatesAttendedExam: "",
        NoofCandidatesPassedout: "",
    });

    const [saleForm, setSaleForm] = useState({
        SLNO: "",
        DetailsofInputplantingmaterial: "",
        NokgUnit: "",
        AmountRs: "",
    })

    const [certificationForm, setCertificationForm] = useState({
        SLNO: "",
        Course: "",
        NoofCandidatesAdmitted: "",
        NoofCandidatesAttendedExam: "",
        NoofCandidatesPassedout: "",
    })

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
                    A. Diploma Course
                </button>
                <button
                    className={selectedOption === "B" ? "active" : ""}
                    onClick={() => setSelectedOption("B")}
                >
                    B. Certificate Course
                </button>
                <button
                    className={selectedOption === "C" ? "active" : ""}
                    onClick={() => setSelectedOption("C")}
                >
                    C. Any other Activities
                </button>
            </div>

            <div className="ibtva-content">
                <h2>Distance Education Unit (DEU)</h2>

                {selectedOption === "A" && (
                    <form onSubmit={(e) => handleSubmit(e, trainingForm)}>
                        <h3>(a) Diploma Course</h3>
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
                            <label htmlFor="Course">Course</label>
                            <input
                                name="Course"
                                placeholder="Course"
                                value={trainingForm.Course}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofCandidatesAdmmitted">No of Candidates Admitted</label>
                            <input
                                name="NoofCandidatesAdmmitted"
                                placeholder="No of Candidates Admmitted"
                                value={trainingForm.NoofCandidatesAdmitted}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofCandidatesPassedOut">No of Candidates Passed Out</label>
                            <input
                                name="NoofCandidatespassedout"
                                placeholder="No of Candidates PassedOut"
                                value={trainingForm.NoofCandidatesPassedout}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div><br />
                        <button type="submit">Submit</button>
                    </form>
                )}

                {selectedOption === "B" && (
                    <form onSubmit={(e) => handleSubmit(e, saleForm)}>
                        <h3>(b) Certificate Course</h3>
                        <div>
                            <label htmlFor="Sl.No">Sl No</label>
                            <input
                                name="SLNo"
                                placeholder="SL No"
                                value={certificationForm.SLNO}
                                onChange={(e) =>
                                    handleChange(e, certificationForm, setCertificationForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="Course">Course</label>
                            <input
                                name="Course"
                                placeholder="Course"
                                value={certificationForm.Course}
                                onChange={(e) =>
                                    handleChange(e, certificationForm, setCertificationForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofCandidatesAdmmitted">No of Candidates Admitted</label>
                            <input
                                name="NoofCandidatesAdmmitted"
                                placeholder="NoofCandidatesAdmmitted"
                                value={certificationForm.NoofCandidatesAdmitted}
                                onChange={(e) =>
                                    handleChange(e, certificationForm, setCertificationForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofCandidatesAdmittedExam">No of Candidates Admitted Exam</label>
                            <input
                                name="NoofCandidatesAdmittedExam"
                                placeholder="No of Candidates Admitted Exam"
                                value={certificationForm.NoofCandidatesAdmitted}
                                onChange={(e) =>
                                    handleChange(e, certificationForm, setCertificationForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofCandidatesPassedOut">No of Candidates Passed Out</label>
                            <input
                                name="NoofCandidatesPassedOut"
                                placeholder="No of Candidates Passed Out"
                                value={certificationForm.NoofCandidatesPassedout}
                                onChange={(e) =>
                                    handleChange(e, certificationForm, setCertificationForm)
                                }
                            />
                        </div>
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
                        </div> <br />
                        <button type="submit">Submit</button>
                    </form>
                )}
            </div>
        </div>
    );
}
