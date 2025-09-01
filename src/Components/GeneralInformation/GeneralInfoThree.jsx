import { useState } from "react";
import DialogBoxThree from "/src/Components/GeneralInformation/DialogBoxThree";
import { FaEdit, FaTrash, FaPlus  } from "react-icons/fa"; // edit & delete icons
import styles from "/src/Styles/GeneralInfo.module.css";


const GeneralInfoThree = () => {
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [savedData, setSavedData] = useState({
    table1: [],
    table2: [],
    table3: [],
    table4: [],
    table5: [],
    table6: [],
    table7: [],
  });
  const [editIndex, setEditIndex] = useState(null);

  //normal table rendering
 const renderTable = (sectionKey, sectionTitle) => (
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
              <td>{item.submittedAt || "-"}</td>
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
            <td colSpan={fieldConfigs[sectionKey].length + 3} style={{ textAlign: "center", color: " rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);


  //for table3
const renderTableThree = () => (
   <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="2">Sl No</th>
          <th rowSpan="2">Date</th>
          <th rowSpan="2">Places Visited</th>
          <th colSpan="4">No of Participants</th>
          <th colSpan="2" rowSpan="2">Extn. Personnel</th>
          <th rowSpan="2">Submitted Date</th>
          <th rowSpan="2">Actions</th>
        </tr>
        <tr>
          <th>Male SC/ST</th>
          <th>Male Gen</th>
          <th>Female SC/ST</th>
          <th>Female Gen</th>
        </tr>
      </thead>

      <tbody>
        {savedData.table3.length > 0 ? (
          savedData.table3.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.date}</td>
              <td>{item.place}</td>
              <td>{item.participants?.male_scst || 0}</td>
              <td>{item.participants?.male_gen || 0}</td>
              <td>{item.participants?.female_scst || 0}</td>
              <td>{item.participants?.female_gen || 0}</td>
              <td>{item.ext?.m || 0}</td>
              <td>{item.ext?.f || 0}</td>
               <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "table3")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "table3")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={11} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);


  //for table4
const renderTableFour = () => (
   <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="2">Date</th>
          <th rowSpan="2">Crop / Variety / Technology</th>
          <th rowSpan="2">Village & Taluk</th>
          <th colSpan="2">No of Participants - Male</th>
          <th colSpan="2">No of Participants - Female</th>
          <th colSpan="2" rowSpan="2">Extension Personnel</th>
          <th rowSpan="2">Submitted Date</th>
          <th rowSpan="2">Actions</th>
        </tr>
        <tr>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>SC/ST</th>
          <th>Gen</th>
        </tr>
      </thead>

      <tbody>
        {savedData.table4.length > 0 ? (
          savedData.table4.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.crop}</td>
              <td>{item.village}</td>
              <td>{item.participants?.male_scst || 0}</td>
              <td>{item.participants?.male_gen || 0}</td>
              <td>{item.participants?.female_scst || 0}</td>
              <td>{item.participants?.female_gen || 0}</td>
              <td>{item.extensionPersonnel?.m || 0}</td>
              <td>{item.extensionPersonnel?.f || 0}</td>
              <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "table4")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "table4")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={11} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);


  //for table 5
const renderTableFive = () => (
   <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th colSpan="4">No of Farmers</th>
          <th rowSpan="2">Total</th>
          <th rowSpan="2">Submitted Date</th>
          <th rowSpan="2">Actions</th>
        </tr>
        <tr>
          <th>Male SC/ST</th>
          <th>Male Gen</th>
          <th>Female SC/ST</th>
          <th>Female Gen</th>
        </tr>
      </thead>

      <tbody>
        {savedData.table5.length > 0 ? (
          savedData.table5.map((item, index) => (
            <tr key={index}>
              <td>{item.male_scst || 0}</td>
              <td>{item.male_gen || 0}</td>
              <td>{item.female_scst || 0}</td>
              <td>{item.female_gen || 0}</td>
              <td>
                {(item.male_scst || 0) +
                  (item.male_gen || 0) +
                  (item.female_scst || 0) +
                  (item.female_gen || 0)}
              </td>
              <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color:"green",
                  }}
                  onClick={() => handleEdit(index, "table5")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "table5")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={7} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);


  //for table6
 const renderTableSix = () => (
  <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="2">Date</th>
          <th colSpan="2">Male</th>
          <th colSpan="2">Female</th>
          <th rowSpan="2">Total</th>
          <th rowSpan="2">No. of Days Stayed</th>
          <th rowSpan="2">Purpose</th>
          <th rowSpan="2">Amount Generated (Rs.)</th>
          <th rowSpan="2">Submitted Date</th>
          <th rowSpan="2">Actions</th>
        </tr>
        <tr>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>SC/ST</th>
          <th>Gen</th>
        </tr>
      </thead>

      <tbody>
        {savedData.table6.length > 0 ? (
          savedData.table6.map((item, index) => (
            <tr key={index}>
              <td>{item.date || "-"}</td>
              <td>{item.male_scst || 0}</td>
              <td>{item.male_gen || 0}</td>
              <td>{item.female_scst || 0}</td>
              <td>{item.female_gen || 0}</td>
              <td>
                {(item.male_scst || 0) +
                  (item.male_gen || 0) +
                  (item.female_scst || 0) +
                  (item.female_gen || 0)}
              </td>
              <td>{item.daysStayed || 0}</td>
              <td>{item.purpose || "-"}</td>
              <td>{item.amountGenerated || 0}</td>
              <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "table6")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "table6")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={11} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);


  const fieldConfigs = {
    table1: [
      {
        name: "visitorname",
        label: "Name of visitor",
        type: "text",
        placeholder: "Enter visitor name",
      },
      {
        name: "date",
        label: "Date",
        type: "date",
        placeholder: "Enter Date",
      },
      {
        name: "purpose",
        label: "Purpose",
        type: "text",
        placeholder: "Enter Purpose",
      },
    ],

    table2: [
      {
        name: "date",
        label: "Date ",
        type: "date",
        placeholder: "Enter Date",
      },
      {
        name: "participate",
        label: "Organised/Participated",
        type: "text",
        placeholder: "Organiser/Participated",
      },
      {
        name: "place",
        label: "Place/taluk",
        type: "text",
        placeholder: "Enter Place/taluk",
      },
      {
        name: "organiser",
        label: "oragniser/Collaboration",
        type: "text",
        placeholder: "Enter Organiser",
      },
      {
        name: "staff",
        label: "Associate staff accompined",
        type: "text",
        placeholder: "Associate staff accompined",
      },
    ],

    table7: [
      {
        name: "titleOfCrop",
        label: "Title of trial/crop",
        type: "text",
        placeholder:"Title of trial/crop"
      },
      { name: "date", label: "Date of sowing/initation", type: "date" },
      {
        name: "trial",
        label: "No of trials",
        type: "number",
        placeholder:"No of trials"
      },
      {
        name: "area",
        label: "Area(ha)/units",
        type: "number",
        placeholder:"Area(ha)/units"
      },
      {
        name: "place",
        label: "Village/taluk",
        type: "text",
        placeholder:"Village/taluk"
      },
      {
        name: "cropstage",
        label: "Stage of crop",
        type: "text",
        placeholder:"stage of crop"
      },
      {
        name: "piaddress",
        label: "PI Address",
        type: "text",
        placeholder:"PI Address"
      },
    ],
  };

  const handleSaveData = (data) => {
    if (!activeSection) return;
    const submittedAt = new Date().toLocaleString();

    setSavedData((prev) => {
      const updated = { ...prev };
      if (editIndex !== null) {
        updated[activeSection][editIndex] = { ...data, submittedAt };
      } else {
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


  const handleEdit = (index,sectionKey) => {
    setEditIndex(index);
    setIsDialogOpen(true);
    setActiveSection(sectionKey);
  };

  const handleDelete = (index, sectionKey) => {
    setSavedData((prev) => {
      const updated = { ...prev };
      updated[sectionKey] = prev[sectionKey].filter((_, i) => i !== index);
      return updated;
    });
  };

  return (
   <div className={styles.borderFields}>
              <div className={styles.tabContent}>
          <div className={styles.addTables}>
            <p  className={styles.titleaddbtn}>
              Visitors
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table1" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table1");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
                 
              </button>
            </p>
            {renderTable("table1", "Visitors")}

            <p  className={styles.titleaddbtn}>
              Exhibition & Krishimelas organized/participated
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table2" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table2");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                   <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
              
              </button>
            </p>
            {renderTable(
              "table2",
              "Exhibition & Krishimelas organized/participated"
            )}

            <p  className={styles.titleaddbtn}>
              Exposure visits/Educational Tour organized
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table3" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table3");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
                 
              </button>
            </p>
            {renderTableThree()}

            <p  className={styles.titleaddbtn}>
              Field days Organized
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table4" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table4");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                 <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
                
              </button>
            </p>
            {renderTableFour()}

            <p  className={styles.titleaddbtn}>
              Farmer visits to KVK for guidance
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table5" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table5");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                 <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
                
              </button>
            </p>
            {renderTableFive()}

            <p  className={styles.titleaddbtn}>
              No of farmers stayed in hostel during the month
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table6" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table6");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
                 
              </button>
            </p>
            {renderTableSix()}

            <p  className={styles.titleaddbtn}>
              Farm Trails conducted
              <button
                className={`${styles.addbtn} ${
                  activeSection === "table7" ? styles.activeBtn : ""
                }`}
                onClick={() => {
                  setActiveSection("table7");
                  setIsDialogOpen(true);
                }}
              >
                {" "}
                  <FaPlus style={{color:"#ce5d13"}}></FaPlus>
                Add
              
              </button>
            </p>
            {renderTable("table7", "Farm Trials Conducted")}

            {isDialogOpen && activeSection && (
              <DialogBoxThree
                isOpen={isDialogOpen}
                onClose={() => {
                  setIsDialogOpen(false);
                  setEditIndex(null);
                }}
                onSave={handleSaveData}
                title={
                  <span style={{ fontSize: "20px", fontWeight: "bold", color:"rgb(30, 15, 165)" }}>
                    {editIndex !== null ? "Edit Entry" : "Add Entry"}
                  </span>
                }
                defaultData={
                  editIndex !== null
                    ? savedData[activeSection][editIndex]
                    : null
                }
                fields={fieldConfigs[activeSection] || []}
                isTable3={activeSection === "table3"}
                isTable4={activeSection === "table4"}
                isTable5={activeSection === "table5"}
                isTable6={activeSection === "table6"} // 👈 custom prop
              />
            )}
          </div>
     
        </div>
      </div>

  );
};

export default GeneralInfoThree;
