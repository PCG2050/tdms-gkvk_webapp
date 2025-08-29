import React, { useState } from "react";
import Header from "/src/Layouts/Header";
import backgroundimg from "/src/assets/Background2.png";
import styles from "/src/Styles/Atic.module.css";

import VisitorDetails from "/src/Components/ASM/VisitorDetails"
import Other from "/src/Components/ATIC/Other";
import EntriesDropDown from "../EntriesDropDown";

const AsmMain = () => {
  const [activeBtn, setActiveBtn] = useState("visitor"); // default active

  const renderContent = () => {
    switch (activeBtn) {
      case "visitor":
        return <VisitorDetails />;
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
        {/* Navigation buttons */}
        <div className={styles.navButtons}>
          <button
            className={`${styles.btn} ${
              activeBtn === "visitor" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("visitor")}
          >
            Visitor Details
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

        {/* Right content changes dynamically */}
        <div className={styles.rightContainer}>{renderContent()}</div>
      </div>
    </div>
  );
};

export default AsmMain;
