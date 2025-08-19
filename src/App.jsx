import './App.css'
import { Routes, Route } from 'react-router-dom'
 
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'
import ProgramDetails from './Components/TrainigProgrammesOrganized/ProgramDetails.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
import ModifyProgramDetails from './Components/TrainigProgrammesOrganized/ModifyProgramDetails.jsx'
import GeneralInfo from './Components/GeneralInformation/GeneralInfo.jsx'
import InitialPage from './Components/InitialPage.jsx'
function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
          <Route path='/' element={<InitialPage/>} />
          <Route path='/geninfo' element={<GeneralInfo/>} />
          <Route path='/main' element={<MainLayouts />} />
          <Route path="/fhgfh" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<ProgramDetails />} />
          <Route path="/modifyTraining" element={<ModifyProgramDetails />} />
      
        </Routes>
        </DropDownProvider>
    </>
  )
}

export default App
