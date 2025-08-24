import './App.css'
import { Routes, Route } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import MainLayouts from './Layouts/MainLayouts.jsx'

import EntriesDropDown from './Components/EntriesDropDown.jsx'

import GeneralInfoThree from './Components/GeneralInformation/GeneralInfoThree.jsx'
import { DropDownProvider } from './Components/DropDownContext.jsx'
import HistoryPage from './Components/TrainigProgrammesOrganized/HistoryPage.jsx'

import StepFieldsMap from '/src/Layouts/StepFieldsMap.jsx'




function App() {
  const navigate = useNavigate()

  // State for trainings and edit
  const [trainings, setTrainings] = useState([])
  const [editData, setEditData] = useState(null)

  // Add or update training
  const handleAddOrUpdateTraining = (data) => {
    console.log("Adding training:", data);
    if (editData) {
      // update existing
      setTrainings(prev =>
        prev.map(item =>
          item.id === editData.id ? { ...editData, ...data } : item
        )
      )
      setEditData(null)
    } else {
      // add new
      setTrainings(prev => [
        ...prev,
        { id: Date.now(), ...data },
      ])
    }
    // navigate('/trainingHistory')
  }


  const handleEdit = (id) => {
    const training = trainings.find(t => t.id === id)
    setEditData(training)
    navigate('/createTraining')
  }

  const handleDelete = (id) => {
    setTrainings(prev => prev.filter(t => t.id !== id))
  }

  return (
    <>
      <DropDownProvider>
        <Routes>

          <Route path='/' element={<MainLayouts />} />
          <Route path="/fhgfh" element={<EntriesDropDown />} />

          <Route path='/' element={<MainLayouts />} />
          <Route path="/" element={<EntriesDropDown />} />
          <Route
            path='/createTraining'
            element={<StepFieldsMap onSubmit={handleAddOrUpdateTraining} editData={editData} type = "training"/>}
          />

          <Route
            path='/trainingHistory'
            element={
              <HistoryPage
                trainings={trainings}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            }
          />

           <Route
            path='/createResearch'
            element={<StepFieldsMap onSubmit={handleAddOrUpdateTraining} editData={editData} type = "researchPublication"/>}
          />

          <Route
            path='/modifyReasearch'
            element={
              <HistoryPage
                trainings={trainings}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            }
          />

          <Route path="/createGeneral" element={<StepFieldsMap  type="generalInfo"/>} />
          {/* <Route path="/createGeneraltwo" element={<GeneralInfoTwo/>}/>
          <Route path="/createGeneralthree" element={<GeneralInfoThree/>}/>
          <Route path="/createGeneralfour" element={<GeneralInfoFour/>}/> 
           <Route path="/createGeneralfive" element={<GeneralInfoFive/>}/> */}

        </Routes>
      </DropDownProvider>
    </>
  )
}

export default App
