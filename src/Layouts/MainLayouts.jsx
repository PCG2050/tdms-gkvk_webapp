import backgroundimg from "/src/assets/Background2.png";

import styles from "/src/Styles/MainLayouts.module.css";
import styles1 from "/src/Styles/Stepper.module.css";

import { useState, useEffect } from "react";
import Header from "/src/Layouts/Header.jsx";
import EntriesDropDown from "../Components/EntriesDropDown";
import { useNavigate, useLocation, createPath } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBookOpen,
  FaFileAlt,
  FaLightbulb,
  FaLock,
  FaCogs,
} from "react-icons/fa";
import {
  FaUser,
  FaNewspaper,
  FaMedal,
  FaShareAlt,
  FaPuzzlePiece,
  FaStar,
} from "react-icons/fa";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { motion } from "framer-motion";
import projectIcon from "/src/assets/user1.gif";
import publicationIcon from "/src/assets/newspaper1.gif";
import nominateIcon from "/src/assets/medal1.gif";
import shareIcon from "/src/assets/social-media2.gif";
import serviceIcon from "/src/assets/box1.gif";
import otherActivityIcon from "/src/assets/puzzle1.gif";
import successIcon from "/src/assets/perseverance1.gif";

import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import { useContext } from "react";

const MainLayouts = () => {
  const { unitName  } = useContext(LoginUserContext);
  const institute = unitName  || localStorage.getItem("unitName ");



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

  // const selectedInstitute = localStorage.getItem("selectedInstitute");

  const navButtons = [
    {
      label: "Programs Organized / Participated",
      type: "training",
      createPath: "/createTraining",
      historyPath: "/trainingHistory",
      icon: <img src={projectIcon} className={`${styles.myIcon} `} />,
      animation: "leftToRight",
    },

    {
      label: "Publication",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch",
      icon: <img src={publicationIcon} className={`${styles.myIcon}`} />,
      animation: "topToBottom",
    },

    // {
    //   label: "IPR",
    //   type: "ipr",
    //   createPath: "/ipr",
    //   historyPath: "/iprHistory",
    //   icon: <FaLock className={styles.myIcon}/>,
    //   animation: "rightToLeft",
    // },

    {
      label: "Nomination and Rewards",
      type: "nominationtype",
      createPath: "/nomination",
      historyPath: "/nominationHistory",
      icon: <img src={nominateIcon} className={`${styles.myIcon} `} />,
      animation: "leftToRight",
    },

    {
      label: "Consultancy/Social Media Services",
      type: "infoSocialMedia",
      createPath: "/createInfoSocialMedia",
      historyPath: "/infoSocialMediaHistory",
      icon: <img src={shareIcon} className={`${styles.myIcon} `} />,
      animation: "zoomIn",
    },

    {
      label: "Services / Facilities",
      type: "serviceType",
      createPath: "/createService",
      historyPath: "/modifyService",
      icon: <img src={serviceIcon} className={`${styles.myIcon} `} />,
      animation: "rightToLeft",
    },

    {
      label: "Other Activities",
      // type: "researchPublication",
      createPath: "/createAnyActivity",
      historyPath: "/modifyAnyActivity",
      icon: <img src={otherActivityIcon} className={`${styles.myIcon} `} />,
      animation: "leftToRight",
    },

    {
      label: "Outcome / Success Stories",
      type: "SuccessStoryType",
      createPath: "/createSuccessStory",
      historyPath: "/modifySuccessStory",
      icon: <img src={successIcon} className={styles.myIcon} />,
      animation: "bottomToTop",
    },
  ];

  console.log("Current institute:", institute);

  return (
    <div
      className={styles.container1}
      style={{
        backgroundImage: `url(${backgroundimg})`,
        backgroundPosition: "bottom",
      }}
    >
      <Header />


      <div className={styles1.stepperLabel}>
        <div className={styles1.stepperLabel1}>
          <h2 className={styles1.dropdownLabel}>
            {institute}
          </h2>


        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.btn1}>
          <div className={styles.row1}>
            {navButtons.map((btn, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                variants={animations[btn.animation]}
              >
                <Link
                  to="/entry"
                  state={{
                    type: btn.type,
                    label: btn.label,
                    createPath: btn.createPath,
                    historyPath: btn.historyPath,
                  }}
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

export default MainLayouts;