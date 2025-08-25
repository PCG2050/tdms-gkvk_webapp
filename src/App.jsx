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


  const [records, setRecords] = useState({
    trainings: [],
    reasearchPublications: [],
    otherActivities: []
  });

  const [editData, setEditData] = useState(null);

  const handleAddOrUpdate = (type, data) => {
    setRecords((prev) => {
      const existingList = prev[type] || []; // fallback to empty array

      if (editData && editData.type === type) {
        // update
        return {
          ...prev,
          [type]: existingList.map((item) =>
            item.id === editData.item.id ? { ...editData.item, ...data } : item
          ),
        };
      } else {
        // add new
        return {
          ...prev,
          [type]: [...existingList, { id: Date.now(), ...data }],
        };
      }
    });
    setEditData(null);
  };


  const handleEdit = (type, id, redirectPath) => {
    const item = records[type].find((r) => r.id === id);
    setEditData({ type, item });
    navigate(redirectPath);
  }

  const handleDelete = (type, id) => {
    setRecords((prev) => ({
      ...prev,
      [type]: prev[type].filter((r) => r.id !== id)
    }))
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
            element={<StepFieldsMap onSubmit={(data) => handleAddOrUpdate('trainings', data)}
              editData={editData?.type === 'trainings' ? editData.item : null} type="training" />}
          />

          <Route
            path='/trainingHistory'
            element={
              <HistoryPage
                data={records.trainings}
                onEdit={(id) => handleEdit('trainings', id, '/createTraining')}
                onDelete={(id) => handleDelete('trainings', id)}
              />
            }
          />

          <Route
            path='/createResearch'
            element={<StepFieldsMap onSubmit={(data) => handleAddOrUpdate('researchPublications', data)}
              editData={editData?.type === 'researchPublications' ? editData.item : null} type="researchPublication" />}
          />

          <Route
            path='/modifyResearch'
            element={
              <HistoryPage
                data={records.researchPublications}
                onEdit={(id) => handleEdit('researchPublications', id, '/createResearch')}
                onDelete={(id) => handleDelete('researchPublications', id)}
              />
            }
          />

          <Route path="/createGeneral" element={<StepFieldsMap type="generalInfo" />} />

          <Route
            path='/createOtherActivity'
            element={<StepFieldsMap onSubmit={(data) => handleAddOrUpdate('otherActivities', data)}
              editData={editData?.type === 'otherActivities' ? editData.item : null} type="otherActivities" />}
          />

          <Route
            path='/modifyOtherActivity'
            element={
              <HistoryPage
                data={records.otherActivities}
                onEdit={(id) => handleEdit('otherActivities', id, '/createOtherActivity')}
                onDelete={(id) => handleDelete('otherActivities', id)}
              />
            }
          />
      

        </Routes>
      </DropDownProvider>
    </>
  )
}

export default App
