import React, { useState } from 'react'
import ProgramContext from './ProgramContext'

const ModifyProgramDetails = () => {
  // const [selectedId, setSelectedId] = useState(null);
  // const savedEntries = JSON.parse(localStorage.getItem("entries")) || [];
  return (
    <div>
      <h2>Modify Entry</h2>
     <ProgramContext mode="modify"/>
    </div>
  )
}

export default ModifyProgramDetails