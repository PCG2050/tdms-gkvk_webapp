import React, { useState, useContext } from 'react'
import { useLocation, useNavigate, } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

import styles from "../Styles/EntriesDropDown.module.css"
import styles1 from '/src/Styles/Stepper.module.css'
import styles2 from "/src/Styles/MainLayouts.module.css";
import Header from '../Layouts/Header';
import { motion } from "framer-motion";
import { FaPlus, FaHistory, FaArrowLeft } from "react-icons/fa";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";

import createNewEntry from "/src/assets/createNewEntry.gif";
import successIcon from "/src/assets/History.gif";

const EntriesDropDown = () => {
    const navigate = useNavigate();
    const { control } = useForm();
    const location = useLocation();
    const { redirectPath } = useContext(LoginUserContext);

    const { type, label, createPath, historyPath } = location.state || {
        type: "training",
        label: "Programs Organized / Participated",
        createPath: "/createTraining",
        historyPath: "/trainingHistory"
    };

    const animations = {
        leftToRight: {
            hidden: { x: "-100vw", opacity: 0 },
            visible: { x: 0, opacity: 1 },
        },
        rightToLeft: {
            hidden: { x: "100vw", opacity: 0 },
            visible: { x: 0, opacity: 1 },
        },
        topToBottom: {
            hidden: { y: "-100vh", opacity: 0 },
            visible: { y: 0, opacity: 1 },
        },
        bottomToTop: {
            hidden: { y: "100vh", opacity: 0 },
            visible: { y: 0, opacity: 1 },
        },
        zoomIn: {
            hidden: { scale: 0, opacity: 0 },
            visible: { scale: 1, opacity: 1 },
        },
    };

    return (
        <>
            <Header />
            <button
                onClick={() => navigate(redirectPath || "/mainLayout")}
                className={styles2.landingBack}
            >
                <FaArrowLeft /> Back
            </button>

            <div className={styles.btn1}>
                <div className={styles1.stepperLabel}>
                    <div className={styles1.stepperLabel1}>
                        {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
                    </div>
                </div>

                <div className={styles.row1}>

                    <motion.button
                        className={styles.navbtn}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={() => navigate(createPath, { state: { label, resetEdit: true } })}

                    >
                        <div className={styles2.iconLabel}>
                            <img src={createNewEntry} className={`${styles2.myIcon} `} />
                            Create New Entries
                        </div>
                    </motion.button>


                    <motion.button
                        className={styles.navbtn}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={() => navigate(historyPath, { state: { label } })}
                    >
                        <div className={styles2.iconLabel}>
                            <img src={successIcon} className={`${styles2.myIcon} `} />
                            History
                        </div>
                    </motion.button>

                </div>



            </div>
        </>
    )
}

export default EntriesDropDown