import { useState } from "react";
import DialogBoxTwo from "/src/Components/GeneralInformation/DialogBoxTwo";
import { FaEdit, FaTrash } from "react-icons/fa"; // edit & delete icons
import styles from "/src/Styles/GeneralInfo.module.css";


const GeneralInfoTwo = () => {

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [savedData, setSavedData] = useState({
    Table1: [],
    Table2: [],
    Table3: [],
    Table4: [],
    Table5: [],
    Table6: [],
    Table7: [],
    Table8: [],
    Table9: [],
  });

  const [editIndex, setEditIndex] = useState(null);

  //for normal textfields table
  const renderTable = (sectionKey, sectionTitle) =>
    savedData[sectionKey].length > 0 && (
      <>
        <h3>{sectionTitle}</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Sl no</th>
              {fieldConfigs[sectionKey].map((f) => (
                <th key={f.name}>{f.label}</th>
              ))}
              <th>Edit & Delete</th>
            </tr>
          </thead>
          <tbody>
            {savedData[sectionKey].map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                {fieldConfigs[sectionKey].map((f) => (
                  <td key={f.name}>{item[f.name]}</td>
                ))}
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "blue",
                    }}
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
    );

  //for table 1
  const renderGroupDiscussionTable = () =>
    savedData.Table1?.length > 0 && (
      <>
        <h3>Group Discussion Organized</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th rowSpan="3">Sl No</th>
              <th rowSpan="3">Date</th>
              <th rowSpan="3">Village / Taluk</th>
              <th rowSpan="3">Purpose of Group Discussion</th>
              <th colSpan="4">No of Farmers</th>
              <th rowSpan="3">Total</th>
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
            </tr>
          </thead>

          <tbody>
            {savedData.Table1.map((item, index) => {
              const maleTotal =
                (item.participants?.male_scst || 0) +
                (item.participants?.male_gen || 0);
              const femaleTotal =
                (item.participants?.female_scst || 0) +
                (item.participants?.female_gen || 0);
              const total = maleTotal + femaleTotal;

              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.date}</td>
                  <td>{item.village}</td>
                  <td>{item.purpose}</td>
                  <td>{item.participants?.male_scst || 0}</td>
                  <td>{item.participants?.male_gen || 0}</td>
                  <td>{item.participants?.female_scst || 0}</td>
                  <td>{item.participants?.female_gen || 0}</td>
                  <td>{total}</td>
                  <td>
                    <FaEdit
                      style={{
                        cursor: "pointer",
                        marginRight: "10px",
                        color: "blue",
                      }}
                      onClick={() => handleEdit(index, "Table1")}
                    />
                    <FaTrash
                      style={{ cursor: "pointer", color: "red" }}
                      onClick={() => handleDelete(index, "Table1")}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );

  //for table 2
  const renderSoilHealthCamp = () =>
    savedData.Table2.length > 0 && (
      <>
        <h3>Merged Table</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Date</th>
              <th>Title of Lecture</th>
              <th>Place / Taluk</th>
              <th>Soil Samples Collected & Analyzed</th>
              <th>Particulars</th>
              <th>No. of Villages</th>
              <th>No. of Samples Collected</th>
              <th>No. of Samples Analyzed</th>
              <th>No. of Soil Health Cards Issued</th>
              <th colSpan="4">No. of Participants</th>
              <th colSpan="2">Extension Personnel</th>
              <th colSpan="2">No. of Farmers</th>
              <th>Amount Realized (Rs.)</th>
              <th>Actions</th>
            </tr>
            <tr>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th>Male (SC/ST)</th>
              <th>Male (Gen)</th>
              <th>Female (SC/ST)</th>
              <th>Female (Gen)</th>
              <th>M</th>
              <th>F</th>
              <th>SC/ST</th>
              <th>Gen</th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {savedData.Table2.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.date}</td>
                  <td>{item.title}</td>
                  <td>{item.place}</td>
                  <td>{item.soilSamples}</td>
                  <td>{item.particulars}</td>
                  <td>{item.villages}</td>
                  <td>{item.samplesCollected}</td>
                  <td>{item.samplesAnalyzed}</td>
                  <td>{item.healthCards}</td>
                  <td>{item.male_scst}</td>
                  <td>{item.male_gen}</td>
                  <td>{item.female_scst}</td>
                  <td>{item.female_gen}</td>
                  <td>{item.ext_m}</td>
                  <td>{item.ext_f}</td>
                  <td>{item.farmers_scst}</td>
                  <td>{item.farmers_gen}</td>
                  <td>{item.amount}</td>
                  <td>
                    <FaEdit
                      style={{
                        cursor: "pointer",
                        marginRight: "10px",
                        color: "blue",
                      }}
                      onClick={() => handleEdit(index, "Table2")}
                    />
                    <FaTrash
                      style={{ cursor: "pointer", color: "red" }}
                      onClick={() => handleDelete(index, "Table2")}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );

  //for table3
  const renderHealthCampTable = () =>
    savedData.Table3.length > 0 && (
      <>
        <h3>Animal / Health Camps Organized</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th rowSpan="3">Sl No</th>
              <th rowSpan="3">Animal / Health Camp</th>
              <th rowSpan="3">Date</th>
              <th rowSpan="3">Place / Taluk</th>
              <th rowSpan="3">No. of Animals / Humans Treated</th>
              <th rowSpan="3">Collaborators (Health Dept / KMF / DAH & VS)</th>
              <th colSpan="4">No of Participants</th>
              <th colSpan="2" rowSpan="2">
                Extn. Person
              </th>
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
            {savedData.Table3.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.campType}</td>
                <td>{item.date}</td>
                <td>{item.place}</td>
                <td>{item.treated}</td>
                <td>{item.collaborators}</td>
                <td>{item.participants?.male_scst || 0}</td>
                <td>{item.participants?.male_gen || 0}</td>
                <td>{item.participants?.female_scst || 0}</td>
                <td>{item.participants?.female_gen || 0}</td>
                <td>{item.ext?.m || 0}</td>
                <td>{item.ext?.f || 0}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "blue",
                    }}
                    onClick={() => handleEdit(index, "Table3")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "Table3")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );

  //for table4
  const renderDemonstrationTable = () =>
    savedData.Table4.length > 0 && (
      <>
        <h3>Demonstrations Organized</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th rowSpan="3">Sl No</th>
              <th rowSpan="3">Date</th>
              <th rowSpan="3">Title of the Demonstration</th>
              <th rowSpan="3">Place / Taluk</th>
              <th rowSpan="3">Target Farmers (OFT / FLD / Others)</th>
              <th colSpan="4">No of Participants</th>
              <th colSpan="2" rowSpan="2">
                Extn. Person
              </th>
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
            {savedData.Table4.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.date}</td>
                <td>{item.title}</td>
                <td>{item.place}</td>
                <td>{item.targetFarmers}</td>
                <td>{item.participants?.male_scst || 0}</td>
                <td>{item.participants?.male_gen || 0}</td>
                <td>{item.participants?.female_scst || 0}</td>
                <td>{item.participants?.female_gen || 0}</td>
                <td>{item.ext?.m || 0}</td>
                <td>{item.ext?.f || 0}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "blue",
                    }}
                    onClick={() => handleEdit(index, "Table4")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "Table4")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );

  const fieldConfigs = {
    Table5: [
      { name: "date", label: "Date", type: "date", placeholder: "Select Date" },
      {
        name: "eventname",
        label: "Name of Event",
        type: "text",
        placeholder: "Enter Name of Event",
      },
      {
        name: "place",
        label: "Place",
        type: "text",
        placeholder: "Enter Place",
      },
      {
        name: "eventtitle",
        label: "Title of event/meeting",
        type: "text",
        placeholder: "Enter Title of Event/meeting",
      },
      {
        name: "organiser",
        label: "Organiser",
        type: "text",
        placeholder: "Enter Organiser",
      },
    ],

    Table6: [
      {
        name: "reporttype",
        label: "Type of report prepared",
        type: "text",
        placeholder: "Enter type of Report",
      },
      {
        name: "purpose",
        label: "Purpose for which it is prepared",
        type: "text",
        placeholder: "Enter Purpose",
      },
    ],
    Table7: [
      {
        name: "nameandaddress",
        label: "Name and Address",
        type: "text",
        placeholder: "Enter Name and Address",
      },
      {
        name: "phonenum",
        label: "Phone Number",
        type: "number",
        placeholder: "Enter Phone Number",
      },
      {
        name: "ifsComponent",
        label: "Components of IFS",
        type: "text",
        placeholder: "Enter Components of IFS",
      },
    ],
    Table8: [
      { name: "type", label: "Type", type: "text", placeholder: "enter type" },
      {
        name: "nameandaddress",
        label: "Name and Address",
        type: "text",
        placeholder: "Enter Name and Address",
      },
      {
        name: "phonenum",
        label: "Phone Number",
        type: "number",
        placeholder: "Enter Phone Number",
      },
      {
        name: "innovation",
        label: "Details of Innovation/ITKs",
        type: "text",
        placeholder: "Enter Details of Innovation/ITKs",
      },
    ],
    Table9: [
      {
        name: "nameandaddress",
        label: "Name and Address",
        type: "text",
        placeholder: "Enter Name and Address",
      },
      {
        name: "phonenum",
        label: "Phone Number",
        type: "number",
        placeholder: "Enter Phone Number",
      },
      {
        name: "cropsgrown",
        label: "Crops grown and produce sold as organic",
        type: "text",
        placeholder: "Enter Crops grown",
      },
    ],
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
 

      <div className={styles.container}>
        <div className={styles.subContainer}>
          <div className={styles.addTables}>
            <p>
              Group Discussions Meetings
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table1" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table1");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderGroupDiscussionTable()}

            <p>
              Soil Health Camp
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table2" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table2");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderSoilHealthCamp()}

            <p>
              Animal /Human health Camp
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table3" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table3");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderHealthCampTable()}

            <p>
              Method demonstrations Conducted
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table4" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table4");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderDemonstrationTable()}

            <p>
              Participation in important meeting/Trainings/workshop/bi
              monthly/seminars/conferences
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table5" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table5");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderTable(
              "Table5",
              "Participation in important meeting/Trainings/workshop/bi monthly/seminars/conferences"
            )}

            <p>
              Special Reports Prepared
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table6" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table6");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderTable("Table6", "Special Reports Prepared")}

            <p>
              IFS Farmer recognized
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table7" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table7");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderTable("Table7", "IFS Farmer recognized")}

            <p>
              Farmer innovation/ITK identified/ recognized
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table8" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table8");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderTable(
              "Table8",
              "Farmer innovation/ITK identified/ recognized"
            )}

            <p>
              Farmer recognized for organic farming
              <button
                className={`${styles.addbtn} ${
                  activeSection === "Table9" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("Table9");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                Add
              </button>
            </p>
            {renderTable("Table9", "Farmer recognized for organic farming")}
            <div style={{display:"flex", flexDirection:"column",justifyContent:"center", alignItems:"center"}}>
            <label style={{fontSize:"24px", fontWeight:"bold"}}>Other E-KVK activities conducted</label>
            <textarea style={{width:"60%", border:"2px, solid, orange", marginBottom:"10px"}}></textarea>
            </div>
          </div>

          {isDialogOpen && activeSection && (
            <DialogBoxTwo
              isOpen={isDialogOpen}
              onClose={() => {
                setIsDialogOpen(false);
                setEditIndex(null);
              }}
              onSave={handleSaveData}
              title={editIndex !== null ? "Edit Entry" : "Add Entry"}
              defaultData={
                editIndex !== null ? savedData[activeSection][editIndex] : null
              }
              fields={
                activeSection === "Table1" ? [] : fieldConfigs[activeSection]
              }
              isTable1={activeSection === "Table1"}
              isTable2={activeSection === "Table2"}
              isTable3={activeSection === "Table3"}
              isTable4={activeSection === "Table4"} // 👈 custom prop
            />
          )}
        
        </div>
      </div>
    </div>
  );
};

export default GeneralInfoTwo;
