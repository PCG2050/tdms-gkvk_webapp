import React from 'react'
import styles from '/src/Styles/Training.module.css'

const OtherTextField = ({ watchValue, expectedValue = "Other", register, name, label }) => {
    return (
        <>
            {watchValue?.value === expectedValue && (
                <div className={styles.formItem1}>
                    <label>{label || "Please specify:"}</label>
                    <input
                        type="text"
                        {...register(name)}
                        placeholder={`Enter ${label?.toLowerCase() || "value"}`}
                        className={styles.inputField}
                    />
                </div>
            )}
        </>
    )
}

export default OtherTextField