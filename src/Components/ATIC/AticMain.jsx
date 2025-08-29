import React from "react";
import Header from "/src/Layouts/Header";
import backgroundimg from "/src/assets/Background2.png";
import styles from "/src/Styles/Atic.module.css";
import { useState } from "react";

import Advisory from '/src/Components/ATIC/Advisory'
import Sales from '/src/Components/ATIC/Sales'
import Other from '/src/Components/ATIC/Other'
import EntriesDropDown from "../EntriesDropDown";
const AticMain = () => {
    const [activeBtn, setActiveBtn] = useState("advisory");

      const renderContent = () => {
    switch (activeBtn) {
      case "advisory":
        return <Advisory />;
      case "sales":
        return <Sales/>;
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
              activeBtn === "advisory" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("advisory")}
          >
            Advisory Services
          </button>
          <button
            className={`${styles.btn} ${
              activeBtn === "sales" ? styles.activeBtn : ""
            }`}
            onClick={() => setActiveBtn("sales")}
          >
            Sales input/planting material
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
         <div className={styles.rightContainer}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AticMain;
