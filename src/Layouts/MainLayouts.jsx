
import backgroundimg from '/src/assets/Background2.png'

import styles from '/src/Styles/MainLayouts.module.css'
import { useState, useEffect } from "react";
import Header from '/src/Layouts/Header.jsx'
import EntriesDropDown from '../Components/EntriesDropDown';
import { useNavigate, useLocation } from 'react-router-dom';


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


  const labels = {
    training: "Programs Organized / Participated",
    generalInfo: "General Information",
    otherActivities: "Any other activities",
    researchPublication: "Research Publications",
  };
  return (
    <div
      className={styles.container1}
      style={{
        backgroundImage: `url(${backgroundimg})`,
        backgroundPosition: "bottom",
      }}
    >
      <Header />

      <div className={styles.mainContent}>
        <div className={styles.navButtons}>
          <button className={`${styles.btn} ${activeDropdown === "training" ? styles.activeBtn : ""}`}
            onClick={() => setActiveDropdown("training")}>Training Programmes Organized</button>
          <button className={`${styles.btn} ${activeDropdown === "generalInfo" ? styles.activeBtn : ""}`}
            onClick={() => navigate("/createGeneral")}>General Information</button>
          <button className={`${styles.btn} ${activeDropdown === "researchPublication" ? styles.activeBtn : ""}`}
            onClick={() => setActiveDropdown("researchPublication")}>Research Publications</button>
          <button className={`${styles.btn} ${activeDropdown === "otherActivities" ? styles.activeBtn : ""}`}
            onClick={() => setActiveDropdown("otherActivities")}>Any other activities</button>



        </div>


        <div className={styles.dropdown}>
          {activeDropdown && <EntriesDropDown type={activeDropdown} label={labels[activeDropdown]} />}
        </div>
      </div>
    </div>
  );
};

export default MainLayouts;
