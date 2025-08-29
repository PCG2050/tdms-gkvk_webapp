import React, { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useDropdownOptions } from './DropDownContext';
import styles from "../Styles/EntriesDropDown.module.css"

const EntriesDropDown = ({ type, label, name = "training" }) => {
    const navigate = useNavigate();
    const { control } = useForm();

    const { trainingEntries1, generalInfo1, otherActivities1, researchPublication1, anyOtherActivities1 } = useDropdownOptions();

    const options = () => {
        if (type === "training") {
            return trainingEntries1;
        }  else if(type === "generalInfo") {
            return generalInfo1;
        } else if (type === "otherActivities") { //layout button
            return otherActivities1;
        } else if(type === "researchPublication") {
            return researchPublication1;
        } else if(type === "anyOtherActivities") {
            return anyOtherActivities1;
        }
        return [];
    }

    return (
        <>

                <div className={styles.rightContainer}>
                <div className={styles.subRightContainer}>
                   {label && <h2 className={styles.dropdownLabel}>{label}</h2>}
                    <Controller
                        name={name}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={options()}
                                placeholder="--Select-- "
                                classNamePrefix="controllerSelect"
                                isSearchable
                                onChange={(selected) => {
                                    field.onChange(selected);
                                    if (selected?.url) {
                                        navigate(selected.url);
                                    }
                                }}

                            />

                        )}
                    />
                </div>
            </div>
        </>
    )
}

export default EntriesDropDown