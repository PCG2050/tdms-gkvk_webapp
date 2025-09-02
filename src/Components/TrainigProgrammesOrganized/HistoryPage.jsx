import React from "react";
import styles from "/src/Styles/Stepper.module.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import Header from "../../Layouts/Header";

const HistoryPage = ({ data = [], onEdit, onDelete }) => {
  return (
    <>  
      <Header/>
      <div className={styles.subMain}>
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
              {data.length === 0 && (
                <tr>
                  <td colSpan="5" align="center" style={{color: "rgb(81, 70, 180)"}}>
                    No Data added
                  </td>
                </tr>
              )}
              {data.map((t, index) => (
                <tr key={t.id}>
                  <td>{index + 1}</td>
                  <td>{t.title}</td>
                  <td>{t.status}</td>
                  <td>{t.date}</td>
                  <td>
                    <button
                      className={`${styles.actionButton} ${styles.editButton}`}
                      onClick={() => onEdit(t.id)}>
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
