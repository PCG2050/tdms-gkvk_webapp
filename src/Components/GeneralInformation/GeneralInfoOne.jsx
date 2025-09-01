import React, { useState } from "react";
import DialogBoxOne from "/src/Components/GeneralInformation/DialogBoxOne";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa"; // edit & delete icons
import styles from "/src/Styles/GeneralInfo.module.css";
import NumberField from "/src/Layouts/NumberField";

const GeneralInfoOne = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  const [savedData, setSavedData] = useState({
    newspaper: [],
    film: [],
    program: [],
    service: [],
    message: [],
    expert: [],
  });

  const [counters, setCounters] = useState({
    pressVisits: 0,
    pressRelease: 0,
    pressCoverage: 0,
    tvCoordination: 0,
    mediaCoordination: 0,
    shortVideos: 0,
    phoneProgram: 0,
    technicalWorkshop: 0,
  });

  const [editIndex, setEditIndex] = useState(null); // track which row is being edited

  // -------------------- SAVE --------------------
  const handleSaveData = (data) => {
    if (!activeSection) return;

    const submittedAt = new Date().toLocaleString();

    setSavedData((prev) => {
      const updated = { ...prev };

      if (editIndex !== null) {
        // keep old submitted date
        updated[activeSection][editIndex] = {
          ...data,
          submittedAt,
        };
      } else {
        // new add with submitted date
        updated[activeSection] = [
          ...updated[activeSection],
          { ...data, submittedAt },
        ];
      }

      return updated;
    });

    setEditIndex(null);
    setIsDialogOpen(false);
  };

  // -------------------- EDIT --------------------
  const handleEdit = (index, sectionKey) => {
    setEditIndex(index);
    setIsDialogOpen(true);
    setActiveSection(sectionKey);
  };

  // -------------------- DELETE --------------------
  const handleDelete = (index, sectionKey) => {
    setSavedData((prev) => {
      const updated = { ...prev };
      updated[sectionKey] = prev[sectionKey].filter((_, i) => i !== index);
      return updated;
    });
  };

  // -------------------- GENERIC TABLE --------------------
  const renderTable = (sectionKey) => (
    <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Sl no</th>
          {fieldConfigs[sectionKey].map((f) => (
            <th key={f.name}>{f.label}</th>
          ))}
          <th>Submitted Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {savedData[sectionKey].length > 0 ? (
          savedData[sectionKey].map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              {fieldConfigs[sectionKey].map((f) => (
                <td key={f.name}>{item[f.name]}</td>
              ))}
              <td>{item.submittedAt}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, sectionKey)}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, sectionKey)}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={fieldConfigs[sectionKey].length + 3}
              style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}
            >
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
    </div>
  );

  // -------------------- FILM TABLE --------------------
  const renderFilmTable = () => (
      <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="3">Sl No</th>
          <th rowSpan="3">Date</th>
          <th rowSpan="3">Place</th>
          <th rowSpan="3">Related to what event</th>
          <th rowSpan="3">Title of the film</th>
          <th colSpan="4">No of Participants</th>
          <th colSpan="2" rowSpan="2">
            Extn. Personnel
          </th>
          <th rowSpan="3">Submitted Date</th>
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
        {savedData.film.length > 0 ? (
          savedData.film.map((item, index) => (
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
              <td>{item.submittedAt}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "film")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "film")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={13} style={{ textAlign: "center",  color:" rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
    </div>
  );

  // -------------------- EXPERT TABLE --------------------
  const renderExpertTable = () => (
    <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="2">Sl No</th>
          <th rowSpan="2">Date</th>
          <th rowSpan="2">Participating Center</th>
          <th rowSpan="2">Purpose</th>
          <th colSpan="3">Participants</th>
          <th rowSpan="2">Submitted Date</th>
          <th rowSpan="2">Actions</th>
        </tr>
        <tr>
          <th>Farmers</th>
          <th>Officials</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        {savedData.expert.length > 0 ? (
          savedData.expert.map((item, index) => {
            const total = (item.farmers || 0) + (item.officials || 0);
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.date}</td>
                <td>{item.center}</td>
                <td>{item.purpose}</td>
                <td>{item.farmers}</td>
                <td>{item.officials}</td>
                <td>{total}</td>
                <td>{item.submittedAt}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "green",
                    }}
                    onClick={() => handleEdit(index, "expert")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "expert")}
                  />
                </td>
              </tr>
            );
          })
        ) : (
          <tr>
            <td colSpan={9} style={{ textAlign: "center",  color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
    </div>
  );

  // -------------------- FIELD CONFIG --------------------
  const fieldConfigs = {
    newspaper: [
      { name: "date", label: "Date", type: "date", placeholder: "Select Date" },
      {
        name: "newspaper",
        label: "News Paper",
        type: "text",
        placeholder: "Enter Newspaper Name",
      },
      {
        name: "activity",
        label: "Related to OFT/FLD/Trg/Others",
        type: "text",
        placeholder: "Enter Extension Activity",
      },
      {
        name: "title",
        label: "Title",
        type: "text",
        placeholder: "Enter Title",
      },
    ],
    program: [
      {
        name: "tvradio",
        label: "Radio/TV",
        type: "text",
        placeholder: "Enter Radio/TV",
      },
      {
        name: "dateOfRec",
        label: "Date of Recording",
        type: "date",
        placeholder: "Enter Date of Record",
      },
      {
        name: "dateOfTcast",
        label: "Date of broadcast/telecast",
        type: "date",
        placeholder: "Enter date of broadcast/telecast",
      },
      {
        name: "duration",
        label: "Duration(min)",
        type: "number",
        placeholder: "Enter Duration in min",
      },
      {
        name: "titleOfPrgm",
        label: "Title of the Program",
        type: "text",
        placeholder: "Enter Title of Program",
      },
    ],
    service: [
      {
        name: "particulars",
        label: "Particulars",
        type: "radio",
        options: ["Farmers", "Extension Personnel", "Rural Youths", "Women"],
      },
      { name: "date", label: "Through phone(No's)", type: "number", placeholder:"Enter Through phone(No's)"},
      {
        name: "fTwof",
        label: "Face to Face at KVK/farmers field(No's)",
        type: "number",
        placeholder:"Enter KVK/farmers field(No's)"
      },
    ],
    message: [
      { name: "message", label: "Message", type: "text" },
      { name: "category", label: "Category", type: "text" },
      {
        name: "communicationMode",
        label: "Mode of Communication",
        type: "text",
      },
    ],
    expert: [
      { name: "date", label: "Date", type: "date" },
      {
        name: "center",
        label: "Participating Center",
        type: "text",
        placeholder: "Enter Center",
      },
      {
        name: "purpose",
        label: "Purpose",
        type: "text",
        placeholder: "Enter Purpose",
      },
      { name: "farmers", label: "Farmers", type: "number" },
      { name: "officials", label: "Officials", type: "number" },
    ],
  };

  // -------------------- RENDER --------------------
  return (
    <div className={styles.borderFields}>
      <div className={styles.tabContent}>
        <div className={styles.addTables}>
          {/* Newspaper */}
          <p className={styles.titleaddbtn}>
            News Paper Coverage
            <button
              className={`${styles.addbtn} ${
                activeSection === "newspaper" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("newspaper");
                setIsDialogOpen(true);
              }}
            >
              {" "}
              <FaPlus style={{color:"#ce5d13"}}></FaPlus>
               Add
              
             
            </button>
          </p>
          {renderTable("newspaper")}

          {/* Film */}
          <p className={styles.titleaddbtn}>
            Film show organized
            <button
              className={`${styles.addbtn} ${
                activeSection === "film" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("film");
                setIsDialogOpen(true);
              }}
            >
              {" "}
              <FaPlus style={{color:"#ce5d13"}}></FaPlus>
              Add
               
            </button>
          </p>
          {renderFilmTable()}

          {/* Program */}
          <p className={styles.titleaddbtn}>
            TV/Radio Program
            <button
              className={`${styles.addbtn} ${
                activeSection === "program" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("program");
                setIsDialogOpen(true);
              }}
            >
              {" "}
               <FaPlus style={{color:"#ce5d13"}}></FaPlus>
              Add
              
            </button>
          </p>
          {renderTable("program")}

          {/* Service */}
          <p className={styles.titleaddbtn}>
            Consultancy services/Farm Advisory services
            <button
              className={`${styles.addbtn} ${
                activeSection === "service" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("service");
                setIsDialogOpen(true);
              }}
            >
              {" "}
               <FaPlus style={{color:"#ce5d13"}}></FaPlus>
              Add 
             
            </button>
          </p>
          {renderTable("service")}

          {/* Expert */}
          <p className={styles.titleaddbtn}>
            Expert Center (Video Conferencing)
            <button
              className={`${styles.addbtn} ${
                activeSection === "expert" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("expert");
                setIsDialogOpen(true);
              }}
            >
              <FaPlus style={{color:"#ce5d13"}}></FaPlus>
              Add
               
            </button>
          </p>
          {renderExpertTable()}
        </div>

        {/* Counters Section */}
        <div className={styles.formGroup1}>
          <div className={styles.formItemNumber}>
            {Object.keys(counters).map((key) => (
              <div className={styles.formItem} key={key}>
                <label>{key.replace(/([A-Z])/g, " $1")}</label>
                <NumberField
                  value={counters[key]}
                  onChange={(val) => setCounters({ ...counters, [key]: val })}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dialog Box */}
        {isDialogOpen && activeSection && (
          <DialogBoxOne
            style={{
              position: "fixed",
              top: "10%",
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "white",
              border: "1px solid #ccc",
              padding: "20px",
              zIndex: 1000,
              width: "500px",
              borderRadius: "8px",
            }}
            isOpen={isDialogOpen}
            onClose={() => {
              setIsDialogOpen(false);
              setEditIndex(null);
            }}
            onSave={handleSaveData}
            title={
              <span style={{ fontSize: "20px", fontWeight: "bold", color: " rgb(30, 15, 165)" }}>
                {editIndex !== null ? "Edit Entry" : "Add Entry"}
              </span>
            }
            defaultData={
              editIndex !== null ? savedData[activeSection][editIndex] : null
            }
            fields={
              activeSection === "film" ? null : fieldConfigs[activeSection]
            }
            isFilm={activeSection === "film"}
            isExpert={activeSection}
          />
        )}
      </div>
    </div>
  );
};

export default GeneralInfoOne;
