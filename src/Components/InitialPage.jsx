import React from 'react'
import  { useState } from "react";
import MainLayouts from '../Layouts/MainLayouts'
import EntriesDropDown from "../Components/EntriesDropDown";
import styles from '/src/Styles/MainLayouts.module.css'
import DialogBox from '../Layouts/DialogBox';
const InitialPage = () => {
    const [activeDropdown, setActiveDropdown] = useState("training");
    const [isDialogOpen, setIsDialogOpen] = useState(false);
      const [savedData, setSavedData] = useState([]);

  const handleSaveData = (data) => {
    setSavedData([...savedData, data]); // storing temporarily
    console.log("Saved:", data);
  };
  return (
    <div>
      {/* Reusable Header + Buttons */}
      <MainLayouts
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
      />

     <div>
        <p>News Papaer Coverage    <button onClick={() => setIsDialogOpen(true)}>
          Open Dialog
        </button></p>

        {savedData.length > 0 && (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              {savedData.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        

        <DialogBox
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveData}
        title="Add Entry"
      />
     </div>
    </div>
  )
}

export default InitialPage