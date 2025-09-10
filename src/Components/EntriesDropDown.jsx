import React, { useState } from 'react'
import { useLocation, useNavigate, Link, createPath } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

import styles from "../Styles/EntriesDropDown.module.css"
import Header from '../Layouts/Header';
import { motion } from "framer-motion";

const EntriesDropDown = () => {
    const navigate = useNavigate();
    const { control } = useForm();
    const location = useLocation();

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

            <div className={styles.btn1}>
                {label && <h2 className={styles.dropdownLabel}>{label}</h2>}


                <div className={styles.row1}>
                    <motion.button
                        className={styles.navbtn}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={() => navigate(createPath, { state: { label, resetEdit: true } })}
                    >
                        Create New Entries
                    </motion.button>

                    <motion.button
                        className={styles.navbtn}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={() => navigate(historyPath, { state: { label } })}
                    >
                        History
                    </motion.button>
                </div>



            </div>
        </>
    )
}

export default EntriesDropDown