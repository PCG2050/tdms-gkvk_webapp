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
        { value: "stu", label: "Staff Training Unit(STU)", url: "/mainLayout" },
        { value: "eeu", label: "Extenstion Education Units(EEU)", url: "/mainLayout" },
        { value: "naep", label: "National Agriculture Extension Project(NAEP)", url: "/mainLayout" },
        { value: "Agricultural Technology Information Center(ATIC)", label: "Agricultural Technology Information Center(ATIC)", url: "/mainLayout" },
        { value: "Farm Information Unit(FIU)", label: "Farm Information Unit(FIU)", url: "/fiuMain" },
        { value: "Agriculatural Science Museum(ASM)", label: "Agriculatural Science Museum(ASM)", url: "/asmMain" },
        { value: "Distance Education Unit(DEU)", label: "Distance Education Unit(DEU)", url: "/mainLayout" },

    ];

    const handleNextDropDown = () => {
        if (selectedOption?.url) {
            
            localStorage.setItem("selectedInstitute", selectedOption.value);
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
                                    menuPlacement='auto'
                                    menuPosition='fixed'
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