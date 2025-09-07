import backgroundimg from '/src/assets/Background2.png'

import styles from '/src/Styles/MainLayouts.module.css'
import { useState, useEffect } from "react";
import Header from '/src/Layouts/Header.jsx'
import EntriesDropDown from '../Components/EntriesDropDown';
import { useNavigate, useLocation, createPath } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaBookOpen, FaFileAlt, FaLightbulb, FaLock, FaCogs } from "react-icons/fa";
import { FaUser, FaNewspaper, FaMedal, FaShareAlt, FaPuzzlePiece, FaStar } from "react-icons/fa";
import { icon } from '@fortawesome/fontawesome-svg-core';


const MainLayouts = () => {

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


  const navButtons = [
    {
      label: "Programs Organized / Participated",
      type: "training",
      createPath: "/createTraining",
      historyPath: "/trainingHistory",
      icon: <FaUser className={styles.myIcon} />
    },

    {
      label: "Publication",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch",
      // icon: <FaNewspaper className={styles.myIcon}/>
      // icon: <FaBookOpen className={styles.myIcon}/>
      icon: <FaFileAlt className={styles.myIcon}/>

    },

    {
      label: "IPR",
      type: "ipr",
      createPath: "/ipr",
      historyPath: "/iprHistory",
      icon: <FaLock className={styles.myIcon}/>
    },

    {
      label: "Nomination and Rewards",
      type: "nominationtype",
      createPath: "/nomination",
      historyPath: "/nominationHistory",
      icon: <FaMedal className={styles.myIcon}/>
    },

    {
      label: "Consultancy/Social Media Services",
      type: "infoSocialMedia",
      createPath: "/createInfoSocialMedia",
      historyPath: "/infoSocialMediaHistory",
      icon: <FaShareAlt className={styles.myIcon}/>
    },

    {
      label: "Services",
      type: "serviceType",
      createPath: "/createService",
      historyPath: "/modifyService",
      icon: <FaCogs className={styles.myIcon}/>
    },

    {
      label: "Other Activities",
      // type: "researchPublication",
      createPath: "/createAnyActivity",
      historyPath: "/modifyAnyActivity",
      icon: <FaPuzzlePiece className={styles.myIcon}/>
    },

    {
      label: "Overall Success Stories",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch",
      icon: <FaStar className={styles.myIcon}/>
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

      <button
        onClick={() => navigate("/land")}
        className={styles.landingBack}
      >
        <FaArrowLeft /> Back
      </button>

      <div className={styles.mainContent}>
        <div className={styles.btn1}>
          <div className={styles.row1}>
            {navButtons.map((btn, idx) => (
              <Link
                key={idx}
                to="/entry"
                state={{
                  type: btn.type,
                  label: btn.label,
                  createPath: btn.createPath,
                  historyPath: btn.historyPath
                }}
                className={styles.navbtn}>
                <div className= {styles.iconLabel}>
                  {btn.icon} {btn.label}
                </div>
              </Link>

            ))}
          </div>


        </div>


      </div>
    </div >
  );
};

export default MainLayouts;
