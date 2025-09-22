import React, { useEffect, useRef, useState } from 'react'
import styles from '/src/Styles/Stepper.module.css'
import styles1 from "/src/Styles/MainLayouts.module.css";
import { useNavigate } from 'react-router-dom';
import Header from '../Layouts/Header'
import { FaArrowLeft, FaArrowUp, FaArrowDown } from "react-icons/fa";

const StepperComponent = ({ stepsConfig = [], onSubmit, editData, redirectPath, label }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [shouldSubmit, setShouldSubmit] = useState(false);
  const [margins, setMargins] = useState({ marginLeft: 0, marginRight: 0 });
  const [formData, setFormData] = useState(editData || {});
  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const navigate = useNavigate();
  const stepRef = useRef([]);
  const whiteBoxRef = useRef(null);

  useEffect(() => {
    if (stepRef.current[0] && stepRef.current[stepsConfig.length - 1]) {
      setMargins({
        marginLeft: stepRef.current[0].offsetWidth / 2,
        marginRight: stepRef.current[stepsConfig.length - 1].offsetWidth / 2,
      });
    }
  }, [stepsConfig]);

  useEffect(() => {
    if (!editData) {
      setFormData({});
      setCurrentStep(1);
      setIsComplete(false);
      setHasSubmitted(false);
    } else {
      setFormData(editData);
      setCurrentStep(1);
      setIsComplete(false);
    }
  }, [editData]);

  useEffect(() => {
    if (shouldSubmit && onSubmit) {
      onSubmit(formData);
      alert("Form Successfully Submitted");
      setShouldSubmit(false);
    }
  }, [shouldSubmit, onSubmit, formData]);

  useEffect(() => {
    const checkScroll = () => {
      if (whiteBoxRef.current) {
        const { scrollHeight, clientHeight, scrollTop } = whiteBoxRef.current;
        setShowScrollButtons(scrollHeight > clientHeight);
        setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 10);
      }
    };

    checkScroll();
    if (whiteBoxRef.current) {
      whiteBoxRef.current.addEventListener("scroll", checkScroll);
    }
    window.addEventListener("resize", checkScroll);

    return () => {
      if (whiteBoxRef.current) {
        whiteBoxRef.current.removeEventListener("scroll", checkScroll);
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, [currentStep, formData]);

  if (!stepsConfig.length) return <></>;

  const handleNext = () => {
    setCurrentStep(prevStep => {
      if (prevStep === stepsConfig.length) {
        if (!hasSubmitted) {
          setShouldSubmit(true);
          setIsComplete(true);
          setHasSubmitted(true);

          setTimeout(() => {
            setFormData({});
            setIsComplete(false);
            setCurrentStep(1);
            setHasSubmitted(false);
            navigate("/mainLayout", { state: { active: redirectPath } });
          }, 0);
        }
        return prevStep;
      } else {
        return prevStep + 1;
      }
    });
  };

  const handleBack = () => {
    setCurrentStep(prevStep => (prevStep === 1 ? 1 : prevStep - 1));
  };

  const ActiveComponent = stepsConfig[currentStep - 1]?.Component;

  const calculateProgressBarWidth = () => {
    return ((currentStep - 1) / (stepsConfig.length - 1)) * 100;
  };

  const handleScrollToggle = () => {
    if (whiteBoxRef.current) {
      if (isAtBottom) {
        whiteBoxRef.current.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        whiteBoxRef.current.scrollTo({
          top: whiteBoxRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <>
      <div className={styles.mainStepper}>
        <Header />
        <button onClick={() => navigate("/mainLayout")} className={styles1.landingBack}>
          <FaArrowLeft /> Back
        </button>

        <div className={styles.stepperLabel}>
          <div className={styles.stepperLabel1}>
            {label && <h2 className={styles.dropdownLabel}>{label}</h2>}
          </div>
        </div>

        <div className={styles.subMain}>
          <div className={styles.fixedStepper}>
            <div className={styles.stepper}>
              {stepsConfig.map((step, index) => {
                let stepName = step.name;
                if (
                  step.name === "Program Details" &&
                  (formData?.category === "Projects" || formData?.category === "Testing Trial")
                ) {
                  stepName = "Project";
                }

                return (
                  <div
                    key={step.name}
                    ref={(el) => (stepRef.current[index] = el)}
                    className={`${styles.step} 
                      ${currentStep > index + 1 || isComplete ? styles.complete : ""} 
                      ${currentStep === index + 1 ? styles.active : ""}`}
                  >
                    <div className={styles.stepNumber}>
                      {currentStep > index + 1 || isComplete ? (
                        <span>&#10003;</span>
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className={styles.stepName}>{stepName}</div>
                  </div>
                );
              })}

              {stepsConfig.length > 1 && (
                <div
                  className={styles.progressBar}
                  style={{
                    width: `calc(100% - ${margins.marginLeft + margins.marginRight}px)`,
                    marginLeft: margins.marginLeft,
                    marginRight: margins.marginRight,
                  }}
                >
                  <div
                    className={styles.progress}
                    style={{ width: `${calculateProgressBarWidth()}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className={styles.whiteBgContainer} ref={whiteBoxRef}>
            <ActiveComponent formData={formData} setFormData={setFormData} />

            {!isComplete && (
              <div className={styles.backContinueBtn}>
                {currentStep > 1 && (
                  <button type="button" className={styles.backButton} onClick={handleBack}>
                    Back
                  </button>
                )}
                <button type="button" className={styles.continueButton} onClick={handleNext}>
                  {currentStep === stepsConfig.length ? "Submit" : "Save & Next"}
                </button>
              </div>
            )}
          </div>

          {showScrollButtons && (
            <div className={styles.scrollButtons}>
              <button onClick={handleScrollToggle} className={styles.scrollToggleBtn}>
                {isAtBottom ? <FaArrowUp /> : <FaArrowDown />}
                <span key={isAtBottom} className={styles.scrollText}>
                  {isAtBottom ? "Page Up" : "Page Down"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StepperComponent;
