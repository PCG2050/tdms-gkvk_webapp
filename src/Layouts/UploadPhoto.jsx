import React, { useRef } from "react";
import { FaTimes } from "react-icons/fa";
import styles from "/src/Styles/Training.module.css";

const UploadPhoto = ({
  fieldKey,
  label,
  note,
  accept,
  formData,
  setFormData,
  maxSizeMB = 2,
   style = {},
}) => {
  const fileInputRefs = useRef({});

  const handleFileChange = (e, key) => {
    const files = Array.from(e.target.files);

    // filter out files bigger than maxSizeMB
    const validFiles = [];
    const rejectedFiles = [];

    files.forEach((file) => {
      if (file.size <= maxSizeMB * 1024 * 1024) {
        validFiles.push(file);
      } else {
        rejectedFiles.push(file.name);
      }
    });

    if (rejectedFiles.length > 0) {
      alert(
        `These files exceed the size limit (${maxSizeMB}MB):\n${rejectedFiles.join(
          ", "
        )}`
      );
    }

    setFormData((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), ...validFiles],
    }));

    if (fileInputRefs.current[key]) {
      const dt = new DataTransfer();
      [...(formData[key] || []), ...validFiles].forEach((file) =>
        dt.items.add(file)
      );
      fileInputRefs.current[key].files = dt.files;
    }
  };

  const handleRemoveFile = (key, index) => {
    const updatedFiles = [...(formData[key] || [])];
    updatedFiles.splice(index, 1);

    setFormData((prev) => ({
      ...prev,
      [key]: updatedFiles,
    }));

    if (fileInputRefs.current[key]) {
      const dt = new DataTransfer();
      updatedFiles.forEach((file) => dt.items.add(file));
      fileInputRefs.current[key].files = dt.files;
    }
  };

  return (
    <div className={styles.formItem} style={style}>
      <label>{label}</label>

      <input
        type="file"
        ref={(el) => (fileInputRefs.current[fieldKey] = el)}
        accept={accept} // allowed types
        multiple        // always allow multiple files
        onChange={(e) => handleFileChange(e, fieldKey)}
      />

      {/* note below input */}
      {note && <div className={styles.note}>{note}</div>}

      {formData[fieldKey] && formData[fieldKey].length > 0 && (
        <div>
          <p>Selected files:</p>
          <ul>
            {formData[fieldKey].map((file, index) => (
              <li key={index} className="listFile">
                <strong>{file.name}</strong> ({(file.size / 1024 / 1024).toFixed(2)} MB)
                <button
                  type="button"
                  onClick={() => handleRemoveFile(fieldKey, index)}
                  className={styles.fileRemove}
                >
                  <FaTimes />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UploadPhoto;
