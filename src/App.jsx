import './App.css'
import { Routes, Route } from 'react-router-dom'
 
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'
import ProgramDetails from './Components/TrainigProgrammesOrganized/ProgramDetails.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
        <Route path='/' element={<MainLayouts />} />
          <Route path="/" element={<EntriesDropDown />} />
          <Route path="/createTraining" element={<ProgramDetails />} />
      
        </Routes>
        </DropDownProvider>
    </>
  )
}

export default App
