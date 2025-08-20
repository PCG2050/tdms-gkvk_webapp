import React, { useState } from 'react'
import Header from '/src/Layouts/Header'
import DialogBox from '/src/Components/DialogBox';
import { FaEdit, FaTrash } from "react-icons/fa"; // edit & delete icons
import styles from '/src/Styles/GeneralInfo.module.css'

const GeneralInfo = () => {

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [savedData, setSavedData] = useState({
  newspaper: [],
  film: [],
  training: [],
  exhibition: [],
  radio: [],
  other: []
});

  const [editIndex, setEditIndex] = useState(null); // track which row is being edited

  const renderTable = (sectionKey, sectionTitle) => (
  savedData[sectionKey].length > 0 && (
    <>
      <h3>{sectionTitle}</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Sl no</th>
            {fieldConfigs[sectionKey].map(f => (
              <th key={f.name}>{f.label}</th>
            ))}
            <th>Edit & Delete</th>
          </tr>
        </thead>
        <tbody>
          {savedData[sectionKey].map((item, index) => (
            <tr key={index}>
              <td>{index+1}</td>
              {fieldConfigs[sectionKey].map(f => (
                <td key={f.name}>{item[f.name]}</td>
              ))}
              <td>
                <FaEdit 
                  style={{ cursor: "pointer", marginRight: "10px", color: "blue" }} 
                  onClick={() => handleEdit(index, sectionKey)} 
                />
               <FaTrash 
                  style={{ cursor: "pointer", color: "red" }} 
                  onClick={() => handleDelete(index, sectionKey)} 
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
);

const renderFilmTable = () => (
  savedData.film.length > 0 && (
    <>
      <h3>Film Show Organized</h3>
      <table className={styles.table}>
        <thead>
        <tr>
          <th rowSpan="3">Sl No</th>
          <th rowSpan="3">Date</th>
          <th rowSpan="3">Place</th>
          <th rowSpan="3">Related to what event</th>
          <th rowSpan="3">Title of the film</th>
          <th colSpan="4">No of Participants</th>
          <th colSpan="2" rowSpan="2">Extn. Personnel</th>
          <th rowSpan="3">Actions</th>
        </tr>
        <tr>
          <th colSpan="2">Male</th>
          <th colSpan="2">Female</th>
        </tr>
        <tr>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>M</th>
          <th>F</th>
        </tr>
      </thead>

        <tbody>
          {savedData.film.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.date}</td>
              <td>{item.place}</td>
              <td>{item.eventtype}</td>
              <td>{item.film}</td>
              <td>{item.participants?.male_scst || 0}</td>
              <td>{item.participants?.male_gen || 0}</td>
              <td>{item.participants?.female_scst || 0}</td>
              <td>{item.participants?.female_gen || 0}</td>
              <td>{item.ext?.m || 0}</td>
              <td>{item.ext?.f || 0}</td>
              <td>
                <FaEdit 
                  style={{ cursor: "pointer", marginRight: "10px", color: "blue" }} 
                  onClick={() => handleEdit(index, "film")} 
                />
                <FaTrash 
                  style={{ cursor: "pointer", color: "red" }} 
                  onClick={() => handleDelete(index, "film")} 
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
);


const fieldConfigs = {
  newspaper: [
    { name: "date", label: "Date", type: "date", placeholder: "Select Date" },
    { name: "newspaper", label: "News Paper", type: "text", placeholder: "Enter Newspaper Name" },
    { name: "activity", label: "Related to OFT/FLD/Trg/Others", type: "text", placeholder: "Enter Extension Activity" },
    { name: "title", label: "Title", type: "text", placeholder: "Enter Title" }
  ],
  // film: [
  //   { name: "date", label: "Date", type: "date", placeholder: "Select Date" },
  //   { name: "place", label: "Place", type: "text", placeholder: "Enter Place" },
  //   { name: "eventtype", label: "Related to what event", type: "text", placeholder: "Enter the Event" },
  //   { name: "film", label: "Title of the film", type: "text", placeholder: "Enter title of film" }
  // ],
  training: [
    { name: "date", label: "Date", type: "date" },
    { name: "topic", label: "Training Topic", type: "text" },
    { name: "participants", label: "Participants", type: "number" }
  ],
  exhibition: [
    { name: "date", label: "Date", type: "date" },
    { name: "venue", label: "Venue", type: "text" },
    { name: "stalls", label: "No. of Stalls", type: "number" }
  ],
  radio: [
    { name: "date", label: "Date", type: "date" },
    { name: "station", label: "Radio Station", type: "text" },
    { name: "topic", label: "Topic", type: "text" }
  ],
  other: [
    { name: "date", label: "Date", type: "date" },
    { name: "description", label: "Description", type: "text" }
  ]
};

    const handleSaveData = (data) => {
      if (!activeSection) return;

      setSavedData((prev) => {
        const updated = { ...prev };

        if (editIndex !== null) {
          updated[activeSection][editIndex] = data; // edit
        } else {
          updated[activeSection] = [...updated[activeSection], data]; // add
        }

        return updated;
      });

      setEditIndex(null);
      setIsDialogOpen(false);
    };


  const handleEdit = (index) => {
    setEditIndex(index);
    setIsDialogOpen(true);
  };

  const handleDelete = (index, sectionKey) => {
    setSavedData((prev) => {
      const updated = { ...prev };
      updated[sectionKey] = prev[sectionKey].filter((_, i) => i !== index);
      return updated;
    });
  };


  return (
    <div>   
      <Header/>

      <div className={styles.container}>
        <div className={styles.subContainer}>
            <div className={styles.addTables}>
              <p>
                News Paper Coverage  
                <button className={`${styles.addbtn} ${activeSection === "newspaper" ? styles.activeBtn : ""}`} onClick={() => { setActiveSection("newspaper"); setIsDialogOpen(true); }}> Add</button>
              </p>
              {renderTable("newspaper", "News Paper Coverage")}
              <p>
                Film show organized  
                <button className={`${styles.addbtn} ${activeSection === "film" ? styles.activeBtn : ""}`} onClick={() => { setActiveSection("film"); setIsDialogOpen(true); }}> Add</button>
              </p>
              {renderFilmTable()}
            </div>
            
            
            {renderTable("training", "Training")}
            {renderTable("exhibition", "Exhibition")}
            {renderTable("radio", "Radio Programs")}
            {renderTable("other", "Other Activities")}


        {isDialogOpen && activeSection && (
       <DialogBox
          isOpen={isDialogOpen}
          onClose={() => { setIsDialogOpen(false); setEditIndex(null); }}
          onSave={handleSaveData}
          title={editIndex !== null ? "Edit Entry" : "Add Entry"}
          defaultData={editIndex !== null ? savedData[activeSection][editIndex] : null}
          fields={activeSection === "film" ? null : fieldConfigs[activeSection]}  // 👈 condition
          isFilm={activeSection === "film"}  // 👈 custom prop
        />

        )}
        </div>  
      </div>
    </div>
  )
}

export default GeneralInfo