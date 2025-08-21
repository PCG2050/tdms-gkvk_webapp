import './App.css'
import { Routes, Route } from 'react-router-dom'
 
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'

import { DropDownProvider } from './Components/DropDownContext.jsx'
import ModifyProgramDetails from './Components/TrainigProgrammesOrganized/ModifyProgramDetails.jsx'
import GeneralInfo from './Components/GeneralInformation/GeneralInfo.jsx'

import StepFieldsMap from '/src/Layouts/StepFieldsMap.jsx'




function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
         
          <Route path='/' element={<MainLayouts />} />
          <Route path="/fhgfh" element={<EntriesDropDown />} />
         
        <Route path='/' element={<MainLayouts />} />
          <Route path="/" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<StepFieldsMap />} />
          
          <Route path="/modifyTraining" element={<ModifyProgramDetails />} />
          <Route path="/createGeneral" element={<GeneralInfo/>}/>
      
        </Routes>
        </DropDownProvider>
    </>
  )
}

export default App
