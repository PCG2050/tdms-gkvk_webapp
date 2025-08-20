import React, { useState } from 'react'
import ProgramContext from './ProgramContext'
import StepperComponent from '../StepperComponent'

const ModifyProgramDetails = () => {
  
  return (
    <div>
      <h2>Modify Entry</h2>
     <StepperComponent mode="modify"/>
    </div>
  )
}

export default ModifyProgramDetails