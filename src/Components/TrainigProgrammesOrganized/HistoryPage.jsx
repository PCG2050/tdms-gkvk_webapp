import React from "react";
import styles from '/src/Styles/Stepper.module.css'

const HistoryPage = ({ trainings, onEdit, onDelete }) => {
  return (
    <>
      <div className={styles.subMain}>
        <div className={styles.whiteBgContainer}>
          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Title</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trainings.length === 0 && (
                <tr>
                  <td colSpan="4" align="center">No trainings added</td>
                </tr>
              )}
              {trainings.map((t, index) => (
                <tr key={t.id}>
                  <td>{index + 1}</td>
                  <td>{t.title}</td>
                  <td>{t.status}</td>
                  <td>
                    <button onClick={() => onEdit(t.id)}>Edit</button>
                    <button onClick={() => onDelete(t.id)}>Delete</button>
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
