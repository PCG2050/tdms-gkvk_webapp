import { useState } from "react";
import DialogBoxTwo from "/src/Components/GeneralInformation/DialogBoxTwo";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "/src/Styles/GeneralInfo.module.css";

const GeneralInfoTwo = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [savedData, setSavedData] = useState({
    TableOFT: [],
    TableFLD: [],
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

  // ---------- GENERIC TABLE ----------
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
        {savedData[sectionKey]?.length > 0 ? (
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

  // ---------- OFT ----------
  const renderOFTTable = () => (
     <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="3">Sl No</th>
          <th rowSpan="3">Title</th>
          <th rowSpan="3">Area (ha)</th>
          <th rowSpan="3">Village / Taluk</th>
          <th colSpan="4">No of Trials</th>
          <th colSpan="2">Result</th>
          <th rowSpan="3">Submitted Date</th>
          <th rowSpan="3">Actions</th>
        </tr>
        <tr>
          <th colSpan="2">Male</th>
          <th colSpan="2">Female</th>
          <th rowSpan="2">T1</th>
          <th rowSpan="2">T2</th>
        </tr>
        <tr>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>SC/ST</th>
          <th>Gen</th>
        </tr>
      </thead>
      <tbody>
        {savedData.TableOFT.length > 0 ? (
          savedData.TableOFT.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.title}</td>
              <td>{item.area}</td>
              <td>{item.village}</td>
              <td>{item.participants?.male_scst || 0}</td>
              <td>{item.participants?.male_gen || 0}</td>
              <td>{item.participants?.female_scst || 0}</td>
              <td>{item.participants?.female_gen || 0}</td>
              <td>{item.result?.t1 || ""}</td>
              <td>{item.result?.t2 || ""}</td>
              <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "TableOFT")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "TableOFT")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={12} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
    </div>
  );

  // ---------- FLD ----------
  const renderFLDTable = () => (
      <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th rowSpan="3">Sl No</th>
          <th rowSpan="3">Title</th>
          <th rowSpan="3">Area (ha)</th>
          <th rowSpan="3">Village / Taluk</th>
          <th colSpan="4">No. of Demos</th>
          <th colSpan="2">Result</th>
          <th rowSpan="3">Submitted Date</th>
          <th rowSpan="3">Actions</th>
        </tr>
        <tr>
          <th colSpan="2">Male</th>
          <th colSpan="2">Female</th>
          <th rowSpan="2">Demo</th>
          <th rowSpan="2">Check</th>
        </tr>
        <tr>
          <th>SC/ST</th>
          <th>Gen</th>
          <th>SC/ST</th>
          <th>Gen</th>
        </tr>
      </thead>
      <tbody>
        {savedData.TableFLD.length > 0 ? (
          savedData.TableFLD.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.title}</td>
              <td>{item.area}</td>
              <td>{item.village}</td>
              <td>{item.participants?.male_scst || 0}</td>
              <td>{item.participants?.male_gen || 0}</td>
              <td>{item.participants?.female_scst || 0}</td>
              <td>{item.participants?.female_gen || 0}</td>
              <td>{item.result?.demo || ""}</td>
              <td>{item.result?.check || ""}</td>
              <td>{item.submittedAt || "-"}</td>
              <td>
                <FaEdit
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    color: "green",
                  }}
                  onClick={() => handleEdit(index, "TableFLD")}
                />
                <FaTrash
                  style={{ cursor: "pointer", color: "red" }}
                  onClick={() => handleDelete(index, "TableFLD")}
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={12} style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
              No records yet
            </td>
          </tr>
        )}
      </tbody>
    </table>
    </div>
  );
  const renderGroupDiscussionTable = () => (
     <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th rowSpan="3">Sl No</th>
            <th rowSpan="3">Date</th>
            <th rowSpan="3">Village / Taluk</th>
            <th rowSpan="3">Purpose of Group Discussion</th>
            <th colSpan="4">No of Farmers</th>
            <th rowSpan="3">Total</th>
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
          </tr>
        </thead>

        <tbody>
          {savedData.Table1 && savedData.Table1.length > 0 ? (
            savedData.Table1.map((item, index) => {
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
                  <td>{item.title}</td>
                  <td>{item.participants?.male_scst || 0}</td>
                  <td>{item.participants?.male_gen || 0}</td>
                  <td>{item.participants?.female_scst || 0}</td>
                  <td>{item.participants?.female_gen || 0}</td>
                  <td>{total}</td>
                  <td>{item.submittedAt || "-"}</td>
                  <td>
                    <FaEdit
                      style={{
                        cursor: "pointer",
                        marginRight: "10px",
                        color: "green",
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
            })
          ) : (
            <tr>
              <td
                colSpan={11} // 10 columns total in your header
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

  const renderSoilHealthCamp = () => (
    <div className={styles.tableWrapper}>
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
            <th rowSpan="2">Submitted Date</th>
            <th rowSpan="2">Actions</th>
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
          </tr>
        </thead>

        <tbody>
          {savedData.Table2.length > 0 ? (
            savedData.Table2.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.date || "-"}</td>
                <td>{item.title || "-"}</td>
                <td>{item.place || "-"}</td>
                <td>{item.soilSamples || 0}</td>
                <td>{item.particulars || "-"}</td>
                <td>{item.villages || 0}</td>
                <td>{item.samplesCollected || 0}</td>
                <td>{item.samplesAnalyzed || 0}</td>
                <td>{item.healthCards || 0}</td>
                <td>{item.male_scst || 0}</td>
                <td>{item.male_gen || 0}</td>
                <td>{item.female_scst || 0}</td>
                <td>{item.female_gen || 0}</td>
                <td>{item.extensionM || 0}</td>
                <td>{item.extensionF || 0}</td>
                <td>{item.farmers_scst || 0}</td>
                <td>{item.farmers_gen || 0}</td>
                <td>{item.amount || 0}</td>
                <td>{item.submittedAt || "-"}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "green",
                    }}
                    onClick={() => handleEdit(index, "Table2")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "Table2")}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="21" style={{ textAlign: "center", color:"rgb(81, 70, 180)" }}>
                No records yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderHealthCampTable = () => (
    <div className={styles.tableWrapper}>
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
          {savedData.Table3.length > 0 ? (
            savedData.Table3.map((item, index) => (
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
                <td>{item.submittedAt || "-"}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "green",
                    }}
                    onClick={() => handleEdit(index, "Table3")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "Table3")}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={14} // total number of <th> in header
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

  const renderDemonstrationTable = () => (
    <div className={styles.tableWrapper}>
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
          {savedData.Table4.length > 0 ? (
            savedData.Table4.map((item, index) => (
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
                <td>{item.submittedAt || "-"}</td>
                <td>
                  <FaEdit
                    style={{
                      cursor: "pointer",
                      marginRight: "10px",
                      color: "green",
                    }}
                    onClick={() => handleEdit(index, "Table4")}
                  />
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => handleDelete(index, "Table4")}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="13" style={{ textAlign: "center", color: "rgb(81, 70, 180)" }}>
                No records yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );


  const fieldConfigs = {
    Table5: [
      { name: "date", label: "Date", type:"Date" },
      { name: "eventname", label: "Name of Event", placeholder:"Enter name of event" },
      { name: "place", label: "Place", placeholder:"Enter place" },
      { name: "eventtitle", label: "Title of event/meeting", placeholder:"Enter Title of event/meeting" },
      { name: "organiser", label: "Organiser", placeholder:"Enter Organiser"},
    ],
    Table6: [
      { name: "reporttype", label: "Type of report prepared", placeholder:"Enter type of report prepared" },
      { name: "purpose", label: "Purpose", placeholder:"Enter purpose" },
    ],
    Table7: [
      { name: "nameandaddress", label: "Name and Address", placeholder:"Enter name and address" },
      { name: "phonenum", label: "Phone Number", placeholder:"Enter Phone no", type:"number" },
      { name: "ifsComponent", label: "Components of IFS", placeholder:"Enter Components of IFS" },
    ],
    Table8: [
      { name: "type", label: "Type", placeholder:"Enter type" },
      { name: "nameandaddress", label: "Name and Address", placeholder:"Enter name and address" },
      { name: "phonenum", label: "Phone Number" , placeholder:"Enter phone no", type:"number"},
      { name: "innovation", label: "Details of Innovation/ITKs", placeholder:"Enter details of Innovation/ITKs" },
    ],
    Table9: [
      { name: "nameandaddress", label: "Name and Address", placeholder:"Enter name and address" },
      { name: "phonenum", label: "Phone Number", placeholder:"Enter Phone no", type:"number" },
      { name: "cropsgrown", label: "Crops grown and produce sold as organic", placeholder:"Enter crops grown" },
    ],
  };

  // ---------- SAVE / EDIT / DELETE ----------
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

  const handleEdit = (index, sectionKey) => {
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
      {/* render functions go here like in your original return */}
      <div className={styles.tabContent}>
        <div className={styles.addTables}>
          <p className={styles.titleaddbtn}>
            OFT
            <button
              className={`${styles.addbtn} ${
                activeSection === "TableOFT" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("TableOFT");
                setIsDialogOpen(true);
              }}
            >
              {" "}
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderOFTTable()}

          <p className={styles.titleaddbtn}>
            FLD
            <button
              className={`${styles.addbtn} ${
                activeSection === "TableFLD" ? styles.activeBtn : ""
              }`}
              onClick={() => {
                setActiveSection("TableFLD");
                setIsDialogOpen(true);
              }}
            >
              {" "}
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderFLDTable()}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderGroupDiscussionTable()}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderSoilHealthCamp()}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderHealthCampTable()}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderDemonstrationTable()}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderTable(
            "Table5",
            "Participation in important meeting/Trainings/workshop/bi monthly/seminars/conferences"
          )}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderTable("Table6", "Special Reports Prepared")}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderTable("Table7", "IFS Farmer recognized")}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderTable(
            "Table8",
            "Farmer innovation/ITK identified/ recognized"
          )}

          <p className={styles.titleaddbtn}>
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
              <FaPlus style={{ color: "orangered" }}></FaPlus>
              Add
            </button>
          </p>
          {renderTable("Table9", "Farmer recognized for organic farming")}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <label style={{ fontSize: "24px", fontWeight: "bold", color:" rgb(30, 15, 165)" }}>
              Other E-KVK activities conducted
            </label>
            <textarea
              style={{
                width: "100%",
                border: "2px solid orange",
                marginBottom: "10px",
              }}
            ></textarea>
          </div>
        </div>
        {/* also call renderGroupDiscussionTable, renderSoilHealthCamp, renderHealthCampTable, renderDemonstrationTable, and renderTable(5–9) */}
        {isDialogOpen && activeSection && (
          <DialogBoxTwo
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
              editIndex !== null ? savedData[activeSection][editIndex] : null
            }
            fields={fieldConfigs[activeSection]}
            isTableOFT={activeSection === "TableOFT"}
            isTableFLD={activeSection === "TableFLD"}
            isTable1={activeSection === "Table1"}
            isTable2={activeSection === "Table2"}
            isTable3={activeSection === "Table3"}
            isTable4={activeSection === "Table4"}
          />
        )}
      </div>
    </div>
  );
};

export default GeneralInfoTwo;