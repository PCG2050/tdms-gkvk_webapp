import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import styles from '/src/Styles/LandingPage.module.css'
import Header from '../Layouts/Header';
import { UserNameContext } from './UserNameContext';

const LandingPage = () => {

    const navigate = useNavigate();
    const { control } = useForm();
    const [selectedOption, setSelectedOption] = useState(null);

    const { userDetails } = useContext(UserNameContext);

    const SelectOptions = [
        { value: "fti", label: "Farmers Training Institute(FTI)", url: "/mainLayout" },
        { value: "ibt_va", label: "Institute of Baking Technology and Value Addition(IBT & VA)", url: "/mainLayout" },
        { value: "kvk", label: "Krishi Vigyan Kendras(KVK)", url: "/mainLayout" },
        { value: "Agricultural Technology Information Center(ATIC)", label: "Agricultural Technology Information Center(ATIC)", url: "/atic" },
        { value: "Farm Information Unit(FIU)", label: "Farm Information Unit(FIU)", url: "/fiu" },
        { value: "Agriculatural Science Museum(ASM)", label: "Agriculatural Science Museum(ASM)", url: "/asm" },
        { value: "Distance Education Unit(DEU)", label: "Distance Education Unit(DEU)", url: "/deu" },

    ];

    const handleNextDropDown = () => {
        if (selectedOption?.url) {
            // ✅ Save in localStorage so it's available everywhere
            localStorage.setItem("selectedInstitute", selectedOption.value);

            // Navigate to main layout
            navigate(selectedOption.url);
        } else {
            alert("Please select an option before proceeding!!");
        }

    };

    return (
        <>
            <Header />
            <div className={styles.subMain}>
                <div className={styles.whiteBgContainer}>
                    <div className={styles.dropDownContainer}>
                        <div className={styles.dropdownLabel} >
                        <h2 >Welcome{userDetails.username ? ` ${userDetails.username}` : " User"}!!</h2>
                       </div>
                        <Controller
                            name="mainDropDown"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={SelectOptions}
                                    placeholder="--Select-- "
                                    classNamePrefix="controllerSelect1"
                                    isSearchable
                                    onChange={(selected) => {
                                        field.onChange(selected);
                                        setSelectedOption(selected);
                                    }}

                                />


                            )}
                        />

                        <button type='button' onClick={handleNextDropDown} className={styles.continueButton}>Next</button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default LandingPage