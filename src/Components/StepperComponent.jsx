import React, { useEffect, useRef, useState } from 'react'
import styles from '/src/Styles/Stepper.module.css'

const StepperComponent = ({ stepsConfig = [] }) => {

  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [margins, setMargins] = useState({
    marginLeft: 0,
    marginRight: 0
  });

  const [formData, setFormData] = useState({});

  const stepRef = useRef([]);

  useEffect(() => {
    setMargins({
      marginLeft: stepRef.current[0].offsetWidth / 2,
      marginRight: stepRef.current[stepsConfig.length - 1].offsetWidth / 2,
    });


  }, [stepRef])

  if (!stepsConfig.length) {
    return <></>
  }



  // const handleNext = () => {
  //   setCurrentStep(prevStep => {
  //     if (prevStep === stepsConfig.length) {
  //       setIsComplete(true);
  //       return prevStep;
  //     } else {
  //       return prevStep + 1;
  //     }
  //   })
  // }

  const handleNext = () => {
    setCurrentStep(prevStep => {
      if (prevStep === stepsConfig.length) {
        setIsComplete(true);

        // Save formData to localStorage here
        let savedEntries = JSON.parse(localStorage.getItem("entries")) || [];
        const newEntry = { id: Date.now(), ...formData };
        savedEntries.push(newEntry);
        localStorage.setItem("entries", JSON.stringify(savedEntries));
        alert("Entry saved!!");

        // console.log("Saved to localStorage:", formData);

        return prevStep;
      } else {
        return prevStep + 1;
      }
    });
  };


  const handleBack = () => {
    setCurrentStep(prevStep => {
      if (prevStep === 1) {
        return 1;
      } else {
        return prevStep - 1;
      }
    })
  }

  const ActiveComponent = stepsConfig[currentStep - 1]?.Component;

  const calculateProgressBarWidth = () => {
    return ((currentStep - 1) / (stepsConfig.length - 1)) * 100;
  }

  return (
    <>
      <div className={styles.subMain}>
        <div className={styles.whiteBgContainer}>
          <div className={styles.stepper}>
            {stepsConfig.map((step, index) => {
              return (
                <div key={step.name}
                  ref={(el) => (stepRef.current[index] = el)}
                  className={`${styles.step} ${currentStep > index + 1 || isComplete ? styles.complete : ""
                    } ${currentStep === index + 1 ? styles.active : ""}`}>

                  <div className={styles.stepNumber}>{
                    currentStep > index + 1 || isComplete ? (<span>&#10003;</span>
                    ) : (
                      index + 1
                    )}</div>
                  <div className={styles.stepName}>{step.name}</div>
                </div>
              )
            })
            }

            <div className={styles.progressBar}
              style={{
                width: `calc(100% - ${margins.marginLeft + margins.marginRight}px)`,
                marginLeft: margins.marginLeft,
                marginRight: margins.marginRight,
              }}>
              <div className={styles.progress} style={{ width: `${calculateProgressBarWidth()}%` }}>

              </div>

            </div>
          </div>

          <ActiveComponent
            formData={formData}
            setFormData={setFormData} />

          {!isComplete && (
            <>
              <div className={styles.backContinueBtn}>
                {currentStep > 1 &&
                  <button className={styles.continueButton} onClick={handleBack}>

                    Back
                  </button>
                }
                <button className={styles.continueButton} onClick={handleNext}>
                  {currentStep === stepsConfig.length ? "Submit" : "Next"}
                </button>
              </div>

            </>
          )}
        </div>
      </div>
    </>
  )
}

export default StepperComponent