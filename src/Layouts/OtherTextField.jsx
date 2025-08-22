import React from 'react'
import styles from '/src/Styles/Training.module.css'

const OtherTextField = ({ watchValue, expectedValue = "Other", value, onChange, name, label }) => {
    return (
        <>
            {watchValue?.value === expectedValue && (
                <div className={styles.formItem1}>
                    <label>{label || "Please specify:"}</label>
                    <input
                        type="text"
                        name = {name}
                        value={value ?? ""}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={`Enter ${label?.toLowerCase() || "value"}`}
                        className={styles.inputField}
                    />
                </div>
            )}
        </>
    )
}

export default OtherTextField