import React, { useState } from "react";
import StepperComponent from "./StepperComponent";
import ProgramDetails from "../Components/TrainigProgrammesOrganized/ProgramDetails";
import ParticipantDemographics from "../Components/TrainigProgrammesOrganized/ParticipantDemographics";
import TrainingContentResources from "../Components/TrainigProgrammesOrganized/TrainingContentResources";
import AdvisoryServices from "../Components/TrainigProgrammesOrganized/AdvisoryServices";
import GeneralInfoOne from "../Components/GeneralInformation/GeneralInfoOne";
import GeneralInfoTwo from "../Components/GeneralInformation/GeneralInfoTwo";
import GeneralInfoThree from "../Components/GeneralInformation/GeneralInfoThree";
import GeneralInfoFour from "../Components/GeneralInformation/GeneralInfoFour";
import GeneralInfoFive from "../Components/GeneralInformation/GeneralInfoFive";
import { Component } from "react";
import Publications from "../Components/ResearchPublications/Publications";
import ExtensionLiterature from "../Components/ResearchPublications/ExtensionLiterature";
import AnyOtherActivity from "../Components/OtherActivities/AnyOtherActivity";
import Report from "../Components/TrainigProgrammesOrganized/Report";
import Recommendation from "../Components/TrainigProgrammesOrganized/Recommendation";
import { useLocation } from "react-router-dom";
import Publisher from "../Components/ResearchPublications/Publisher"
import Result from "../Components/TrainigProgrammesOrganized/Result";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";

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
    name: "Program Content And Resources",
    Component: TrainingContentResources,
  },
  {
    name: "Advisory Services",
    Component: AdvisoryServices,
  },
  {
    name: "Reports",
    Component: Report,
  },

  {
    name: "Recommendation",
    Component: Recommendation,
  }
];

const GENERAL_INFO = [
  {
    name: "Information Dissemination & Communication ",
    Component: GeneralInfoOne,
  },
  {
    name: "Training, Education, & Capacity Building ",
    Component: GeneralInfoTwo,
  },
  {
    name: "Outreach & Field Activities ",
    Component: GeneralInfoThree,
  },
  {
    name: "Event Management & Planning ",
    Component: GeneralInfoFour,
  },
  {
    name: "Feedback and Recommendations ",
    Component: GeneralInfoFive,
  },
];

const RESEARCH_PUBLICATION = [
  {
    name: "Publications",
    Component: Publications,
  },
  {
    name: "Publisher Details",
    Component: Publisher,
  },
  {
    name: "Extension Literature",
    Component: ExtensionLiterature,

  }

];

const OTHER_ACTIVITY = [
  {
    name: "Other Activity",
    Component: AnyOtherActivity
  }
]

const StepFieldsMap = ({ type, onSubmit, editData, redirectPath }) => {

  const location = useLocation();
  console.log("Location state:", location.state);
  const { label } = location.state || { label: "" };
  // const { institute } = useContext(LoginUserContext);

  // const selectedInstitute = localStorage.getItem("selectedInstitute");

  // const dynamicTrainingSteps = TRAINING_STEPS
  //   .map(step =>
  //     step.name === "Reports" && institute?.includes("Krishi Vigyan Kendra (KVK)")
  //       ? { ...step, name: "Result" }
  //       : step
  //   )


  if (type == "training") {
    return (
      <StepperComponent
        stepsConfig={TRAINING_STEPS}
        onSubmit={onSubmit}
        editData={editData}
        redirectPath={redirectPath}
        label={label}
      />
    );
  }

  if (type == "generalInfo") {
    return (
      <StepperComponent
        stepsConfig={GENERAL_INFO}
        onSubmit={onSubmit}
        editData={editData}
        redirectPath={redirectPath}
        label={label}
      />
    );
  }



  if (type == "researchPublication") {
    return (
      <StepperComponent
        stepsConfig={RESEARCH_PUBLICATION}
        onSubmit={onSubmit}
        editData={editData}
        redirectPath={redirectPath}
        label={label}
      />
    );

  }

  if (type == "otherActivities") {
    return (
      <StepperComponent
        stepsConfig={OTHER_ACTIVITY}
        onSubmit={onSubmit}
        editData={editData}
        redirectPath={redirectPath}
        label={label}
      />
    );

  }



  return null;
};

export default StepFieldsMap;
