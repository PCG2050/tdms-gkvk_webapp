import React, { useState, useRef } from 'react'
import { FaTimes } from "react-icons/fa"
import styles from '/src/Styles/Training.module.css'

const UploadPhoto = ({ fieldKey, label, formData, setFormData }) => {
    const fileInputRefs = useRef({});

    const handleFileChange = (e, key) => {
        const files = Array.from(e.target.files);
        setFormData((prev) => ({
            ...prev,
            [key]: [...(prev[key] || []), ...files]
        }));

        if (fileInputRefs.current[key]) {
            const dt = new DataTransfer();
            updatedFiles.forEach(file => dt.items.add(file));
            fileInputRefs.current[key].files = dt.files;
        }
    };

    const handleRemoveFile = (key, index) => {
        const updatedFiles = [...(formData[key] || [])];
        updatedFiles.splice(index, 1);

        setFormData((prev) => ({
            ...prev,
            [key]: updatedFiles
        }));

        if (fileInputRefs.current[key]) {
            const dt = new DataTransfer();
            updatedFiles.forEach(file => dt.items.add(file));
            fileInputRefs.current[key].files = dt.files;
        }

    };

    return (
        <div className={styles.formItem}>
            <label>{label}</label>
            <input
                type="file"
                ref={(el) => (fileInputRefs.current[fieldKey] = el)} // store ref dynamically
                accept="image/jpeg, image/jpg, image/png"
                multiple
                onChange={(e) => handleFileChange(e, fieldKey)}
            />

            {formData[fieldKey] && formData[fieldKey].length > 0 && (
                <div>
                    <p>Selected file:</p>
                    <ul>
                        {formData[fieldKey].map((file, index) => (
                            <li key={index} className="listFile">
                                <strong>{file.name}</strong>
                                <button
                                    type='button'
                                    onClick={() => handleRemoveFile(fieldKey, index)}
                                    className={styles.fileRemove}>
                                    <FaTimes />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default UploadPhoto