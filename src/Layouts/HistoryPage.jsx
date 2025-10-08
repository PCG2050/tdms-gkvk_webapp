import React, { useState, useEffect, useContext } from "react";
import styles from "/src/Styles/Stepper.module.css";
import styles1 from "/src/Styles/MainLayouts.module.css";
import { FaEdit, FaTrash, FaEye, FaArrowLeft } from "react-icons/fa";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";



const HistoryPage = ({ data = [], onEdit, onDelete, onView }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const { redirectPath } = useContext(LoginUserContext);
   

  const navigate = useNavigate();

  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  const parseDate = (dateStr) => {
    if (!dateStr) return null;

    // If already YYYY-MM-DD
    if (dateStr.includes("-") && dateStr.split("-")[0].length === 4) {
      return new Date(dateStr);
    }

    // Convert DD-MM-YYYY or DD/MM/YYYY
    const parts = dateStr.split(/[-/]/);
    if (parts.length !== 3) return null;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const year = parseInt(parts[2], 10);
    return new Date(year, month, day);
  };

  const handleFilter = () => {
    if (!startDate || !endDate) {
      setFilteredData(data);
      return;
    }

    // start of day
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);

    // end of day
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const filtered = data.filter((record) => {
      const recordDate = parseDate(record.date);
      return recordDate && recordDate >= start && recordDate <= end;
    });

    setFilteredData(filtered);
  };

  const handleView = (id) => {
    const record = data.find((item) => item.id === id);
    navigate("/nomination", { state: { formData: record, viewMode: true } });
  };

  return (
    <>
      <Header />
      <button
        onClick={() => navigate(redirectPath || "/mainLayout")}
        className={styles1.landingBack}
      >
        <FaArrowLeft /> Back
      </button>
      <div className={styles.subMain}>
        <div className={styles.formGroup1}>
          <div className={styles.formItem}>
            <label>Start Date:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className={styles.formItem}>
            <label>End Date:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <button className={styles.addbtn} onClick={handleFilter}>
            Apply
          </button>
        </div>

        <div className={styles.whiteBgContainer}>
          <table className={styles.historyTable}>
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Title</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    align="center"
                    style={{ color: "rgb(81, 70, 180)" }}
                  >
                    No Data added
                  </td>
                </tr>
              )}
              {filteredData.map((t, index) => (
                <tr key={t.id}>
                  <td>{index + 1}</td>
                  <td>{t.title}</td>
                  <td>{t.status}</td>
                  <td>{t.date}</td>
                  <td>
                    {/* <button
                      className={`${styles.actionButton} ${styles.viewButton}`}
                      onClick={() => handleView(t.id)}
                    >
                      <FaEye /> View
                    </button> */}

                    <button
                      className={`${styles.actionButton} ${styles.editButton}`}
                      onClick={() => onEdit(t.id)}
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      className={`${styles.actionButton} ${styles.deleteButton}`}
                      onClick={() => onDelete(t.id)}
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default HistoryPage;
