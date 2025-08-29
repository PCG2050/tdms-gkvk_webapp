import React, { useState } from "react";
import Header from "/src/Layouts/Header";
import backgroundimg from "/src/assets/Background2.png";
import styles from "/src/Styles/Atic.module.css";

import ProgramDetails from "/src/Components/DEU/ProgramDetails";
import Other from "/src/Components/ATIC/Other";
import EntriesDropDown from "../EntriesDropDown";

const DeuMain = () => {
  const [activeBtn, setActiveBtn] = useState("program");

  const renderContent = () => {
    switch (activeBtn) {
      case "program":
        return <ProgramDetails />;
      case "other":
        return (
          <div  className={styles.dropdown}>
          <EntriesDropDown
         
          type="anyOtherActivities"
          label="Any Other Activities"
          name="otherActivities"/>
          </div>
        );
      default:
        return null;
    }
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
          <button
            className={`${styles.btn} ${
              activeBtn === "program" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("program")}
          >
            Program Details
          </button>
          <button
            className={`${styles.btn} ${
              activeBtn === "other" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("other")}
          >
            Any Other Activity
          </button>
        </div>

        <div className={styles.rightContainer}>{renderContent()}</div>
      </div>
    </div>
  );
};

export default DeuMain;
