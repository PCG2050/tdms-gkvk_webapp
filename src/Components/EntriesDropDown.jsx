import React, { useState } from 'react'
import { useLocation, useNavigate, Link, createPath } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useDropdownOptions } from './DropDownContext';
import styles from "../Styles/EntriesDropDown.module.css"
import Header from '../Layouts/Header';

const EntriesDropDown = () => {
    const navigate = useNavigate();
    const { control } = useForm();
    const location = useLocation();

    const { type, label, createPath, historyPath } = location.state || {
        type: "training",
        label: "Programs Organized / Participated",
        createPath: "/createTraining",
        historyPath: "/trainingHistory"
    }

    return (
        <>
            <Header/>

            <div className={styles.btn1}>
                {label && <h2 className={styles.dropdownLabel}>{label}</h2>}
               
                
                    <div className={styles.row1}>
                        <button
                            className={styles.navbtn}
                             onClick={() => navigate(createPath, { state: { label, resetEdit: true } })}
                        >
                            Create New Entries
                        </button>
                        <button
                            className={styles.navbtn}
                            onClick={() => navigate(historyPath, { state: { label } })}
                        >
                            History
                        </button>
                    </div>
                
            </div>
        </>
    )
}

export default EntriesDropDown