import React from 'react'
import styles from '/src/Styles/Training.module.css'

const AnyOtherActivity = ({ formData = {}, setFormData }) => {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
           
            if (file.size > 5 * 1024 * 1024) {
                alert("File size should be less than 5MB.");
                e.target.value = ""; // reset input
                return;
            }

            setFormData((prev) => ({
                ...prev,
                photo: file,
            }));
        }
    };

    return (
        
        <div className={`${styles.borderFields} ${styles.tabContent}`}>
            <div className={styles.formGroup1}>
                <div className={styles.formItem}>
                    <label>Upload Photo:</label>
                    <input
                        type="file"
                        accept="image/jpeg, image/jpg, image/png"
                        onChange={handleFileChange}
                    />
                    {formData.photo && (
                        <p>
                            Selected file: <strong>{formData.photo.name}</strong>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnyOtherActivity;
