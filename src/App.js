import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../src/Components/HomePage";
import NewTrainingForm from "../src/Components/NewTrainningForm";
import StaffTrainingUnit from "../src/Components/StaffTrainingUnit";
import FIU from "../src/Components/FIU";
import IBTandVA from "../src/Components/IBTandVA";
import ATIC from "../src/Components/ATIC";
import DEU from "../src/Components/DEU";
import ASM from "../src/Components/ASM";
import NAEP from "../src/Components/NAEP";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new-training" element={<NewTrainingForm />} />
        <Route path="/staff-training" element={<StaffTrainingUnit />} />
        <Route path="/fiu" element={<FIU/>} />
        <Route path="/ibtandva" element={<IBTandVA/>} />
        <Route path="/atic" element={<ATIC/>} />
        <Route path="/deu" element={<DEU/>} />
        <Route path="/asm" element={<ASM/>} />
        <Route path="/naep" element={<NAEP/>} />
      </Routes>
    </Router>
  );
}
