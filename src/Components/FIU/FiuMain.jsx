import React, { useState } from "react";
import Header from "/src/Layouts/Header";
import backgroundimg from "/src/assets/Background2.png";
import styles from "/src/Styles/Atic.module.css";

import Fiu from "/src/Components/FIU/Fiu";
import Other from "/src/Components/ATIC/Other";
import EntriesDropDown from "../EntriesDropDown";

const FiuMain = () => {
  const [activeBtn, setActiveBtn] = useState("fiu"); // default first btn active

  const renderContent = () => {
    switch (activeBtn) {
      case "fiu":
        return <Fiu />;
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
        {/* Left Buttons */}
        <div className={styles.navButtons}>
          <button
            className={`${styles.btn} ${
              activeBtn === "fiu" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("fiu")}
          >
            FIU
          </button>

          <button
            className={`${styles.btn} ${
              activeBtn === "other" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("other")}
          >
            Any other activity
          </button>
        </div>

        {/* Right Container (Dynamic) */}
        <div className={styles.rightContainer}>{renderContent()}</div>
      </div>
    </div>
  );
};

export default FiuMain ;
