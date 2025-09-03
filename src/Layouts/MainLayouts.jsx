
import backgroundimg from '/src/assets/Background2.png'

import styles from '/src/Styles/MainLayouts.module.css'
import { useState, useEffect } from "react";
import Header from '/src/Layouts/Header.jsx'
import EntriesDropDown from '../Components/EntriesDropDown';
import { useNavigate, useLocation, createPath } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";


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
      historyPath: "/trainingHistory"
    },

    {
      label: "Publication",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },

    {
      label: "IPR",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },
    {
      label: "Nomination and Rewards",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },

    {
      label: "Information / Social Media Service",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },

    {
      label: "Service",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },

    {
      label: "Other Activities",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
    },

    {
      label: "Overall Success Stories",
      type: "researchPublication",
      createPath: "/createResearch",
      historyPath: "/modifyResearch"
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
        onClick={() => navigate("/")}
        className= {styles.landingBack}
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
                className={styles.navbtn}> {btn.label} </Link>

            ))}
          </div>


          {/* <div className={styles.row1}>
            <Link to="/entry" className={styles.navbtn}
              state={{
                type: "training",
                label: "Programs Organized / Participated",
                createPath: "/createTraining",
                historyPath: "/trainingHistory"
              }} >Programmes Organized / Participated</Link>
            <Link to="/entry" className={styles.navbtn}
            state={{
              type: "publication",
              createpath: "/createResearch",
              historyPath: "/modifyResearch"
            }}>Publication</Link>
            <Link to="/entry" className={styles.navbtn}>IPR</Link>

          </div>
          <div className={styles.row2}>
            <Link to="/entry" className={styles.navbtn}>Nomination and Rewards</Link>
            <Link to="/entry" className={styles.navbtn}>Information / Social Media</Link>
            <Link to="/entry" className={styles.navbtn}>Service</Link>
          </div>
          <div className={styles.row3}>
            <Link to="/entry" className={styles.navbtn}>Other Activities</Link>
            <Link to="/entry" className={styles.navbtn}>Overall Success Stories</Link>

          </div> */}
        </div>


      </div>
    </div >
  );
};

export default MainLayouts;
