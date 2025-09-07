import styles from "/src/Styles/RequiredLabel.module.css"
const RequiredLabel = ({ label, value }) => {
  const isFilled = value && value.toString().trim() !== "";
  return (
    <label>
      {label}
      <span
        className={`${styles.mandatoryStar} ${
          isFilled ? styles.greenStar : styles.redStar
        }`}
      >
        *
      </span>
    </label>
  );
};

export default RequiredLabel