import './App.css'
import { Routes, Route } from 'react-router-dom'
 
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'
import ProgramDetails from './Components/TrainigProgrammesOrganized/ProgramDetails.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
import ModifyProgramDetails from './Components/TrainigProgrammesOrganized/ModifyProgramDetails.jsx'
import StepperComponent from './Components/StepperComponent.jsx'
import { Component } from 'react'
import TrainingContentResources from './Components/TrainigProgrammesOrganized/TrainingContentResources.jsx'
import ParticipantDemographics from './Components/TrainigProgrammesOrganized/ParticipantDemographics.jsx'
import AdvisoryServices from './Components/TrainigProgrammesOrganized/AdvisoryServices.jsx'
import StepFieldsMap from './Components/TrainigProgrammesOrganized/StepFieldsMap.jsx'




function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
        <Route path='/' element={<MainLayouts />} />
          <Route path="/" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<StepFieldsMap />} />
          <Route path="/modifyTraining" element={<StepFieldsMap/>} />
      
        </Routes>
        </DropDownProvider>
    </>
  )
}

export default App
