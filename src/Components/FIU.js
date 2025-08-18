import React, { useState } from "react";
import "../Components/FIU.css";

export default function FIU() {
  const [number, setNumber] = useState("");
  const [fiuForm, setFiuForm] = useState({
    SLNo: "",
    TypeofActivity: "",
    Number: "",
  });

  const depart = [
    { value: "Press Releases", label: "Press releases" },
    { value: "Press Visits and Media coverages", label: "Press Visits and Media coverages" },
    { value: "Press Conference", label: "Press Conference" },
    { value: "Popular / Success Stories", label: "Popular / Success Stories" },
    { value: "TV / Radio Co-ordinated Programmes", label: "TV / Radio Co-ordinated Programmes" },
    { value: "Special Article/Feature", label: "Special Article/Feature" },
    { value: "Exhibition", label: "Exhibition" },
    { value: "Participation in the co-ordination Commitee Meeting", label: "Participation in the Co-ordination Commitee Meeting" },
    { value: "Any Other", label: "Any Other" }
  ];

  const handleChange = (e) => {
    setFiuForm({
      ...fiuForm,
      [e.target.name]: e.target.value,
    });
  };

  const decrease = () => {
    if (number > 0) setNumber((prev) => prev - 1);
  };

  const increase = () => {
    setNumber((prev) => (prev ? prev + 1 : 1));
  };

  return (
    <div className="fiu-page">
      <div className="fiu-container">
        <h3>Farm Information Unit (FIU)</h3>

        <div>
          <label htmlFor="SLNo">Sl No</label>
          <input
            name="SLNo"
            placeholder="SL No"
            value={fiuForm.SLNo}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="TypeofActivity">Type of Activity/Programme</label>
          <select
            name="TypeofActivity"
            value={fiuForm.TypeofActivity}
            onChange={handleChange}
          >
            <option value=""> Select Activity </option>
            {depart.map((item, index) => (
              <option key={index} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="number-input">
          <input
            type="number"
            value={number}
            placeholder="Type Number"
            onChange={(e) => setNumber(Number(e.target.value))}
          />
          <div className="buttons">
            <button type="button" onClick={decrease}>-</button>
            <button type="button" onClick={increase}>+</button>
          </div>
        </div>

        <button type="button">Submit</button>
      </div>
    </div>
  );
}
