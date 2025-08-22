import './App.css'
import { Routes, Route } from 'react-router-dom'
 
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'
import ProgramDetails from './Components/TrainigProgrammesOrganized/ProgramDetails.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
import ModifyProgramDetails from './Components/TrainigProgrammesOrganized/ModifyProgramDetails.jsx'
import GeneralInfoThree from './Components/GeneralInformation/GeneralInfoThree.jsx'
import StepperComponent from './Components/TrainigProgrammesOrganized/StepperComponent.jsx'
import { Component } from 'react'
import TrainingContentResources from './Components/TrainigProgrammesOrganized/TrainingContentResources.jsx'
import ParticipantDemographics from './Components/TrainigProgrammesOrganized/ParticipantDemographics.jsx'
import AdvisoryServices from './Components/TrainigProgrammesOrganized/AdvisoryServices.jsx'

const CHECKOUT_STEPS = [
  {
    name: "Program Details",
    Component: () => <ProgramDetails/>
  },
  {
    name: "Participant Demographics",
    Component: () => <ParticipantDemographics/>
  },
  {
    name: "Training Content And Resources",
    Component: () => <TrainingContentResources/>
  },
  {
    name: "Advisory Services",
    Component: () => <AdvisoryServices/>
  },
]

function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
         
          <Route path='/' element={<MainLayouts />} />
          <Route path="/fhgfh" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<ProgramDetails />} />
          <Route path='/' element={<MainLayouts />} />
          <Route path="/" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<StepperComponent stepsConfig = {CHECKOUT_STEPS}/>} />
          <Route path="/modifyTraining" element={<ModifyProgramDetails />} />
          {/* <Route path="/createGeneral" element={<GeneralInfoOne/>}/> */}
          {/* <Route path="/createGeneral" element={<GeneralInfoTwo/>}/> */}
          <Route path="/createGeneral" element={<GeneralInfoThree/>}/>
          {/* <Route path="/createGeneral" element={<GeneralInfoFour/>}/> */}
          {/* <Route path="/createGeneral" element={<GeneralInfoFive/>}/> */}
      
        </Routes>
        </DropDownProvider>
    </>
  )
}

export default App
