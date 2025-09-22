import backgroundimg from "/src/assets/Background2.png";

import styles from "/src/Styles/MainLayouts.module.css";
import styles1 from '/src/Styles/Stepper.module.css'

import { useState, useEffect } from "react";
import Header from '/src/Layouts/Header.jsx'
import { useNavigate, useLocation, createPath } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaBookOpen, FaFileAlt, FaLightbulb, FaLock, FaCogs } from "react-icons/fa";
import { FaUser, FaNewspaper, FaMedal, FaShareAlt, FaPuzzlePiece, FaStar } from "react-icons/fa";
import { icon } from '@fortawesome/fontawesome-svg-core';
import { motion } from "framer-motion";



const AsmMain = () => {
  const animations = {
    leftToRight: {
      hidden: { x: "-100vw", opacity: 0 },
      visible: { x: 0, opacity: 1 },
    },
    rightToLeft: {
      hidden: { x: "100vw", opacity: 0 },
      visible: { x: 0, opacity: 1 },
    },
    topToBottom: {
      hidden: { y: "-100vh", opacity: 0 },
      visible: { y: 0, opacity: 1 },
    },
    bottomToTop: {
      hidden: { y: "100vh", opacity: 0 },
      visible: { y: 0, opacity: 1 },
    },
    zoomIn: {
      hidden: { scale: 0, opacity: 0 },
      visible: { scale: 1, opacity: 1 },
    },
  };

  const navigate = useNavigate();
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState("training");
  useEffect(() => {
    if (location.state?.active) {
      setActiveDropdown(location.state.active);
    } else {
      setActiveDropdown("training");
    }
  }, [location.state]);

  const selectedInstitute = localStorage.getItem("selectedInstitute");

  const navButtons = [
    {
      label: "Visitor Details",
      type: "asm",
      createPath: "/asm",
      animation: "leftToRight",
    },

    {
      label: "Other Activities",

      createPath: "/createAnyActivity",
       historyPath: "/modifyAnyActivity",
      animation: "rightToLeft",
    },


  ];
  return (
    <div
      className={styles.container1}
      style={{
        backgroundImage: `url(${backgroundimg})`,
        backgroundPosition: "bottom",
      }}
    >
      <Header />

      <button onClick={() => navigate("/")} className={styles.landingBack}>
        <FaArrowLeft /> Back
      </button>

      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          {
            selectedInstitute && (
              <motion.h2
              animate="visible"
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={styles1.dropdownLabel}>{selectedInstitute}</motion.h2>
            )
          }
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.btn1}>
          <div className={styles.row2} >
            {navButtons.map((btn, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                animate="visible"
                whileHover={{
                  scale: 1.1,

                }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                variants={animations[btn.animation]}
              >
                <Link
                  to={btn.label.includes("Visitor Details") ? btn.createPath : "/entry"}
                  state={
                    btn.label.includes("Visitor Details")
                      ? null // no state needed for FIU direct page
                      : {
                        type: btn.type,
                        label: btn.label,
                        createPath: btn.createPath,
                        historyPath: btn.historyPath,
                      }
                  }
                  className={styles.navbtn}
                >
                  <div className={styles.iconLabel}>
                    {btn.icon} {btn.label}
                  </div>
                </Link>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AsmMain;
