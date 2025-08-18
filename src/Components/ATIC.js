import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/ATIC.css"

export default function ATIC() {
    const [selectedOption, setSelectedOption] = useState("A");
    const navigate = useNavigate();


    const [trainingForm, setTrainingForm] = useState({
        SLNo: "",
        TypeofServices: "",
        Nos: "",
        NoofBeneficiaries: "",
    });

    const [saleForm, setSaleForm] = useState({
        SLNO: "",
        DetailsofInputplantingmaterial: "",
        NokgUnit: "",
        AmountRs: "",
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
                    A. Advisory Services
                </button>
                <button
                    className={selectedOption === "B" ? "active" : ""}
                    onClick={() => setSelectedOption("B")}
                >
                    B. Sale of Inputs/Plant Materials
                </button>
                <button
                    className={selectedOption === "C" ? "active" : ""}
                    onClick={() => setSelectedOption("C")}
                >
                    C. Any other Activities
                </button>
            </div>

            <div className="ibtva-content">
                <h2>Agricultural Technology Information Centre (ATIC)</h2>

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
                            <label htmlFor="Types of Service">Types of Service</label>
                            <input
                                name="TypesofServices"
                                placeholder="Types of Service"
                                value={trainingForm.TypeofServices}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="Nos">Nos</label>
                            <input
                                name="Nos"
                                placeholder="Nos"
                                value={trainingForm.Nos}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="NoofBeneficiaries">NoofBeneficiaries</label>
                            <input
                                name="NoofBeneficiaries"
                                placeholder="No of Beneficiaries"
                                value={trainingForm.NoofBeneficiaries}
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
                        <h3>(B) Sale of Inputs/Plant Materials</h3>
                        <div>
                            <label htmlFor="Sl.No">Sl. No</label>
                            <input
                                name="slno"
                                placeholder="Sl. No"
                                value={trainingForm.SLNo}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="Detailsofinput/plantingmaterial">Details of input/ Planting Material </label>
                            <input
                                name="Detailsofinput/plantingmaterial"
                                placeholder="Detailsofinput/plantingmaterial"
                                value={trainingForm.DetailsofInputplantingmaterial}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="No./Kg/Unit">No./Kg/Unit </label>
                            <input
                                name="Nokgunit"
                                placeholder="No./kg/Unit"
                                value={trainingForm.NokgUnit}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
                                }
                            />
                        </div>
                        <div>
                            <label htmlFor="Amount(Rs)">Amount(Rs) </label>
                            <input
                                name="AmountRs"
                                placeholder="Amount(Rs)"
                                value={trainingForm.AmountRs}
                                onChange={(e) =>
                                    handleChange(e, trainingForm, setTrainingForm)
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
