import React, { useState } from "react";
import backgroundimg from '/src/assets/Background2.png'
import secheaderbg from '/src/assets/banner.png'
import logo from "/src/assets/Okkaliga_Logo1.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome } from '@fortawesome/free-solid-svg-icons';
import { faCircleUser } from '@fortawesome/free-solid-svg-icons';
import styles from '/src/Styles/MainLayouts.module.css'
import { useNavigate, useLocation } from "react-router-dom";
import EntriesDropDown from "../Components/EntriesDropDown";


const MainLayouts = ({ activeDropdown, setActiveDropdown }) => {
     const navigate = useNavigate();
     const location = useLocation();
    //  const [activeDropdown, setActiveDropdown] = useState("training");
  return (
    <div
        className={styles.container1}
        style={{
            backgroundImage: `url(${backgroundimg})`,
            backgroundPosition: "bottom",
        }}
        >
            <div className={styles.container}>
                <div
                    className={styles.header2}
                    style={{
                        backgroundImage: `url(${secheaderbg})`,
                        backgroundPosition: "center",
                    }}
                    >
                    <div className={styles.header}>
                        <div className={styles.logo}>
                            <img src={logo} alt="OkkaligaLogo" />
                            <h1 className={styles.whiteheader}>ರಾಜ್ಯ ಒಕ್ಕಲಿಗರ ಸಂಘ</h1>
                        </div>

                        <div className={styles.landingIcons}>
                            <h3>
                                <FontAwesomeIcon
                                icon={faHome}
                                style={{ color: "white", height: "40px", width: "40px" }}
                                onClick={() => navigate("/land")}
                                />
                            </h3>
                            <h3>
                                <FontAwesomeIcon
                                icon={faCircleUser}
                                style={{ color: "white", height: "40px", width: "40px" }}
                                />
                            </h3>
                        </div>
                    </div> 

                </div>
            </div>

            <div className={styles.mainContent}>        
            <div className={styles.navButtons}>
                <button className={`${styles.btn} ${activeDropdown === "training" ? styles.activeBtn : ""}`}  
                                    onClick={() => setActiveDropdown("training")}>Training Programmes Organized</button> 
                <button className={`${styles.btn} ${activeDropdown === "generalInfo" ? styles.activeBtn : ""}`}     
                                    onClick={() => setActiveDropdown("generalInfo")}>General Information</button> 
                <button className={`${styles.btn} ${activeDropdown === "otherActivities" ? styles.activeBtn : ""}`}
                                    onClick={() => setActiveDropdown("otherActivities")}>Any other activities</button> 
                <button className={`${styles.btn} ${activeDropdown === "researchPublication" ? styles.activeBtn : ""}`}
                                    onClick={() => setActiveDropdown("researchPublication")}>Research Publications</button> 

                                    
            </div>  
            

            {/* <div className={styles.dropdown}>
            {activeDropdown && <EntriesDropDown type={activeDropdown}/>}
            </div> */}
           </div> 
    </div>
  );
};

export default MainLayouts;
