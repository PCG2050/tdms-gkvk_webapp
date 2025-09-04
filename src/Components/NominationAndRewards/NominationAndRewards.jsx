import React from 'react'
import Header from '../../Layouts/Header'
import styles1 from '/src/Styles/Stepper.module.css'
import styles from "/src/styles/Training.module.css";
import { useLocation } from 'react-router-dom'

const NominationAndRewards = () => {

    const location = useLocation();
    console.log("Location state:", location.state);
    const { label } = location.state || { label: "" };
    return (
        <>
            <Header />
            <div className={styles1.stepperLabel}>
                <div className={styles1.stepperLabel1}>
                    {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
                </div>
            </div>
            <div className={styles1.subMain}>
                <div className={styles1.whiteBgContainer}>
                    <div className={`${styles.borderFields} ${styles.tabContent}`} >
                        <div className={`${styles.formGroup1}`} >
                            

                        </div>
                    </div>
                </div>
            </div>
            </>

            )
}

            export default NominationAndRewards