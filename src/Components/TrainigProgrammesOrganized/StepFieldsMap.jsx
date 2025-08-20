import React from 'react'
import StepperComponent from '../StepperComponent';
import ProgramDetails from './ProgramDetails';
import ParticipantDemographics from './ParticipantDemographics';
import TrainingContentResources from './TrainingContentResources';
import AdvisoryServices from './AdvisoryServices';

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
];

const StepFieldsMap = () => {
  return (
    <div>
      <StepperComponent stepsConfig={CHECKOUT_STEPS}/>
    </div>
  )
}

export default StepFieldsMap