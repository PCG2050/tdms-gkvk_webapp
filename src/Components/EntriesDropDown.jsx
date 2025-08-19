import React, { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useDropdownOptions } from './DropDownContext';
import styles from "../Styles/EntriesDropDown.module.css"

const EntriesDropDown = ({ type }) => {
    const navigate = useNavigate();
    const { control } = useForm();

    const { trainingEntries, generalInfo } = useDropdownOptions();

    const options = () => {
        if (type === "A") {
            return trainingEntries;
        }  else if(type === "B") {
            return generalInfo;
        }
        return [];
    }

    return (
        <>
            <div className={styles.rightContainer}>
                <div className={styles.subRightContainer}>
                    <Controller
                        name="entry"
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