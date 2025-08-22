import React, { useState } from 'react'
import StepperComponent from './StepperComponent';
import ProgramDetails from '../Components/TrainigProgrammesOrganized/ProgramDetails';
import ParticipantDemographics from '../Components/TrainigProgrammesOrganized/ParticipantDemographics';
import TrainingContentResources from '../Components/TrainigProgrammesOrganized/TrainingContentResources';
import AdvisoryServices from '../Components/TrainigProgrammesOrganized/AdvisoryServices';
// import CreateDefaultData from '../Components/TrainigProgrammesOrganized/createDefaultData';

const TRAINING_STEPS = [
  {
    name: "Program Details",
    Component: ProgramDetails,   
  },
  {
    name: "Participant Demographics",
    Component: ParticipantDemographics,
  },
  {
    name: "Training Content And Resources",
    Component: TrainingContentResources,
  },
  {
    name: "Advisory Services",
    Component: AdvisoryServices,
  },
];

const StepFieldsMap = ({ onSubmit, editData }) => {
console.log({
  ProgramDetails,
  ParticipantDemographics,
  TrainingContentResources,
  AdvisoryServices
});

 

  return (
    <div>
      <StepperComponent stepsConfig={TRAINING_STEPS} onSubmit={onSubmit} editData={editData} />
    </div>
  )
}

export default StepFieldsMap