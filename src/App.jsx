
import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Components/HomePage.jsx'
import NewTrainigForm from './Components/NewTrainingForm.jsx'
import StaffTrainingUnit from './Components/StaffTrainingUnit.jsx'
import Fiu from './Components/Fiu.jsx'
import IbtAndVa from './Components/IbtAndVa.jsx'
import Atic from './Components/Atic.jsx'
import Deu from './Components/Deu.jsx'
import Asm from './Components/Asm.jsx'
import Naep from './Components/Naep.jsx'
import EntriesDropDown from './Components/EntriesDropDown.jsx'
import ProgramDetails from './Components/TrainigProgrammesOrganized/ProgramDetails.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
function App() {

  return (
    <>
      <DropDownProvider>
        <Routes>
          <Route path="/" element={<EntriesDropDown type="entries" />} />
          <Route path="/createTraining" element={<ProgramDetails />} />
          
          {/* <Route path="/modify" element={<ModifyPage />} /> */}
          {/* <Route path='/' element={<HomePage />} /> */}
          {/* <Route path='/new-training' element={<NewTrainigForm/>} />
        <Route path='/staff-training' element={<StaffTrainingUnit/>} />
        <Route path='/fiu' element={<Fiu/>} />
        <Route path='/ibtandva' element={<IbtAndVa/>} />
        <Route path='/atic' element={<Atic/>} />
        <Route path='/deu' element={<Deu/>} />
        <Route path='/asm' element={<Asm/>} />
        <Route path='/naep' element={<Naep/>} /> */}

        </Routes>
      </DropDownProvider>
    </>
  )
}

export default App
